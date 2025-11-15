package com.example.hr_springapp.service;

import com.example.hr_springapp.model.Attendance;
import com.example.hr_springapp.model.Employee;
import com.example.hr_springapp.model.LeaveRequest;
import com.example.hr_springapp.repository.EmployeeRepo;
import com.example.hr_springapp.repository.LeaveRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class LeaveServiceImpl implements LeaveService {
    LeaveRepo leaveRepo;
    EmployeeRepo employeeRepo;

    @Autowired
    public LeaveServiceImpl(LeaveRepo leaveRepo,EmployeeRepo employeeRepo) {
        this.leaveRepo = leaveRepo;
        this.employeeRepo = employeeRepo;
    }

    @Override
    public LeaveRequest addLeave(LeaveRequest leave) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        System.out.println("Logged-in username/email: " + username);

        Optional<Employee> employeeOpt = employeeRepo.findByEmail(username);
        System.out.println("Employee found: " + employeeOpt.isPresent());

        if(employeeOpt.isEmpty()){
            throw new RuntimeException("Employee not found for username: " + username);
        }
        leave.setEmployee(employeeOpt.get());
        return leaveRepo.save(leave);
    }

    @Override
    public List<LeaveRequest> getAllLeaves() {
        return leaveRepo.findAll();
    }

    @Override
    public LeaveRequest getLeaveById(int id) {
        Optional<LeaveRequest> leave = leaveRepo.findById(id);
        return leave.orElse(null);
    }

    @Override
    public List<LeaveRequest> getLeaveOfEmployee(int userId) {
        Optional<Employee> employee = employeeRepo.findByUserId(userId);
        if(employee.isEmpty()){
            throw new RuntimeException("Employee not found for userId: " + userId);
        }
        return leaveRepo.findByEmployee(employee.get());
    }

    @Override
    public LeaveRequest updateLeave(LeaveRequest leave, int id) {
        Optional<LeaveRequest> optLeave = leaveRepo.findById(id);
        if(optLeave.isPresent()){
            LeaveRequest l = optLeave.get();
            l.setLeaveType(leave.getLeaveType());
            l.setLeaveTitle(leave.getLeaveTitle());
            l.setReason(leave.getReason());
            l.setAppliedDate(leave.getAppliedDate());
            l.setEndDate(leave.getEndDate());
            l.setStartDate(leave.getStartDate());
            l.setStatus(leave.getStatus());
            return leaveRepo.save(l);
        }
        return null;
    }

    @Override
    public Boolean deleteLeave(int id) {
        Optional<LeaveRequest> leave = leaveRepo.findById(id);
        if(leave.isPresent()){
            LeaveRequest l = leave.get();
            leaveRepo.delete(l);
            return true;
        }
        return false;
    }

    @Override
    public LeaveRequest updateLeaveStatus(int id, String status) {
        LeaveRequest leave=leaveRepo.findById(id).orElse(null);
        if(leave!=null){
            leave.setStatus(status);
            return leaveRepo.save(leave);
        }
        return null;
    }
}
