from django.contrib import admin # type: ignore

# Register your models here.
from .models import Product, BusinessInfo, Map, Business, Grocery, Users, Food


admin.site.register(Product)
admin.site.register(BusinessInfo)
admin.site.register(Map)
admin.site.register(Business)
admin.site.register(Grocery)
admin.site.register(Users)
admin.site.register(Food)
