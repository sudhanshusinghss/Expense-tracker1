from django.conf import settings
from django.contrib import admin
from django.http import HttpResponse, JsonResponse
from django.urls import include, path, re_path
from django.views import View


def health_check(request):
    return JsonResponse({'status': 'ok', 'service': 'expense-tracker-api'})


class FrontendAppView(View):
    """Serve the built React SPA index.html when available."""

    def get(self, request, *args, **kwargs):
        index_file = settings.FRONTEND_BUILD_DIR / 'index.html'
        if index_file.exists():
            return HttpResponse(index_file.read_text(encoding='utf-8'), content_type='text/html')
        return JsonResponse({'status': 'ok', 'service': 'expense-tracker-api'})


urlpatterns = [
    path('health/', health_check, name='health-check'),
    path('health', health_check),
    path('admin/', admin.site.urls),
    path('api/v1/', include('transactions.urls')),
    re_path(r'^(?!api/|admin/|static/|health/?$).*$', FrontendAppView.as_view(), name='frontend'),
]
