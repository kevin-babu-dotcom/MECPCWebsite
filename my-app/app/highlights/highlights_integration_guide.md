# Django REST Framework & Cloudflare R2 Integration Guide

This guide outlines the backend setup, database design, and storage integration for the Highlights & Publications module.

---

## 1. Django Models (`models.py`)

Define the database structure in your Django app (e.g. `publications`). The models inherit from a common base or follow direct mapping.

```python
import uuid
from django.db import models

class Publication(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=255)
    pdf = models.FileField(upload_to="pdfs/")
    thumbnail = models.ImageField(upload_to="thumbnails/", null=True, blank=True)
    is_featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        abstract = True
        ordering = ["-created_at"]

    def __str__(self):
        return self.title

class PlacementBrochure(Publication):
    year = models.CharField(max_length=50, help_text="e.g. 2026-2027")

class MecianIssue(Publication):
    date = models.CharField(max_length=50, help_text="e.g. May 2026")

class Snapshot(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=255)
    image = models.ImageField(upload_to="snapshots/")
    date = models.CharField(max_length=50)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
```

---

## 2. Automatic Thumbnail Generation (`signals.py`)

Using a post-save signal in Django, we can automatically extract the first page of the PDF upon upload and convert it to a WebP thumbnail.
Requires `pdf2image` and `pillow`.

```python
import io
from django.db.models.signals import post_save
from django.dispatch import receiver
from django.core.files.base import ContentFile
from pdf2image import convert_from_bytes
from PIL import Image
from .models import PlacementBrochure, MecianIssue

@receiver(post_save, sender=PlacementBrochure)
@receiver(post_save, sender=MecianIssue)
def generate_pdf_thumbnail(sender, instance, created, **kwargs):
    if instance.pdf and not instance.thumbnail:
        try:
            # Read pdf bytes
            pdf_bytes = instance.pdf.read()
            
            # Convert first page of PDF to Image
            pages = convert_from_bytes(pdf_bytes, first_page=1, last_page=1)
            
            if pages:
                first_page = pages[0]
                
                # Resize to ~300px width keeping aspect ratio
                width = 300
                wpercent = (width / float(first_page.size[0]))
                hsize = int((float(first_page.size[1]) * float(wpercent)))
                first_page = first_page.resize((width, hsize), Image.Resampling.LANCZOS)
                
                # Save as WebP
                thumb_io = io.BytesIO()
                first_page.save(thumb_io, format='WEBP', quality=85)
                
                # Save to instance ImageField without triggering recursive save loop
                thumb_name = f"{instance.id}_thumb.webp"
                instance.thumbnail.save(thumb_name, ContentFile(thumb_io.getvalue()), save=False)
                
                # Save again bypassing signals
                sender.objects.filter(pk=instance.pk).update(thumbnail=instance.thumbnail.name)
        except Exception as e:
            # Log error (e.g. missing pdf2image / poppler dependencies)
            print(f"Thumbnail generation failed: {e}")
```

---

## 3. Django REST API Serializers (`serializers.py`)

Map the database records into the API JSON payload.

```python
from rest_framework import serializers
from .models import PlacementBrochure, MecianIssue, Snapshot

class BrochureSerializer(serializers.ModelSerializer):
    pdfUrl = serializers.FileField(source='pdf')
    thumbnailUrl = serializers.ImageField(source='thumbnail')
    createdAt = serializers.DateTimeField(source='created_at')

    class Meta:
        model = PlacementBrochure
        fields = ['id', 'title', 'year', 'pdfUrl', 'thumbnailUrl', 'is_featured', 'createdAt']

class NewsletterSerializer(serializers.ModelSerializer):
    pdfUrl = serializers.FileField(source='pdf')
    thumbnailUrl = serializers.ImageField(source='thumbnail')
    createdAt = serializers.DateTimeField(source='created_at')

    class Meta:
        model = MecianIssue
        fields = ['id', 'title', 'date', 'pdfUrl', 'thumbnailUrl', 'is_featured', 'createdAt']

class SnapshotSerializer(serializers.ModelSerializer):
    imageUrl = serializers.ImageField(source='image')
    createdAt = serializers.DateTimeField(source='created_at')

    class Meta:
        model = Snapshot
        fields = ['id', 'title', 'imageUrl', 'date', 'createdAt']
```

---

## 4. API Views & Pagination (`views.py`)

Enable search filters and standard offset-pagination for high scaling.

```python
from rest_framework import generics, filters
from rest_framework.pagination import PageNumberPagination
from .models import PlacementBrochure, MecianIssue, Snapshot
from .serializers import BrochureSerializer, NewsletterSerializer, SnapshotSerializer

class StandardResultsSetPagination(PageNumberPagination):
    page_size = 12
    page_size_query_param = 'pageSize'
    max_page_size = 100

class BrochureListAPI(generics.ListAPIView):
    serializer_class = BrochureSerializer
    pagination_class = StandardResultsSetPagination
    filter_backends = [filters.SearchFilter]
    search_fields = ['title', 'year']

    def get_queryset(self):
        queryset = PlacementBrochure.objects.all()
        is_featured = self.request.query_params.get('isFeatured')
        if is_featured is not None:
            queryset = queryset.filter(is_featured=is_featured.lower() == 'true')
        return queryset

class NewsletterListAPI(generics.ListAPIView):
    serializer_class = NewsletterSerializer
    pagination_class = StandardResultsSetPagination
    filter_backends = [filters.SearchFilter]
    search_fields = ['title']

    def get_queryset(self):
        queryset = MecianIssue.objects.all()
        is_featured = self.request.query_params.get('isFeatured')
        if is_featured is not None:
            queryset = queryset.filter(is_featured=is_featured.lower() == 'true')
        return queryset

class SnapshotListAPI(generics.ListAPIView):
    queryset = Snapshot.objects.all()
    serializer_class = SnapshotSerializer
    pagination_class = StandardResultsSetPagination
    filter_backends = [filters.SearchFilter]
    search_fields = ['title']
```

---

## 5. Cloudflare R2 Asset Storage Setup

For storing media files (PDFs, thumbnails, snapshots) on Cloudflare R2 instead of Django's local directory:

1. **Install Django Storage backend**:
   ```bash
   pip install django-storages[boto3]
   ```
2. **Settings Configurations (`settings.py`)**:
   ```python
   # Cloudflare R2 Configurations
   AWS_ACCESS_KEY_ID = 'your-r2-token-access-key'
   AWS_SECRET_ACCESS_KEY = 'your-r2-token-secret-key'
   AWS_STORAGE_BUCKET_NAME = 'mec-placement-assets'
   AWS_S3_ENDPOINT_URL = 'https://<your-cloudflare-account-id>.r2.cloudflarestorage.com'
   AWS_S3_CUSTOM_DOMAIN = 'assets.mec.ac.in' # Optional custom domain pointed to R2 bucket
   
   # Static and Media storage mapping
   DEFAULT_FILE_STORAGE = 'storages.backends.s3boto3.S3Boto3Storage'
   ```
3. Once configured, Django's FileField and ImageField uploads from Django Admin will automatically stream directly to Cloudflare R2 buckets. Next.js will fetch and load them from `https://assets.mec.ac.in/media/...` via optimal Cloudflare CDN edges.
