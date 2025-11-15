package com.example.hr_springapp.repository;

import com.example.hr_springapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepo extends JpaRepository<User,Integer> {

    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
    User findByEmail(String email);
}
