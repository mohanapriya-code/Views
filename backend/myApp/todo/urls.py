
from django.urls import path
from .views import Task_View
urlpatterns = [
    path('view/',Task_View.as_view(),name='task_view'),
    path('view/<int:task_id>',Task_View.as_view(),name='task_view'),
    path('edit/<int:task_id>',Task_View.as_view(),name='task_update')
]