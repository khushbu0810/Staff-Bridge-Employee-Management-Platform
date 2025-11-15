package com.example.hr_springapp.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@AllArgsConstructor
@Getter
@Setter
public class Attendance {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private LocalDate todayDate;
    private LocalTime checkInTime;
    private LocalTime checkOutTime;
    private String approvalStatus;

    @ManyToOne
    private Employee employee;

    public Attendance() {
    }
}
