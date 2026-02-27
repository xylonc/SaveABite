from rest_framework import serializers
from .models import Grocery, Product, BusinessInfo, Users, Map, Business, Food

class GrocerySerializer(serializers.ModelSerializer):
    class Meta:
        model = Grocery
        fields = ['id', 'user','category', 'item', 'expiry','is_expired', 'differenceDays']

class UsersSerializer(serializers.ModelSerializer):
    groceries = GrocerySerializer(many=True, read_only=True)

    class Meta:
        model = Users
        fields = ['id', 'username', 'password', 'phonenumber', 'email', 'permission', 'groceries']

class BusinessInfoSerializer(serializers.ModelSerializer):
    class Meta:
        model = BusinessInfo
        fields = ['id', 'business', 'owner', 'phoneNumber', 'email', 'industry', 'address', 'description', 'operatingHours']
    

class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = ['id','business', 'item', 'image', 'description', 'weightPrice', 'oldPrice', 'newPrice', 'allergies', 'cookedfoodExpiry', 'productExpiry', 'is_expired', 'differenceDays']


class MapSerializer(serializers.ModelSerializer):
    class Meta:
        model = Map
        fields = ['id', 'business', 'longitude', 'latitude']

class BusinessSerializer(serializers.ModelSerializer):
    info = BusinessInfoSerializer(many=True, read_only=True)
    products = ProductSerializer(many=True, read_only=True)
    location = MapSerializer(many=True, read_only=True)
    
    class Meta:
        model = Business
        fields = ['id', 'name', 'password', 'image', 'food', 'info', 'products', 'location']

class FoodSerializer(serializers.ModelSerializer):
    sellers = serializers.PrimaryKeyRelatedField(many=True, read_only=True)
    
    class Meta:
        model = Food
        fields = ['id', 'type', 'sellers']