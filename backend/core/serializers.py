from rest_framework import serializers

from .models import (
    Company,
    PlacementStatistics,
    InternshipStatistics,
    PlacementBrochure,
    MECian,
    Snapshot,
    Testimonial,
    ContactMessage,
)


class CompanySerializer(serializers.ModelSerializer):

    logo = serializers.SerializerMethodField()

    class Meta:
        model = Company
        fields = "__all__"

    def get_logo(self, obj):
        request = self.context.get("request")

        if hasattr(obj, "manual_logo") and obj.manual_logo:
            return request.build_absolute_uri(obj.manual_logo.url)

        if obj.logo_url:
            return obj.logo_url

        return None


class PlacementStatisticsSerializer(serializers.ModelSerializer):

    company = CompanySerializer(read_only=True)

    class Meta:
        model = PlacementStatistics
        fields = "__all__"


class InternshipStatisticsSerializer(serializers.ModelSerializer):

    company = CompanySerializer(read_only=True)

    class Meta:
        model = InternshipStatistics
        fields = "__all__"


class PlacementBrochureSerializer(serializers.ModelSerializer):

    id = serializers.CharField(read_only=True)
    title = serializers.SerializerMethodField()
    pdfUrl = serializers.SerializerMethodField()
    thumbnailUrl = serializers.SerializerMethodField()
    isFeatured = serializers.BooleanField(source="is_featured")
    createdAt = serializers.DateTimeField(source="created_at", read_only=True)

    class Meta:
        model = PlacementBrochure
        fields = ["id", "title", "year", "pdfUrl", "thumbnailUrl", "isFeatured", "createdAt"]

    def get_title(self, obj):
        return str(obj)

    def get_pdfUrl(self, obj):
        request = self.context.get("request")

        if obj.pdf:
            return request.build_absolute_uri(obj.pdf.url)

        return None

    def get_thumbnailUrl(self, obj):
        request = self.context.get("request")

        if obj.thumbnail:
            return request.build_absolute_uri(obj.thumbnail.url)

        return None


class MECianSerializer(serializers.ModelSerializer):

    id = serializers.CharField(read_only=True)
    title = serializers.SerializerMethodField()
    date = serializers.SerializerMethodField()
    pdfUrl = serializers.SerializerMethodField()
    thumbnailUrl = serializers.SerializerMethodField()
    isFeatured = serializers.BooleanField(source="is_featured")
    createdAt = serializers.DateTimeField(source="created_at", read_only=True)

    class Meta:
        model = MECian
        fields = ["id", "title", "date", "pdfUrl", "thumbnailUrl", "isFeatured", "createdAt"]

    def get_title(self, obj):
        return f"The MECian - {obj.month}, {obj.year}"

    def get_date(self, obj):
        return f"{obj.month} {obj.year}"

    def get_pdfUrl(self, obj):
        request = self.context.get("request")

        if obj.pdf:
            return request.build_absolute_uri(obj.pdf.url)

        return None

    def get_thumbnailUrl(self, obj):
        request = self.context.get("request")

        if obj.thumbnail:
            return request.build_absolute_uri(obj.thumbnail.url)

        return None


class SnapshotSerializer(serializers.ModelSerializer):

    id = serializers.CharField(read_only=True)
    imageUrl = serializers.SerializerMethodField()
    isFeatured = serializers.BooleanField(source="is_featured")
    linkedinUrl = serializers.URLField(source="linkedin_url", allow_null=True, required=False)
    createdAt = serializers.DateTimeField(source="created_at", read_only=True)

    class Meta:
        model = Snapshot
        fields = ["id", "title", "imageUrl", "date", "isFeatured", "linkedinUrl", "createdAt"]

    def get_imageUrl(self, obj):
        request = self.context.get("request")

        if obj.image:
            return request.build_absolute_uri(obj.image.url)

        return None


class TestimonialSerializer(serializers.ModelSerializer):

    company = CompanySerializer(read_only=True)

    class Meta:
        model = Testimonial
        fields = "__all__"


class ContactMessageSerializer(serializers.ModelSerializer):

    class Meta:
        model = ContactMessage
        fields = ["name", "email", "phone", "subject", "message"]