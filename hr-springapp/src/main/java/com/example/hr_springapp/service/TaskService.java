package com.example.hr_springapp.service;
import com.example.hr_springapp.model.Task;
import java.util.List;

public interface TaskService {
    List<Task> getAllTasks();
    Task getTaskById(int id);
    Task addTask(Task task);
    Task updateTask(Task task,int id);
    Boolean deleteTaskById(int id);
}
