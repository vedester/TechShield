from django.db import models
from django.utils.text import slugify
from django.contrib.auth.models import User

# ==========================================
# 1. SERVICE MODEL (What you sell)
# ==========================================
class Service(models.Model):
    title = models.CharField(max_length=200, help_text="e.g. Web Development")
    slug = models.SlugField(unique=True, blank=True, help_text="Auto-generated for URL")
    description = models.TextField(help_text="Detailed explanation of the service")
    icon = models.ImageField(upload_to='services/', blank=True, null=True, help_text="Upload an icon or small image")
    is_active = models.BooleanField(default=True, help_text="Uncheck to hide this service from the site")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at'] # Shows newest services first
        verbose_name = "Service"
        verbose_name_plural = "Services"

    def save(self, *args, **kwargs):
        # Auto-generate slug if it is empty
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


# ==========================================
# 2. PORTFOLIO MODEL (Your Work)
# ==========================================
class Project(models.Model):
    title = models.CharField(max_length=200, help_text="Project Name")
    client_name = models.CharField(max_length=200, blank=True)
    summary = models.TextField(help_text="Short description for the project card")
    detailed_description = models.TextField(blank=True, help_text="Full case study details")
    image = models.ImageField(upload_to='portfolio/', help_text="Main showcase image")
    project_url = models.URLField(blank=True, help_text="Link to the live project")
    completion_date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = "Project"
        verbose_name_plural = "Portfolio Projects"

    def __str__(self):
        return f"{self.title} - {self.client_name}"


# ==========================================
# 3. BLOG MODEL (For SEO & Updates)
# ==========================================
class BlogPost(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True, blank=True)
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='blog_posts')
    content = models.TextField(help_text="Main article content")
    cover_image = models.ImageField(upload_to='blog/', blank=True, null=True)
    is_published = models.BooleanField(default=False, help_text="Check this box to publish to the live site")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = "Blog Post"
        verbose_name_plural = "Blog Posts"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


# ==========================================
# 4. CONTACT MODEL (Form Submissions)
# ==========================================
class ContactInquiry(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()
    is_resolved = models.BooleanField(default=False, help_text="Mark as True when you have replied to the client")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = "Contact Inquiry"
        verbose_name_plural = "Contact Inquiries"

    def __str__(self):
        status = "✅ Resolved" if self.is_resolved else "❌ Pending"
        return f"{self.email} - {self.subject} ({status})"