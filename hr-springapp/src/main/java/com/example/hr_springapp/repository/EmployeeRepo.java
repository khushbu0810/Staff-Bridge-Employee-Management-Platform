package com.example.hr_springapp.repository;
import com.example.hr_springapp.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;


@Repository
public interface EmployeeRepo extends JpaRepository<Employee, Integer> {
    Optional<Employee> findByUserId(int userId);

    Optional<Employee> findByEmail(String username);
}
