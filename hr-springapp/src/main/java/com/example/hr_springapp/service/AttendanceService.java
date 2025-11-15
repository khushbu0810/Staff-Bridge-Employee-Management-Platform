package com.example.hr_springapp.service;

import com.example.hr_springapp.model.Attendance;

import java.util.List;

public interface AttendanceService {
    Attendance addAttendance(Attendance attendance);
    List<Attendance> getAllAttendances();
    Attendance getAttendanceById(int id);
    List<Attendance> getAttendanceOfEmployee(int employeeId);
    Attendance updateAttendance(Attendance attendance,int id);
    Boolean deleteAttendanceById(int id);
}
