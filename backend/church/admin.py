from django.contrib import admin
from .models import Province, Locality, HouseChurch, Member


@admin.register(Province)
class ProvinceAdmin(admin.ModelAdmin):
    list_display = ['name', 'code', 'is_active', 'created_at']
    list_filter = ['is_active']
    search_fields = ['name', 'code']


@admin.register(Locality)
class LocalityAdmin(admin.ModelAdmin):
    list_display = ['name', 'province', 'is_active', 'created_at']
    list_filter = ['province', 'is_active']
    search_fields = ['name']


@admin.register(HouseChurch)
class HouseChurchAdmin(admin.ModelAdmin):
    list_display = ['assembly_name', 'locality', 'leaders', 'date_planted', 'is_active']
    list_filter = ['locality__province', 'locality', 'is_active']
    search_fields = ['assembly_name', 'leaders']
    date_hierarchy = 'date_planted'


@admin.register(Member)
class MemberAdmin(admin.ModelAdmin):
    list_display = ['full_name', 'house_church', 'phone_number', 'baptism_status', 'is_active']
    list_filter = ['house_church__locality', 'baptism_water', 'baptism_spirit', 'is_active']
    search_fields = ['full_name', 'phone_number', 'id_number']
    date_hierarchy = 'date_joined'
