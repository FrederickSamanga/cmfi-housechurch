import uuid
from django.contrib.auth.models import AbstractUser
from django.db import models


class CustomUser(AbstractUser):
    """Custom user model with role-based access for house church management."""

    ROLE_CHOICES = [
        ('admin', 'Administrator'),
        ('provincial', 'Provincial Leader'),
        ('locality', 'Locality Leader'),
        ('housechurch', 'House Church Leader'),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    full_name = models.CharField(max_length=200)
    phone_number = models.CharField(max_length=20, unique=True)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='housechurch')

    # Role-based assignments (nullable based on role)
    province = models.ForeignKey(
        'church.Province',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='assigned_users'
    )
    locality = models.ForeignKey(
        'church.Locality',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='assigned_users'
    )
    house_church = models.ForeignKey(
        'church.HouseChurch',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='assigned_users'
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    # Use phone_number as username for login
    USERNAME_FIELD = 'phone_number'
    REQUIRED_FIELDS = ['username', 'full_name']

    class Meta:
        db_table = 'users'
        verbose_name = 'User'
        verbose_name_plural = 'Users'

    def __str__(self):
        return f"{self.full_name} ({self.get_role_display()})"

    def save(self, *args, **kwargs):
        # Auto-set username to phone_number if not set
        if not self.username:
            self.username = self.phone_number
        super().save(*args, **kwargs)
