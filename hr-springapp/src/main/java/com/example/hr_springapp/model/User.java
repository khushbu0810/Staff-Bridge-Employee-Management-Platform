package com.example.hr_springapp.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Entity
@AllArgsConstructor
@Getter
@Setter
public class User {
    @Id
    @GeneratedValue
    private int userId;
    private String email;
    private String password;
    private String username;
    private String phoneNumber;
    private String userRole;
    private Boolean accountStatus;

    public User() {
        accountStatus = false;
    }
}
