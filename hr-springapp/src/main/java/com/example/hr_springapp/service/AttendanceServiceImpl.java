package com.example.hr_springapp.service;

import com.example.hr_springapp.model.Attendance;
import com.example.hr_springapp.model.Employee;
import com.example.hr_springapp.repository.AttendanceRepo;
import com.example.hr_springapp.repository.EmployeeRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class AttendanceServiceImpl implements AttendanceService {
    AttendanceRepo attendanceRepo;
    EmployeeRepo employeeRepo;
    @Autowired
    public AttendanceServiceImpl(AttendanceRepo attendanceRepo,EmployeeRepo employeeRepo) {
        this.attendanceRepo = attendanceRepo;
        this.employeeRepo = employeeRepo;
    }

    @Override
    public Attendance addAttendance(Attendance attendance) {
        attendance.setTodayDate(LocalDate.now());
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        System.out.println("Logged-in username/email: " + username);

        Optional<Employee> employeeOpt = employeeRepo.findByEmail(username);
        System.out.println("Employee found: " + employeeOpt.isPresent());

        if(employeeOpt.isEmpty()){
            throw new RuntimeException("Employee not found for username: " + username);
        }
        attendance.setEmployee(employeeOpt.get());
        return attendanceRepo.save(attendance);
    }

    @Override
    public List<Attendance> getAllAttendances() {
        return attendanceRepo.findAll();
    }

    @Override
    public Attendance getAttendanceById(int id) {
        Optional<Attendance> attendance = attendanceRepo.findById(id);
        return attendance.orElse(null);
    }

    @Override
    public List<Attendance> getAttendanceOfEmployee(int userId) {
        Optional<Employee> employee = employeeRepo.findByUserId(userId);
        if(employee.isEmpty()){
            throw new RuntimeException("Employee not found for userId: " + userId);
        }
        return attendanceRepo.findByEmployee(employee.get());
    }

    @Override
    public Attendance updateAttendance(Attendance attendance, int id) {
        Optional<Attendance> optAttend = attendanceRepo.findById(id);
        if(optAttend.isPresent()){
            Attendance attendance1 = optAttend.get();
            attendance1.setCheckOutTime(attendance.getCheckOutTime());
            attendance1.setCheckInTime(attendance.getCheckInTime());
            attendance1.setApprovalStatus(attendance.getApprovalStatus());
            attendance1.setEmployee(attendance.getEmployee());
            return attendanceRepo.save(attendance1);
        }
        return null;
    }


    @Override
    public Boolean deleteAttendanceById(int id) {
        Optional<Attendance> attendance = attendanceRepo.findById(id);
        if (attendance.isPresent()) {
            Attendance attendance1 = attendance.get();
            attendanceRepo.delete(attendance1);
            return true;
        }
        return false;
    }
}
