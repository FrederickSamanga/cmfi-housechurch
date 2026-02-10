import uuid
from django.db import models


class Province(models.Model):
    """Province/Region for organizing localities."""

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=100, unique=True)
    code = models.CharField(max_length=10, unique=True, blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'provinces'
        ordering = ['name']

    def __str__(self):
        return self.name


class Locality(models.Model):
    """Locality/Center within a Province."""

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    province = models.ForeignKey(
        Province,
        on_delete=models.PROTECT,
        related_name='localities'
    )
    name = models.CharField(max_length=150)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'localities'
        verbose_name_plural = 'Localities'
        ordering = ['province__name', 'name']
        unique_together = ['province', 'name']

    def __str__(self):
        return f"{self.name} ({self.province.name})"


class HouseChurch(models.Model):
    """House Church belonging to a Locality."""

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    locality = models.ForeignKey(
        Locality,
        on_delete=models.PROTECT,
        related_name='house_churches'
    )
    assembly_name = models.CharField(
        max_length=200,
        help_text="Assembly at the..."
    )
    leaders = models.TextField(
        blank=True,
        help_text="Leader names (comma-separated)"
    )
    treasurers = models.TextField(
        blank=True,
        help_text="Treasurer names (comma-separated)"
    )
    date_planted = models.DateField(null=True, blank=True)
    meeting_day = models.CharField(max_length=20, blank=True)
    meeting_time = models.TimeField(null=True, blank=True)
    address = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'house_churches'
        verbose_name = 'House Church'
        verbose_name_plural = 'House Churches'
        ordering = ['locality__name', 'assembly_name']
        unique_together = ['locality', 'assembly_name']

    def __str__(self):
        return f"Assembly at {self.assembly_name}"

    @property
    def member_count(self):
        return self.members.filter(is_active=True).count()


class Member(models.Model):
    """Member belonging to a House Church."""

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    house_church = models.ForeignKey(
        HouseChurch,
        on_delete=models.PROTECT,
        related_name='members'
    )

    # Personal details
    full_name = models.CharField(max_length=200)
    date_of_birth = models.DateField(null=True, blank=True)
    gender = models.CharField(
        max_length=10,
        choices=[('Male', 'Male'), ('Female', 'Female')],
        blank=True
    )

    # Baptism status
    baptism_water = models.BooleanField(default=False, verbose_name='Water Baptism')
    baptism_spirit = models.BooleanField(default=False, verbose_name='Holy Spirit Baptism')

    # Discipleship
    disciple_maker = models.CharField(
        max_length=200,
        blank=True,
        help_text="Name of person who discipled them"
    )

    # Contact
    phone_number = models.CharField(max_length=20, blank=True)
    physical_address = models.TextField(blank=True)
    id_number = models.CharField(
        max_length=30,
        blank=True,
        unique=True,
        null=True,
        verbose_name='National ID'
    )

    # Membership
    date_joined = models.DateField(auto_now_add=True)
    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'members'
        ordering = ['full_name']

    def __str__(self):
        return self.full_name

    @property
    def age(self):
        """Calculate age from date_of_birth."""
        if not self.date_of_birth:
            return None
        from datetime import date
        today = date.today()
        return today.year - self.date_of_birth.year - (
            (today.month, today.day) < (self.date_of_birth.month, self.date_of_birth.day)
        )

    @property
    def baptism_status(self):
        """Return baptism status string."""
        if self.baptism_water and self.baptism_spirit:
            return "Water & Holy Spirit"
        elif self.baptism_water:
            return "Water"
        elif self.baptism_spirit:
            return "Holy Spirit"
        return "None"
