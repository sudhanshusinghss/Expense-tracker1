import math

from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Expense, Income
from .serializers import ExpenseSerializer, IncomeSerializer


def _extract_first_error(errors):
    """Return a single human-readable error message from DRF serializer errors."""
    for field, messages in errors.items():
        if isinstance(messages, list) and messages:
            msg = str(messages[0])
            return msg if field == 'non_field_errors' else f'{field}: {msg}'
        if isinstance(messages, dict):
            return _extract_first_error(messages)
    return 'Validation error'


def _validate_required_and_amount(data):
    """Match the API validation rules and error messages (description/reference is optional)."""
    for field in ('title', 'category', 'date'):
        value = data.get(field)
        if value is None or (isinstance(value, str) and not value.strip()):
            return 'All fields are required!'

    raw_amount = data.get('amount')
    if raw_amount is None or isinstance(raw_amount, bool) or (isinstance(raw_amount, str) and not raw_amount.strip()):
        return 'Amount must be a positive number!'
    try:
        numeric_amount = float(raw_amount)
    except (TypeError, ValueError):
        return 'Amount must be a positive number!'

    if not math.isfinite(numeric_amount) or numeric_amount <= 0:
        return 'Amount must be a positive number!'
    return None


class BaseTransactionCreateView(APIView):
    """Create a transaction (income or expense) with parity response payloads."""

    serializer_class = None
    success_message = ''

    def post(self, request):
        validation_error = _validate_required_and_amount(request.data)
        if validation_error:
            return Response({'message': validation_error}, status=status.HTTP_400_BAD_REQUEST)

        serializer = self.serializer_class(data=request.data)
        if not serializer.is_valid():
            return Response(
                {'message': _extract_first_error(serializer.errors)},
                status=status.HTTP_400_BAD_REQUEST,
            )

        serializer.save()
        return Response({'message': self.success_message}, status=status.HTTP_200_OK)


class BaseTransactionListView(APIView):
    """List transactions ordered from newest to oldest."""

    model_class = None
    serializer_class = None

    def get(self, request):
        queryset = self.model_class.objects.all().order_by('-created_at')
        serializer = self.serializer_class(queryset, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


class BaseTransactionDeleteView(APIView):
    """Delete a transaction by primary key."""

    model_class = None
    not_found_message = ''
    success_message = ''

    def delete(self, request, pk):
        deleted_count, _ = self.model_class.objects.filter(pk=pk).delete()
        if deleted_count == 0:
            return Response({'message': self.not_found_message}, status=status.HTTP_404_NOT_FOUND)
        return Response({'message': self.success_message}, status=status.HTTP_200_OK)


class AddIncomeView(BaseTransactionCreateView):
    serializer_class = IncomeSerializer
    success_message = 'Income Added'


class GetIncomesView(BaseTransactionListView):
    model_class = Income
    serializer_class = IncomeSerializer


class DeleteIncomeView(BaseTransactionDeleteView):
    model_class = Income
    not_found_message = 'Income not found'
    success_message = 'Income Deleted'


class AddExpenseView(BaseTransactionCreateView):
    serializer_class = ExpenseSerializer
    success_message = 'Expense Added'


class GetExpensesView(BaseTransactionListView):
    model_class = Expense
    serializer_class = ExpenseSerializer


class DeleteExpenseView(BaseTransactionDeleteView):
    model_class = Expense
    not_found_message = 'Expense not found'
    success_message = 'Expense Deleted'
