from django.db import models


class BaseTransaction(models.Model):
    """Abstract base model sharing common fields for income and expense records."""

    title = models.CharField(max_length=50)
    amount = models.FloatField()
    date = models.DateTimeField()
    category = models.CharField(max_length=100)
    description = models.CharField(max_length=200, blank=True, default='')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.title} ({self.amount})"


class Income(BaseTransaction):
    """Represents a single income entry."""

    type = models.CharField(max_length=20, default='income')


class Expense(BaseTransaction):
    """Represents a single expense entry."""

    type = models.CharField(max_length=20, default='expense')
