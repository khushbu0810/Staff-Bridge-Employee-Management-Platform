package com.example.hr_springapp.service;

import com.example.hr_springapp.model.LoginDTO;
import com.example.hr_springapp.model.User;

public interface UserService {
    User createUser(User user);
    LoginDTO loginUser(User user);
}
