package com.example.hr_springapp.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@AllArgsConstructor
@Setter
@Getter
public class LeaveRequest {
    @Id
    @GeneratedValue
    private int id;
    private String leaveTitle;
    private String leaveType;
    private LocalDate startDate;
    private LocalDate endDate;
    private String reason;
    private String status;
    private LocalDate appliedDate;
    private int numberOfDays;

    @ManyToOne
    private Employee employee;

    public LeaveRequest() {
    }
}
