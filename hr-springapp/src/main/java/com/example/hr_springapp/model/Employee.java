package com.example.hr_springapp.model;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;


@Entity
@AllArgsConstructor
@Getter
@Setter
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private int id;
    private String firstName;
    private String lastName;
    private String email;
    private String gender;
    private String phoneNumber;
    private String address;
    private String designation;
    private String profilePicture;
    private LocalDate dateOfJoining;
    private String department;
    private String role;
    private int userId;

    public Employee() {
    }
}
