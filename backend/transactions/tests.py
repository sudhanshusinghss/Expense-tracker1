from django.test import TestCase
from rest_framework import status
from rest_framework.test import APIClient


class TransactionAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_income_crud_lifecycle(self):
        payload = {
            'title': 'Monthly Salary',
            'amount': '50000',
            'date': '2026-12-10T06:17:24.000Z',
            'category': 'salary',
            'description': 'Dec salary',
        }
        create_res = self.client.post('/api/v1/add-income', payload, format='json')
        self.assertEqual(create_res.status_code, status.HTTP_200_OK)
        self.assertEqual(create_res.json(), {'message': 'Income Added'})

        list_res = self.client.get('/api/v1/get-incomes')
        self.assertEqual(list_res.status_code, status.HTTP_200_OK)
        items = list_res.json()
        self.assertEqual(len(items), 1)
        self.assertEqual(items[0]['title'], 'Monthly Salary')
        self.assertEqual(items[0]['amount'], 50000.0)
        self.assertEqual(items[0]['type'], 'income')
        self.assertIn('_id', items[0])
        self.assertIn('createdAt', items[0])
        self.assertIn('updatedAt', items[0])

        item_id = items[0]['_id']
        del_res = self.client.delete(f'/api/v1/delete-income/{item_id}')
        self.assertEqual(del_res.status_code, status.HTTP_200_OK)
        self.assertEqual(del_res.json(), {'message': 'Income Deleted'})
        self.assertEqual(self.client.get('/api/v1/get-incomes').json(), [])

    def test_expense_crud_lifecycle_with_date_only_string(self):
        payload = {
            'title': 'Groceries',
            'amount': 1250.5,
            'date': '2026-12-10',
            'category': 'groceries',
            'description': 'Weekly items',
        }
        create_res = self.client.post('/api/v1/add-expense/', payload, format='json')
        self.assertEqual(create_res.status_code, status.HTTP_200_OK)
        self.assertEqual(create_res.json(), {'message': 'Expense Added'})

        list_res = self.client.get('/api/v1/get-expenses')
        self.assertEqual(list_res.status_code, status.HTTP_200_OK)
        items = list_res.json()
        self.assertEqual(len(items), 1)
        self.assertEqual(items[0]['type'], 'expense')
        self.assertEqual(items[0]['amount'], 1250.5)

        del_res = self.client.delete(f"/api/v1/delete-expense/{items[0]['_id']}")
        self.assertEqual(del_res.status_code, status.HTTP_200_OK)
        self.assertEqual(del_res.json(), {'message': 'Expense Deleted'})

    def test_validation_errors_match_contract(self):
        missing_res = self.client.post('/api/v1/add-income', {'title': 'Test'}, format='json')
        self.assertEqual(missing_res.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(missing_res.json(), {'message': 'All fields are required!'})

        bad_amount_res = self.client.post(
            '/api/v1/add-expense',
            {
                'title': 'Lunch',
                'amount': -10,
                'date': '2026-12-10',
                'category': 'takeaways',
                'description': 'Food',
            },
            format='json',
        )
        self.assertEqual(bad_amount_res.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(bad_amount_res.json(), {'message': 'Amount must be a positive number!'})

    def test_optional_description_allowed(self):
        res = self.client.post(
            '/api/v1/add-income',
            {
                'title': 'Salary',
                'amount': 15000,
                'date': '2026-12-10',
                'category': 'salary',
                'description': '',
            },
            format='json',
        )
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(res.json(), {'message': 'Income Added'})
        items = self.client.get('/api/v1/get-incomes').json()
        self.assertEqual(items[0]['description'], '')

    def test_delete_missing_returns_404(self):
        res = self.client.delete('/api/v1/delete-income/99999')
        self.assertEqual(res.status_code, status.HTTP_404_NOT_FOUND)
        self.assertEqual(res.json(), {'message': 'Income not found'})
