from django.shortcuts import render
from rest_framework.generics import (ListCreateAPIView,RetrieveUpdateDestroyAPIView,CreateAPIView)
from rest_framework.permissions import IsAuthenticated,AllowAny
from .models import JobApplication
from .serializers import JobSerializer, RegisterSerializer



# Create your views here.
#listAPIView create a DRF generic view that support GET AND POST
class JobListCreateAPIView(ListCreateAPIView):
    serializer_class = JobSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return JobApplication.objects.filter(
            user=self.request.user
        )

    def perform_create(self,serializer):
        serializer.save(user=self.request.user)

class JobDetailAPIView(RetrieveUpdateDestroyAPIView):
    
    serializer_class = JobSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return JobApplication.objects.filter(
            user = self.request.user
        )

class RegisterAPIView(CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]
