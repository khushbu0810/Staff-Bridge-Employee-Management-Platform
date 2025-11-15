package com.example.hr_springapp.controller;

import com.example.hr_springapp.model.Task;
import com.example.hr_springapp.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/task")
public class TaskController {
    TaskService taskService;
    @Autowired
    public void setTaskService(TaskService taskService) {
        this.taskService = taskService;
    }

    @PostMapping
    public ResponseEntity<Task> addTask(@RequestBody Task task){
        Task addTask = taskService.addTask(task);
        if(addTask==null){
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.status(200).body(addTask);
    }

    @GetMapping
    public ResponseEntity<List<Task>> getAllTasks(){
        List<Task> allTasks = taskService.getAllTasks();
        if(allTasks==null){
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.status(200).body(allTasks);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Task> getTaskById(@PathVariable int id){
        Task task = taskService.getTaskById(id);
        if(task==null){
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.status(200).body(task);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Task> updateTask(@RequestBody Task task,@PathVariable int id){
        Task updateTask = taskService.updateTask(task,id);
        if(updateTask==null){
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.status(200).body(updateTask);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTask(@PathVariable int id){
        boolean task=taskService.deleteTaskById(id);
        if(task){
            return ResponseEntity.status(200).body("Delete task successfully");
        }
        return ResponseEntity.status(404).body("Delete task failed");
    }
}
