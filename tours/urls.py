from django.urls import path
from . import views

app_name = 'tours'

urlpatterns = [
    path('destinations/', views.destinations, name='destinations'),
    path('salidas-diarias/', views.salidas_diarias, name='salidas_diarias'),
]
