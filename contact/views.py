from django.shortcuts import render

def contact(request):
    """Vista de la página de contacto"""
    return render(request, 'contact.html')
