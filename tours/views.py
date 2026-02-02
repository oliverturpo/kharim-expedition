from django.shortcuts import render

def destinations(request):
    """Vista de la página de destinos"""
    return render(request, 'destination.html')

def salidas_diarias(request):
    """Vista de la página de salidas diarias"""
    return render(request, 'salidas_diarias.html')
