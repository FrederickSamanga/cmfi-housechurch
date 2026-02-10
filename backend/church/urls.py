from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'provinces', views.ProvinceViewSet)
router.register(r'localities', views.LocalityViewSet)
router.register(r'house-churches', views.HouseChurchViewSet)
router.register(r'members', views.MemberViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
