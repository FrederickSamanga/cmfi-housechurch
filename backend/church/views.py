from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Count
from .models import Province, Locality, HouseChurch, Member
from .serializers import (
    ProvinceSerializer, LocalitySerializer,
    HouseChurchSerializer, MemberSerializer, MemberListSerializer
)


class ProvinceViewSet(viewsets.ModelViewSet):
    """API endpoints for provinces. Admin and Provincial leaders only."""
    queryset = Province.objects.filter(is_active=True)
    serializer_class = ProvinceSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'admin':
            return Province.objects.all()
        elif user.role == 'provincial':
            return Province.objects.filter(id=user.province_id)
        return Province.objects.none()


class LocalityViewSet(viewsets.ModelViewSet):
    """API endpoints for localities."""
    queryset = Locality.objects.filter(is_active=True)
    serializer_class = LocalitySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        qs = Locality.objects.select_related('province')

        if user.role == 'admin':
            return qs.all()
        elif user.role == 'provincial':
            return qs.filter(province_id=user.province_id)
        elif user.role == 'locality':
            return qs.filter(id=user.locality_id)
        return qs.none()

    def perform_create(self, serializer):
        # Provincial leaders can only create in their province
        user = self.request.user
        if user.role == 'provincial' and user.province_id:
            serializer.save(province_id=user.province_id)
        else:
            serializer.save()


class HouseChurchViewSet(viewsets.ModelViewSet):
    """API endpoints for house churches."""
    queryset = HouseChurch.objects.filter(is_active=True)
    serializer_class = HouseChurchSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        qs = HouseChurch.objects.select_related('locality', 'locality__province')
        qs = qs.annotate(member_count=Count('members', filter=Member.objects.filter(is_active=True)))

        if user.role == 'admin':
            return qs.all()
        elif user.role == 'provincial':
            return qs.filter(locality__province_id=user.province_id)
        elif user.role == 'locality':
            return qs.filter(locality_id=user.locality_id)
        elif user.role == 'housechurch':
            return qs.filter(id=user.house_church_id)
        return qs.none()

    @action(detail=True, methods=['get'])
    def members(self, request, pk=None):
        """Get all members of a house church."""
        house_church = self.get_object()
        members = house_church.members.filter(is_active=True)
        serializer = MemberListSerializer(members, many=True)
        return Response(serializer.data)


class MemberViewSet(viewsets.ModelViewSet):
    """API endpoints for members."""
    queryset = Member.objects.filter(is_active=True)
    serializer_class = MemberSerializer
    permission_classes = [IsAuthenticated]

    def get_serializer_class(self):
        if self.action == 'list':
            return MemberListSerializer
        return MemberSerializer

    def get_queryset(self):
        user = self.request.user
        qs = Member.objects.select_related('house_church', 'house_church__locality')

        if user.role == 'admin':
            return qs.all()
        elif user.role == 'provincial':
            return qs.filter(house_church__locality__province_id=user.province_id)
        elif user.role == 'locality':
            return qs.filter(house_church__locality_id=user.locality_id)
        elif user.role == 'housechurch':
            return qs.filter(house_church_id=user.house_church_id)
        return qs.none()

    def perform_create(self, serializer):
        # House church leaders can only add to their house church
        user = self.request.user
        if user.role == 'housechurch' and user.house_church_id:
            serializer.save(house_church_id=user.house_church_id)
        else:
            serializer.save()

    @action(detail=False, methods=['get'])
    def search(self, request):
        """Search members by name or phone."""
        query = request.query_params.get('q', '')
        if len(query) < 2:
            return Response([])

        members = self.get_queryset().filter(
            full_name__icontains=query
        ) | self.get_queryset().filter(
            phone_number__icontains=query
        )
        serializer = MemberListSerializer(members[:20], many=True)
        return Response(serializer.data)
