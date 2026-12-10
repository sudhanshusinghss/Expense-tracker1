from django.urls import re_path

from .views import (
    AddExpenseView,
    AddIncomeView,
    DeleteExpenseView,
    DeleteIncomeView,
    GetExpensesView,
    GetIncomesView,
)

urlpatterns = [
    re_path(r'^add-income/?$', AddIncomeView.as_view(), name='add-income'),
    re_path(r'^get-incomes/?$', GetIncomesView.as_view(), name='get-incomes'),
    re_path(r'^delete-income/(?P<pk>\d+)/?$', DeleteIncomeView.as_view(), name='delete-income'),
    re_path(r'^add-expense/?$', AddExpenseView.as_view(), name='add-expense'),
    re_path(r'^get-expenses/?$', GetExpensesView.as_view(), name='get-expenses'),
    re_path(r'^delete-expense/(?P<pk>\d+)/?$', DeleteExpenseView.as_view(), name='delete-expense'),
]
