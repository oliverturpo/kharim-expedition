from django.shortcuts import render

def blog_list(request):
    """Vista de la página del blog"""
    return render(request, 'blog.html')
