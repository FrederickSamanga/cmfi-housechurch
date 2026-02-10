from rest_framework import serializers
from .models import Province, Locality, HouseChurch, Member


class ProvinceSerializer(serializers.ModelSerializer):
    locality_count = serializers.SerializerMethodField()

    class Meta:
        model = Province
        fields = ['id', 'name', 'code', 'is_active', 'locality_count', 'created_at']
        read_only_fields = ['id', 'created_at']

    def get_locality_count(self, obj):
        return obj.localities.filter(is_active=True).count()


class LocalitySerializer(serializers.ModelSerializer):
    province_name = serializers.CharField(source='province.name', read_only=True)
    house_church_count = serializers.SerializerMethodField()

    class Meta:
        model = Locality
        fields = [
            'id', 'name', 'province', 'province_name',
            'is_active', 'house_church_count', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']

    def get_house_church_count(self, obj):
        return obj.house_churches.filter(is_active=True).count()


class HouseChurchSerializer(serializers.ModelSerializer):
    locality_name = serializers.CharField(source='locality.name', read_only=True)
    province_name = serializers.CharField(source='locality.province.name', read_only=True)
    member_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = HouseChurch
        fields = [
            'id', 'assembly_name', 'locality', 'locality_name', 'province_name',
            'leaders', 'treasurers', 'date_planted',
            'meeting_day', 'meeting_time', 'address',
            'is_active', 'member_count', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']


class MemberSerializer(serializers.ModelSerializer):
    house_church_name = serializers.CharField(
        source='house_church.assembly_name',
        read_only=True
    )
    age = serializers.IntegerField(read_only=True)
    baptism_status = serializers.CharField(read_only=True)

    class Meta:
        model = Member
        fields = [
            'id', 'full_name', 'date_of_birth', 'age', 'gender',
            'baptism_water', 'baptism_spirit', 'baptism_status',
            'disciple_maker', 'phone_number', 'physical_address', 'id_number',
            'house_church', 'house_church_name',
            'date_joined', 'is_active', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class MemberListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for member lists."""
    baptism_status = serializers.CharField(read_only=True)

    class Meta:
        model = Member
        fields = [
            'id', 'full_name', 'phone_number',
            'baptism_status', 'is_active'
        ]
