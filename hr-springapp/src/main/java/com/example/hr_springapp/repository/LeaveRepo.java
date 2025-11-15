package com.example.hr_springapp.repository;

import com.example.hr_springapp.model.Attendance;
import com.example.hr_springapp.model.Employee;
import com.example.hr_springapp.model.LeaveRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LeaveRepo extends JpaRepository<LeaveRequest,Integer> {
    List<LeaveRequest> findByEmployee(Employee employee);
}
