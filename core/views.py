"""
Views for core app - Demonstrates UI/UX principles
"""
from django.shortcuts import render
from django.views.generic import TemplateView
from django.http import JsonResponse


class HomeView(TemplateView):
    """
    Home page view with modern UI/UX
    
    UX Principles Applied:
    - Clear navigation
    - Responsive design
    - Accessible markup
    - Fast load time
    """
    template_name = 'pages/home.html'
    
    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['page_title'] = 'Welcome to Our Modern App'
        context['features'] = [
            {
                'icon': '📱',
                'title': 'Responsive Design',
                'description': 'Works seamlessly on all devices'
            },
            {
                'icon': '⚡',
                'title': 'Fast Performance',
                'description': 'Optimized for speed and efficiency'
            },
            {
                'icon': '♿',
                'title': 'Accessible',
                'description': 'Designed for everyone'
            },
            {
                'icon': '🎨',
                'title': 'Modern UI',
                'description': 'Clean and intuitive interface'
            },
        ]
        return context


class ComponentsView(TemplateView):
    """Showcase of UI components and patterns"""
    template_name = 'pages/components.html'
    
    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['page_title'] = 'UI Components'
        context['colors'] = [
            '#3498db',  # Blue
            '#2ecc71',  # Green
            '#e74c3c',  # Red
            '#f39c12',  # Orange
        ]
        return context


def api_status(request):
    """Simple API endpoint for status"""
    return JsonResponse({
        'status': 'success',
        'message': 'API is running',
        'version': '1.0.0'
    })
