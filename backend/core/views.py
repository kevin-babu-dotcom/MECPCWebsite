from django.shortcuts import render

from rest_framework import generics

from .models import (
    Company,
    PlacementStatistics,
    InternshipStatistics,
    PlacementBrochure,
    MECian,
    Snapshot,
    Testimonial,
)

from .serializers import (
    CompanySerializer,
    PlacementStatisticsSerializer,
    InternshipStatisticsSerializer,
    PlacementBrochureSerializer,
    MECianSerializer,
    SnapshotSerializer,
    TestimonialSerializer,
)


class CompanyListView(generics.ListAPIView):
    queryset = Company.objects.all()
    serializer_class = CompanySerializer

    def get_serializer_context(self):
        return {"request": self.request}


class PlacementStatisticsListView(generics.ListAPIView):
    queryset = PlacementStatistics.objects.all()
    serializer_class = PlacementStatisticsSerializer

    def get_serializer_context(self):
        return {"request": self.request}


class InternshipStatisticsListView(generics.ListAPIView):
    queryset = InternshipStatistics.objects.all()
    serializer_class = InternshipStatisticsSerializer

    def get_serializer_context(self):
        return {"request": self.request}


class PlacementBrochureListView(generics.ListAPIView):
    queryset = PlacementBrochure.objects.all()
    serializer_class = PlacementBrochureSerializer

    def get_serializer_context(self):
        return {"request": self.request}


class MECianListView(generics.ListAPIView):
    queryset = MECian.objects.all()
    serializer_class = MECianSerializer

    def get_serializer_context(self):
        return {"request": self.request}


class SnapshotListView(generics.ListAPIView):
    queryset = Snapshot.objects.all()
    serializer_class = SnapshotSerializer

    def get_serializer_context(self):
        return {"request": self.request}


class TestimonialListView(generics.ListAPIView):
    queryset = Testimonial.objects.all()
    serializer_class = TestimonialSerializer

    def get_serializer_context(self):
        return {"request": self.request}