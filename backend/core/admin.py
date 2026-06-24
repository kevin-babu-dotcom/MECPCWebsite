from django.contrib import admin
from django.utils.html import format_html
from .models import (
    Company,
    PlacementStatistics,
    InternshipStatistics,
    PlacementBrochure,
    MECian,
    Snapshot,
    Testimonial,
    ContactMessage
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
        "is_featured",
        "thumbnail_preview",
    )

    list_editable = (
        "is_featured",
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
        "is_featured",
        "thumbnail_preview",
    )

    list_editable = (
        "is_featured",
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
        "date",
        "is_featured",
        "linkedin_url",
        "image_preview",
    )

    list_editable = (
        "is_featured",
    )

    list_filter = (
        "snapshot_type",
        "is_featured",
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

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "subject", "created_at")
    list_filter = ("subject", "created_at")
    search_fields = ("name", "email", "message")
    readonly_fields = ("name", "email", "phone", "subject", "message", "created_at")