from rest_framework import generics
from .models import Service, Project, BlogPost, ContactInquiry
from .serializers import ServiceSerializer, ProjectSerializer, BlogPostSerializer, ContactInquirySerializer

# 1. List all Services (Public: Read Only)
class ServiceListView(generics.ListAPIView):
    queryset = Service.objects.filter(is_active=True)
    serializer_class = ServiceSerializer

# 2. List all Projects (Public: Read Only)
class ProjectListView(generics.ListAPIView):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer

# 3. List all Blog Posts (Public: Read Only)
class BlogListView(generics.ListAPIView):
    queryset = BlogPost.objects.filter(is_published=True)
    serializer_class = BlogPostSerializer

# 4. Retrieve Single Blog Post by Slug (Public: Read Only)
class BlogDetailView(generics.RetrieveAPIView):
    queryset = BlogPost.objects.filter(is_published=True)
    serializer_class = BlogPostSerializer
    lookup_field = 'slug'

# 5. Submit Contact Form (Public: Create Only)
class ContactCreateView(generics.CreateAPIView):
    queryset = ContactInquiry.objects.all()
    serializer_class = ContactInquirySerializer