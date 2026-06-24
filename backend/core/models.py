from django.db import models
from .utils import generate_pdf_thumbnail

class Company(models.Model):
    name = models.CharField(max_length=255)

    website = models.URLField(
        blank=True
    )

    logo_url = models.URLField(
        blank=True
    )

    manual_logo = models.ImageField(
        upload_to="company_logos/",
        blank=True,
        null=True
    )

    LOGO_SOURCE_CHOICES = [
        ("AUTO", "Auto"),
        ("MANUAL", "Manual"),
    ]

    logo_source = models.CharField(
        max_length=10,
        choices=LOGO_SOURCE_CHOICES,
        default="AUTO"
    )

    CORE_CHOICES = [
        ("CSE", "CSE"),
        ("ECE", "ECE"),
        ("EEE", "EEE"),
        ("EBE", "EBE"),
        ("ME", "ME"),
    ]

    core = models.CharField(
        max_length=10,
        choices=CORE_CHOICES
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.name
    
class PlacementStatistics(models.Model):
    year = models.PositiveIntegerField()

    company = models.ForeignKey(
        Company,
        on_delete=models.CASCADE,
        related_name="placement_statistics"
    )

    # Actual stored values
    cse = models.PositiveIntegerField(default=0)
    ece = models.PositiveIntegerField(default=0)
    eee = models.PositiveIntegerField(default=0)
    ebe = models.PositiveIntegerField(default=0)
    me = models.PositiveIntegerField(default=0)

    # Optional helper for quick copy-paste
    stats_json = models.JSONField(
        default=dict,
        blank=True,
        help_text='Optional: {"CSE":5,"ECE":2,"EEE":1,"EBE":0,"ME":3}'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    @property
    def total(self):
        return (
            self.cse +
            self.ece +
            self.eee +
            self.ebe +
            self.me
        )

    def save(self, *args, **kwargs):
        if self.stats_json:
            self.cse = self.stats_json.get("CSE", self.cse)
            self.ece = self.stats_json.get("ECE", self.ece)
            self.eee = self.stats_json.get("EEE", self.eee)
            self.ebe = self.stats_json.get("EBE", self.ebe)
            self.me = self.stats_json.get("ME", self.me)

        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.company.name} - {self.year}"

    class Meta:
        verbose_name_plural = "Placement Statistics"

class InternshipStatistics(models.Model):
    year = models.PositiveIntegerField()

    company = models.ForeignKey(
        Company,
        on_delete=models.CASCADE,
        related_name="internship_statistics"
    )

    cse = models.PositiveIntegerField(default=0)
    ece = models.PositiveIntegerField(default=0)
    eee = models.PositiveIntegerField(default=0)
    ebe = models.PositiveIntegerField(default=0)
    me = models.PositiveIntegerField(default=0)

    stats_json = models.JSONField(
        default=dict,
        blank=True,
        help_text='Optional: {"CSE":5,"ECE":2,"EEE":1,"EBE":0,"ME":3}'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    @property
    def total(self):
        return (
            self.cse +
            self.ece +
            self.eee +
            self.ebe +
            self.me
        )

    def save(self, *args, **kwargs):
        if self.stats_json:
            self.cse = self.stats_json.get("CSE", self.cse)
            self.ece = self.stats_json.get("ECE", self.ece)
            self.eee = self.stats_json.get("EEE", self.eee)
            self.ebe = self.stats_json.get("EBE", self.ebe)
            self.me = self.stats_json.get("ME", self.me)

        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.company.name} - {self.year}"

    class Meta:
        verbose_name_plural = "Internship Statistics"

class PlacementBrochure(models.Model):

    THUMBNAIL_SOURCE_CHOICES = [
        ("AUTO", "Auto Generated"),
        ("MANUAL", "Manual Upload"),
    ]

    year = models.CharField(
        max_length=20,
        unique=True,
        help_text="Example: 2026-2027"
    )

    pdf = models.FileField(
        upload_to="placement_brochures/"
    )

    thumbnail = models.ImageField(
        upload_to="placement_brochure_thumbnails/",
        blank=True,
        null=True
    )

    thumbnail_source = models.CharField(
        max_length=10,
        choices=THUMBNAIL_SOURCE_CHOICES,
        default="AUTO"
    )

    is_featured = models.BooleanField(
        default=False
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def __str__(self):
        return f"Placement Brochure {self.year}"

    class Meta:
        verbose_name = "Placement Brochure"
        verbose_name_plural = "Placement Brochures"
        ordering = ["-year"]
    def save(self, *args, **kwargs):

        if (
            self.thumbnail_source == "AUTO"
            and self.pdf
            and not self.thumbnail
        ):
            thumbnail = generate_pdf_thumbnail(self.pdf)

            self.thumbnail.save(
                f"{self.year}.png",
                thumbnail,
                save=False
            )

        super().save(*args, **kwargs)
class MECian(models.Model):

    THUMBNAIL_SOURCE_CHOICES = [
        ("AUTO", "Auto Generated"),
        ("MANUAL", "Manual Upload"),
    ]

    volume = models.PositiveIntegerField()

    issue = models.PositiveIntegerField()

    month = models.CharField(
        max_length=20
    )

    year = models.PositiveIntegerField()

    pdf = models.FileField(
    upload_to="mecians/",
    blank=True,
    null=True
)

    thumbnail = models.ImageField(
        upload_to="mecian_thumbnails/",
        blank=True,
        null=True
    )

    thumbnail_source = models.CharField(
        max_length=10,
        choices=THUMBNAIL_SOURCE_CHOICES,
        default="AUTO"
    )

    is_featured = models.BooleanField(
        default=False
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def __str__(self):
        return f"Volume {self.volume} Issue {self.issue}"

    class Meta:
        verbose_name = "MECian"
        verbose_name_plural = "MECians"
        ordering = ["-year", "-volume", "-issue"]
    def save(self, *args, **kwargs):

        if (
            self.thumbnail_source == "AUTO"
            and self.pdf
            and not self.thumbnail
        ):
            thumbnail = generate_pdf_thumbnail(self.pdf)

            self.thumbnail.save(
                f"{self.year}.png",
                thumbnail,
                save=False
            )

        super().save(*args, **kwargs)

class Snapshot(models.Model):

    SNAPSHOT_TYPES = [
        ("MID", "Mid Season"),
        ("END", "End Season"),
    ]
    date = models.DateField()
    title = models.CharField(
        max_length=255
    )

    snapshot_type = models.CharField(
        max_length=10,
        choices=SNAPSHOT_TYPES
    )

    image = models.ImageField(
        upload_to="snapshots/"
    )

    is_featured = models.BooleanField(
        default=False
    )

    linkedin_url = models.URLField(
        blank=True,
        null=True,
        help_text="Optional LinkedIn post URL for this snapshot"
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )


    def __str__(self):
        return self.title

    class Meta:
        ordering = ["-created_at"]

class Testimonial(models.Model):

    company = models.ForeignKey(
        Company,
        on_delete=models.CASCADE,
        related_name="testimonials"
    )

    designation = models.CharField(
        max_length=255,
        blank=True
    )

    testimonial = models.TextField()

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.company.name

    class Meta:
        ordering = ["company__name"]

class ContactMessage(models.Model):

    SUBJECT_CHOICES = [
        ("placement", "Placement Inquiry"),
        ("recruitment", "Recruitment Partnership"),
        ("event", "Event Request"),
        ("other", "Other"),
    ]

    name = models.CharField(max_length=255)

    email = models.EmailField()

    phone = models.CharField(max_length=20)

    subject = models.CharField(
        max_length=20,
        choices=SUBJECT_CHOICES
    )

    message = models.TextField()

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"{self.name} - {self.get_subject_display()}"

    class Meta:
        ordering = ["-created_at"]