from rest_framework import serializers

from .models import Expense, Income


class BaseTransactionSerializer(serializers.ModelSerializer):
    """Shared serializer mapping DRF fields to the frontend's expected JSON schema."""

    _id = serializers.IntegerField(source='id', read_only=True)
    date = serializers.DateTimeField(input_formats=['iso-8601', '%Y-%m-%d', '%d/%m/%Y'])
    description = serializers.CharField(max_length=200, required=False, allow_blank=True, default='')
    createdAt = serializers.DateTimeField(source='created_at', read_only=True)
    updatedAt = serializers.DateTimeField(source='updated_at', read_only=True)
    type = serializers.CharField(read_only=True)

    class Meta:
        fields = [
            '_id',
            'id',
            'title',
            'amount',
            'type',
            'date',
            'category',
            'description',
            'createdAt',
            'updatedAt',
        ]

    def validate_title(self, value):
        return value.strip()

    def validate_category(self, value):
        return value.strip()

    def validate_description(self, value):
        return value.strip() if value else ''

    def validate_amount(self, value):
        if value <= 0:
            raise serializers.ValidationError('Amount must be a positive number!')
        return value


class IncomeSerializer(BaseTransactionSerializer):
    """Serializer for Income entries."""

    class Meta(BaseTransactionSerializer.Meta):
        model = Income


class ExpenseSerializer(BaseTransactionSerializer):
    """Serializer for Expense entries."""

    class Meta(BaseTransactionSerializer.Meta):
        model = Expense
