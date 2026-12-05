from django.db import models
from django.conf import settings

# Create your models here.
class JobApplication(models.Model):
    STATUS_CHOICES = [
        ('Applied','Applied'),
        ('Screening','Screening'),
        ('Interview','Interview'),
        ('Offer','Offer'),
        ('Rejected','Rejected')
    ]
    user = models.ForeignKey(
    settings.AUTH_USER_MODEL,
    on_delete=models.CASCADE,
    related_name="job_applications",
    null=True,
    blank=True
)
    company = models.CharField(max_length=100)
    role = models.CharField(max_length=100)
    location = models.CharField(max_length=100,blank=True)
    job_description = models.TextField(blank=True)
    status = models.CharField(max_length=20,choices=STATUS_CHOICES,default='Applied')
    applied_date = models.DateField()
    job_url = models.URLField(blank=True)
    create_at = models.DateTimeField(auto_now_add=True)
    update_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.role} at {self.company}"