from rest_framework import serializers

from .models import (
    Company,
    PlacementStatistics,
    InternshipStatistics,
    PlacementBrochure,
    MECian,
    Snapshot,
    Testimonial,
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

    pdf_url = serializers.SerializerMethodField()
    thumbnail_url = serializers.SerializerMethodField()

    class Meta:
        model = PlacementBrochure
        fields = "__all__"

    def get_pdf_url(self, obj):
        request = self.context.get("request")

        if obj.pdf:
            return request.build_absolute_uri(obj.pdf.url)

        return None

    def get_thumbnail_url(self, obj):
        request = self.context.get("request")

        if obj.thumbnail:
            return request.build_absolute_uri(obj.thumbnail.url)

        return None


class MECianSerializer(serializers.ModelSerializer):

    pdf_url = serializers.SerializerMethodField()
    thumbnail_url = serializers.SerializerMethodField()

    class Meta:
        model = MECian
        fields = "__all__"

    def get_pdf_url(self, obj):
        request = self.context.get("request")

        if obj.pdf:
            return request.build_absolute_uri(obj.pdf.url)

        return None

    def get_thumbnail_url(self, obj):
        request = self.context.get("request")

        if obj.thumbnail:
            return request.build_absolute_uri(obj.thumbnail.url)

        return None


class SnapshotSerializer(serializers.ModelSerializer):

    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Snapshot
        fields = "__all__"

    def get_image_url(self, obj):
        request = self.context.get("request")

        if obj.image:
            return request.build_absolute_uri(obj.image.url)

        return None


class TestimonialSerializer(serializers.ModelSerializer):

    company = CompanySerializer(read_only=True)

    class Meta:
        model = Testimonial
        fields = "__all__"