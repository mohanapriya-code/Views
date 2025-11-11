from django.shortcuts import render
from .models import Task
from rest_framework.views import APIView
from rest_framework.response import Response
from .serializers import TaskSerializer
from rest_framework import status

# Create your views here.
class Task_View(APIView):
 def get(self, request, task_id=None):
      if task_id:
        try:
            task = Task.objects.get(id=task_id)
            serializer = TaskSerializer(task)
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Task.DoesNotExist:
            return Response(
                {"error": f"Task with ID {task_id} not found"},
                status=status.HTTP_404_NOT_FOUND
            )
      else:
        tasks = Task.objects.all()
        serializer = TaskSerializer(tasks, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

 
 def post(self,request):
     serializer=TaskSerializer(data=request.data)
     if serializer.is_valid():
         serializer.save()
         return Response(serializer.data, status=status.HTTP_201_CREATED)
     return Response(serializer.error, status=status.HTTP_400_BAD_REQUEST)
    
 def put(self,request,task_id):
     task=Task.objects.get(id=task_id)
     serializer=TaskSerializer(task, data=request.data)
     if serializer.is_valid():
         serializer.save()
         return Response(serializer.data, status=status.HTTP_201_CREATED)
     return Response(serializer.error, status=status.HTTP_400_BAD_REQUEST)
 
 def delete(self,request,task_id):
     task=Task.objects.get(id=task_id)
     task.delete()
     return Response({"message": "Task deleted successfully"}, status=status.HTTP_204_NO_CONTENT)
 
 def patch(self, request, task_id):
        task = Task.objects.get(id=task_id)
        if not task:
            return Response({"error": "Task not found"}, status=404)
        serializer = TaskSerializer(task, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=400)
 
 
 
  