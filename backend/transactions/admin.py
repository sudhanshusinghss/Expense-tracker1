from django.contrib import admin

from .models import Expense, Income


@admin.register(Income)
class IncomeAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'amount', 'category', 'date', 'created_at')
    list_filter = ('category', 'date')
    search_fields = ('title', 'description', 'category')


@admin.register(Expense)
class ExpenseAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'amount', 'category', 'date', 'created_at')
    list_filter = ('category', 'date')
    search_fields = ('title', 'description', 'category')
