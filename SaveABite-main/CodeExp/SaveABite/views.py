from django.shortcuts import render
from django.http import HttpResponseRedirect, JsonResponse, HttpResponseBadRequest
from django.urls import reverse
from django.contrib.auth import authenticate, login, logout

from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import viewsets
from rest_framework.parsers import MultiPartParser, FormParser
from .models import BusinessInfo, Product, Map, Business, Grocery, Users, Food
from .serializers import  ProductSerializer, BusinessInfoSerializer, MapSerializer, BusinessSerializer, GrocerySerializer, UsersSerializer, FoodSerializer
from rest_framework.parsers import MultiPartParser , FormParser
# Create your views here.


class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    parser_classes = (MultiPartParser, FormParser)

class BusinessInfoViewSet(viewsets.ModelViewSet):
    queryset = BusinessInfo.objects.all()
    serializer_class = BusinessInfoSerializer

class MapViewSet(viewsets.ModelViewSet):
    queryset = Map.objects.all()
    serializer_class = MapSerializer

class BusinessViewSet(viewsets.ModelViewSet):
    queryset = Business.objects.all()
    serializer_class = BusinessSerializer
    parser_classes = (MultiPartParser, FormParser)

class FoodViewSet(viewsets.ModelViewSet):
    lookup_field = 'type'
    queryset = Food.objects.all()
    serializer_class = FoodSerializer

class GroceryViewSet(viewsets.ModelViewSet):
    queryset = Grocery.objects.all().order_by('expiry')
    serializer_class = GrocerySerializer

class UsersViewSet(viewsets.ModelViewSet):
    queryset = Users.objects.all()
    serializer_class = UsersSerializer


def index(request):
    if not request.user.is_authenticated:
        return HttpResponseRedirect(reverse("login"))
    return render(request, 'SaveABite/selector.html')

def foodfinder(request):
    return render(request, 'SaveABite/foodfinder.html')

def foodtracker(request):
    return render(request, 'SaveABite/foodtracker.html')

def login_view(request):
    if request.method == "POST":
        username = request.POST["username"]
        password = request.POST["password"]
        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            return HttpResponseRedirect(reverse("index"))
        else:
            return render(request, "SaveABite/login.html", {
                "message": "Invalid Credentials"
            })
    return render(request, "SaveABite/login.html")

def logout_view(request):
    logout(request)
    return render(request, "SaveABite/login.html", {
        "message": "Logged Out"
    })
