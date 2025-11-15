package com.example.hr_springapp.service;

import com.example.hr_springapp.model.Attendance;
import com.example.hr_springapp.model.LeaveRequest;

import java.util.List;

public interface LeaveService {
    LeaveRequest addLeave(LeaveRequest leave);
    List<LeaveRequest> getAllLeaves();
    LeaveRequest getLeaveById(int id);

    List<LeaveRequest> getLeaveOfEmployee(int userId);

    LeaveRequest updateLeave(LeaveRequest leave, int id);
    Boolean deleteLeave(int id);
    LeaveRequest updateLeaveStatus(int id, String status);
}
