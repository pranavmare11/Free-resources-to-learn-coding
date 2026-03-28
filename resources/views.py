from django.shortcuts import render
from django.http import HttpResponse

# Create your views here.
def home(request):
    return render(request, 'home/home.html')

def challange(request):
    return render(request, 'challange/index.html')

def AI(request):
    return render(request, 'AI/ai.html')

def Youtube(request):
    return render(request, 'Youtube/index.html')
