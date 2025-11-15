package com.example.hr_springapp.service;

import com.example.hr_springapp.model.Task;
import com.example.hr_springapp.repository.TaskRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TaskServiceImpl implements TaskService {
    TaskRepo taskRepo;

    @Autowired
    public TaskServiceImpl(TaskRepo taskRepo) {
        this.taskRepo = taskRepo;
    }

    @Override
    public List<Task> getAllTasks() {
        return taskRepo.findAll();
    }

    @Override
    public Task getTaskById(int id) {
        Optional<Task> task = taskRepo.findById(id);
        return task.orElse(null);
    }

    @Override
    public Task addTask(Task task) {
        return taskRepo.save(task);
    }

    @Override
    public Task updateTask(Task task, int id) {
        Optional<Task> optionalTask = taskRepo.findById(id);
        if(optionalTask.isPresent()){
            Task taskToUpdate = optionalTask.get();
            taskToUpdate.setDescription(task.getDescription());
            taskToUpdate.setPriority(task.getPriority());
            taskToUpdate.setTaskName(task.getTaskName());
            taskToUpdate.setCompletedDate(task.getCompletedDate());
            taskToUpdate.setDueDate(task.getDueDate());
            taskToUpdate.setStatus(task.getStatus());
            taskToUpdate.setAssignee(task.getAssignee());
            return taskRepo.save(taskToUpdate);
        }
        return null;
    }

    @Override
    public Boolean deleteTaskById(int id) {
        Optional<Task> task = taskRepo.findById(id);
        if(task.isPresent()){
            Task deleteTask = task.get();
            taskRepo.delete(deleteTask);
            return true;
        }
        return false;
    }
}
