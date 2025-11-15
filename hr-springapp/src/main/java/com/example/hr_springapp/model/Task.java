package com.example.hr_springapp.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@AllArgsConstructor
@Getter
@Setter
public class Task {
    @Id
    @GeneratedValue
    private int id;
    private String taskName;
    private String description;
    private LocalDate startDate;
    private LocalDate dueDate;
    private LocalDate completedDate;
    private String status;
    private String priority;
    private String assignee;
    private String remarks;

    @ManyToOne
    private Employee employee;

    public Task() {
    }
}
