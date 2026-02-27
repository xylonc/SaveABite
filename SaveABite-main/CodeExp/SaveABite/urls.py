from django.urls import path
from . import views

urlpatterns = [
    path("", views.index, name="index"),
    path("foodfinder/", views.foodfinder, name="foodfinder"),
    path("foodtracker/", views.foodtracker, name="foodtracker"),
    path("login/", views.login_view, name="login"),
    path("logout/", views.logout_view, name="logout"),
]