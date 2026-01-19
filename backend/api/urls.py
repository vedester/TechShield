from django.urls import path
from .views import (
    ServiceListView, 
    ProjectListView, 
    BlogListView, 
    BlogDetailView, 
    ContactCreateView
)

urlpatterns = [
    path('services/', ServiceListView.as_view(), name='service-list'),
    path('projects/', ProjectListView.as_view(), name='project-list'),
    path('blog/', BlogListView.as_view(), name='blog-list'),
    path('blog/<slug:slug>/', BlogDetailView.as_view(), name='blog-detail'),
    path('contact/', ContactCreateView.as_view(), name='contact-create'),
]