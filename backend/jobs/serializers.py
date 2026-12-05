from rest_framework import serializers
from .models import JobApplication
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password 


class JobSerializer(serializers.ModelSerializer):
    class Meta:
        model= JobApplication
        fields = "__all__"
        read_only_fields = ["user"]

User = get_user_model()

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True,required=True,validators=[validate_password])

    class Meta:
        model = User
        fields = ["username","email","password"]

    def create(self,validated_data):
        user = User.objects.create_user(
            username = validated_data["username"],
            email = validated_data.get("email",""),
            password= validated_data["password"]
        )
        return user