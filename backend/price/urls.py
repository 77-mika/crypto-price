from django.urls import path
from .views import CryptoPrice

urlpatterns = [
    path('crypto/<str:coin_id>/',CryptoPrice.as_view(),name="crypto-price"),
]