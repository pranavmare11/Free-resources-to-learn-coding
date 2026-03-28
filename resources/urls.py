from django.urls import path
from . import views

urlpatterns = [
    path('',views.home),
    path('challange/',views.challange),
    path('ai/',views.AI),
    path('youtube/',views.Youtube)
]