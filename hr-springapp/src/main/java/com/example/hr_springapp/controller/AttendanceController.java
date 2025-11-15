package com.example.hr_springapp.controller;

import com.example.hr_springapp.model.Attendance;
import com.example.hr_springapp.service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/attendance")
public class AttendanceController {
    AttendanceService attendanceService;

    @Autowired
    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    @PostMapping
    public ResponseEntity<Attendance> addAttendance(@RequestBody Attendance attendance) {
        Attendance attendance1 = attendanceService.addAttendance(attendance);
        if(attendance1==null){
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.status(200).body(attendance1);
    }

    @GetMapping
    public ResponseEntity<List<Attendance>> getAllAttendance() {
        List<Attendance> attendances=attendanceService.getAllAttendances();
        if(attendances==null){
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.status(200).body(attendances);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Attendance> getAttendanceById(@PathVariable int id) {
        Attendance attendance=attendanceService.getAttendanceById(id);
        if(attendance==null){
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.status(200).body(attendance);
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<Attendance>> getAttendanceByEmployee(@PathVariable int employeeId) {
        List<Attendance> attendances = attendanceService.getAttendanceOfEmployee(employeeId);
        if (attendances == null || attendances.isEmpty()) {
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.status(200).body(attendances);
    }


    @PutMapping("/{id}")
    public ResponseEntity<Attendance> updateAttendance( @RequestBody Attendance attendance,@PathVariable int id) {
        Attendance attendance1=attendanceService.updateAttendance(attendance,id);
        if(attendance1==null){
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.status(200).body(attendance1);
    }



    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteAttendance(@PathVariable int id) {
        boolean result=attendanceService.deleteAttendanceById(id);
        if(result){
            return ResponseEntity.status(200).body("Attendance has been deleted");
        }
        return ResponseEntity.status(404).body("Attendance not deleted");
    }
}
