from django.contrib import admin
from django.utils.html import format_html
from .models import (
    Company,
    PlacementStatistics,
    InternshipStatistics,
    PlacementBrochure,
    MECian,
    Snapshot,
    Testimonial
)

@admin.register(Company)
class CompanyAdmin(admin.ModelAdmin):

    list_display = (
        "logo_preview",
        "name",
        "core",
        "logo_source",
    )

    search_fields = (
        "name",
    )

    list_filter = (
        "core",
        "logo_source",
    )

    def logo_preview(self, obj):

        if obj.logo_source == "MANUAL" and obj.manual_logo:
            return format_html(
                '<img src="{}" width="60" />',
                obj.manual_logo.url
            )

        if obj.logo_url:
            return format_html(
                '<img src="{}" width="60" />',
                obj.logo_url
            )

        return "No Logo"

    logo_preview.short_description = "Logo"
@admin.register(PlacementStatistics)
class PlacementStatisticsAdmin(admin.ModelAdmin):
    list_display = ("company", "year", "total")
    search_fields = ("company__name",)
    list_filter = ("year",)

@admin.register(InternshipStatistics)
class InternshipStatisticsAdmin(admin.ModelAdmin):
    list_display = ("company", "year", "total")
    search_fields = ("company__name",)
    list_filter = ("year",)

@admin.register(PlacementBrochure)
class PlacementBrochureAdmin(admin.ModelAdmin):

    list_display = (
        "year",
        "thumbnail_preview",
    )

    def thumbnail_preview(self, obj):
        if obj.thumbnail:
            return format_html(
                '<img src="{}" width="80" />',
                obj.thumbnail.url
            )
        return "No Thumbnail"

    thumbnail_preview.short_description = "Preview"

@admin.register(MECian)
class MECianAdmin(admin.ModelAdmin):

    list_display = (
        "volume",
        "issue",
        "thumbnail_preview",
    )

    def thumbnail_preview(self, obj):
        if obj.thumbnail:
            return format_html(
                '<img src="{}" width="80" />',
                obj.thumbnail.url
            )
        return "No Thumbnail"

    thumbnail_preview.short_description = "Preview"

@admin.register(Snapshot)
class SnapshotAdmin(admin.ModelAdmin):

    list_display = (
        "title",
        "snapshot_type",
        "image_preview",
    )

    def image_preview(self, obj):
        if obj.image:
            return format_html(
                '<img src="{}" width="120" />',
                obj.image.url
            )
        return "No Image"

    image_preview.short_description = "Preview"

@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ("company", "designation")
    search_fields = ("company__name",)