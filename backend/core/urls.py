from django.urls import path

from .views import (
    CompanyListView,
    PlacementStatisticsListView,
    InternshipStatisticsListView,
    PlacementBrochureListView,
    MECianListView,
    SnapshotListView,
    TestimonialListView,
)

urlpatterns = [
    path("companies/", CompanyListView.as_view()),

    path(
        "placement-statistics/",
        PlacementStatisticsListView.as_view()
    ),

    path(
        "internship-statistics/",
        InternshipStatisticsListView.as_view()
    ),

    path(
        "placement-brochures/",
        PlacementBrochureListView.as_view()
    ),

    path(
        "mecians/",
        MECianListView.as_view()
    ),

    path(
        "snapshots/",
        SnapshotListView.as_view()
    ),

    path(
        "testimonials/",
        TestimonialListView.as_view()
    ),
]