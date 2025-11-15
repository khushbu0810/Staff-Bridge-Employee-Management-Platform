package com.example.hr_springapp.repository;

import com.example.hr_springapp.model.Attendance;
import com.example.hr_springapp.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AttendanceRepo extends JpaRepository<Attendance, Integer> {
    List<Attendance> findByEmployee_Id(int employeeId);

    List<Attendance> findByEmployee(Employee employee);
}
