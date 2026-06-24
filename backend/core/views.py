from django.shortcuts import render
from django.db.models import Sum

from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle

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

from .serializers import (
    CompanySerializer,
    PlacementStatisticsSerializer,
    InternshipStatisticsSerializer,
    PlacementBrochureSerializer,
    MECianSerializer,
    SnapshotSerializer,
    TestimonialSerializer,
    ContactMessageSerializer,
)


class CompanyListView(generics.ListAPIView):
    queryset = Company.objects.all()
    serializer_class = CompanySerializer
    search_fields = ["name"]

    def get_serializer_context(self):
        return {"request": self.request}


class PlacementStatisticsListView(generics.ListAPIView):
    serializer_class = PlacementStatisticsSerializer

    def get_queryset(self):
        queryset = PlacementStatistics.objects.all()
        year = self.request.query_params.get("year")
        if year is not None:
            queryset = queryset.filter(year=year)
        return queryset

    def get_serializer_context(self):
        return {"request": self.request}


class InternshipStatisticsListView(generics.ListAPIView):
    serializer_class = InternshipStatisticsSerializer

    def get_queryset(self):
        queryset = InternshipStatistics.objects.all()
        year = self.request.query_params.get("year")
        if year is not None:
            queryset = queryset.filter(year=year)
        return queryset

    def get_serializer_context(self):
        return {"request": self.request}


def _yearly_branch_summary(queryset):
    rows = (
        queryset
        .values("year")
        .annotate(cse=Sum("cse"), ece=Sum("ece"), eee=Sum("eee"), ebe=Sum("ebe"), me=Sum("me"))
        .order_by("year")
    )
    return [
        {**row, "total": row["cse"] + row["ece"] + row["eee"] + row["ebe"] + row["me"]}
        for row in rows
    ]


class PlacementStatisticsSummaryView(APIView):
    def get(self, request):
        return Response(_yearly_branch_summary(PlacementStatistics.objects.all()))


class InternshipStatisticsSummaryView(APIView):
    def get(self, request):
        return Response(_yearly_branch_summary(InternshipStatistics.objects.all()))


class PlacementBrochureListView(generics.ListAPIView):
    serializer_class = PlacementBrochureSerializer
    search_fields = ["year"]

    def get_queryset(self):
        queryset = PlacementBrochure.objects.all()
        is_featured = self.request.query_params.get("isFeatured")
        if is_featured is not None:
            queryset = queryset.filter(is_featured=is_featured.lower() == "true")
        return queryset

    def get_serializer_context(self):
        return {"request": self.request}


class MECianListView(generics.ListAPIView):
    serializer_class = MECianSerializer
    search_fields = ["month", "year"]

    def get_queryset(self):
        queryset = MECian.objects.all()
        is_featured = self.request.query_params.get("isFeatured")
        if is_featured is not None:
            queryset = queryset.filter(is_featured=is_featured.lower() == "true")
        return queryset

    def get_serializer_context(self):
        return {"request": self.request}


class SnapshotListView(generics.ListAPIView):
    serializer_class = SnapshotSerializer
    search_fields = ["title"]

    def get_queryset(self):
        queryset = Snapshot.objects.all()
        is_featured = self.request.query_params.get("isFeatured")
        if is_featured is not None:
            queryset = queryset.filter(is_featured=is_featured.lower() == "true")
        return queryset

    def get_serializer_context(self):
        return {"request": self.request}


class TestimonialListView(generics.ListAPIView):
    queryset = Testimonial.objects.all()
    serializer_class = TestimonialSerializer
    search_fields = ["company__name"]

    def get_serializer_context(self):
        return {"request": self.request}


class ContactMessageCreateView(generics.CreateAPIView):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    throttle_classes = [AnonRateThrottle]