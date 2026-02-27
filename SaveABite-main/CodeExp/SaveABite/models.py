from django.db import models
from django.utils import timezone
from datetime import date, datetime

# Create your models here.
class Users(models.Model):
    username = models.CharField(unique=True, max_length=50)
    password = models.CharField(max_length=50)
    phonenumber = models.IntegerField()
    email = models.EmailField(max_length=50, null=True)
    permission = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.username}"

class Grocery(models.Model):

    user = models.ForeignKey(Users, related_name="groceries", on_delete=models.CASCADE)
    category = models.CharField(max_length=64)
    item = models.CharField(max_length=64)
    expiry = models.DateTimeField()

    def __str__(self):
        return f"{self.item}"

    @property
    def is_expired(self):
        return self.expiry.date() < timezone.now().date()
    
    @property
    def differenceDays(self):
        difference = self.expiry.date() - timezone.now().date()
        return difference.days

class Food(models.Model):
    type = models.CharField(max_length=64)
    
    def __str__(self) -> str:
        return f"{self.type} Food"

class Business(models.Model):

    name = models.CharField(unique=True,max_length=50)
    password = models.CharField(max_length=50)
    image = models.ImageField(upload_to="business/", null=True)
    food = models.ManyToManyField(Food, related_name='sellers') 

    def __str__(self):
        return f"{self.name}"
    
class BusinessInfo(models.Model):
    business = models.ForeignKey(Business, related_name="info", on_delete=models.CASCADE)
    owner = models.CharField(max_length=50)
    phoneNumber = models.IntegerField()
    email = models.EmailField(max_length=50, null=True)
    industry = models.CharField(max_length=50, null=True)
    address = models.CharField(max_length=100, null=True)
    description = models.TextField(max_length=100, null=True)
    operatingHours = models.CharField(max_length=100, null=True)
    
    def __str__(self):
        return f"Business {self.business}"

class Product(models.Model):
    business = models.ForeignKey(Business, related_name="products", on_delete=models.CASCADE)
    image = models.ImageField(upload_to="product/")
    item = models.CharField(max_length=64)
    description = models.TextField(max_length=100)
    weightPrice = models.CharField(max_length=30)
    oldPrice = models.CharField(max_length=30)
    newPrice = models.CharField(max_length=30)
    availability = models.BooleanField(default=True)
    allergies = models.CharField(max_length=100)
    cookedfoodExpiry = models.IntegerField(null=True)
    productExpiry = models.DateTimeField(null=True)


    def __str__(self):
        return f"{self.item}"
    
    @property
    def is_expired(self):
        date = self.productExpiry
        return date < timezone.now()
    
    @property
    def differenceDays(self):
        difference = self.productExpiry.date() - timezone.now().date()
        return difference.days

class Map(models.Model):
    business = models.ForeignKey(Business, related_name="location", on_delete=models.CASCADE)
    longitude = models.FloatField(max_length=64)
    latitude = models.FloatField(max_length=64)

