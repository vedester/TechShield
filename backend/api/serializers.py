from rest_framework import serializers
from .models import Service, Project, BlogPost, ContactInquiry

class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = ['id', 'title', 'slug', 'description', 'icon', 'created_at']

class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = ['id', 'title', 'client_name', 'summary', 'detailed_description', 'image', 'project_url', 'completion_date']

class BlogPostSerializer(serializers.ModelSerializer):
    # We want to show the author's username, not just their ID number
    author_username = serializers.ReadOnlyField(source='author.username')

    class Meta:
        model = BlogPost
        fields = ['id', 'title', 'slug', 'author_username', 'content', 'cover_image', 'created_at']

class ContactInquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactInquiry
        fields = ['name', 'email', 'subject', 'message']