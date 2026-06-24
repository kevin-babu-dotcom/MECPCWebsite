from django.urls import path

from .views import (
    CompanyListView,
    PlacementStatisticsListView,
    InternshipStatisticsListView,
    PlacementStatisticsSummaryView,
    InternshipStatisticsSummaryView,
    PlacementBrochureListView,
    MECianListView,
    SnapshotListView,
    TestimonialListView,
    ContactMessageCreateView,
)

urlpatterns = [
    path("companies/", CompanyListView.as_view()),

    path(
        "placement-statistics/",
        PlacementStatisticsListView.as_view()
    ),

    path(
        "placement-statistics/summary/",
        PlacementStatisticsSummaryView.as_view()
    ),

    path(
        "internship-statistics/",
        InternshipStatisticsListView.as_view()
    ),

    path(
        "internship-statistics/summary/",
        InternshipStatisticsSummaryView.as_view()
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

    path(
        "contact/",
        ContactMessageCreateView.as_view()
    ),
]