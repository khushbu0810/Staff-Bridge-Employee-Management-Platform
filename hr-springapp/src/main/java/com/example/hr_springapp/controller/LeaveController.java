package com.example.hr_springapp.controller;
import com.example.hr_springapp.model.Attendance;
import com.example.hr_springapp.model.LeaveRequest;
import com.example.hr_springapp.service.LeaveService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http:localhost:4200")
@RequestMapping("/leave")
public class LeaveController {
    LeaveService leaveService;

    @Autowired
    public LeaveController(LeaveService leaveService) {
        this.leaveService = leaveService;
    }

    @PostMapping
    public ResponseEntity<LeaveRequest> addLeave(@RequestBody LeaveRequest leave) {
        LeaveRequest l = leaveService.addLeave(leave);
        if(l==null){
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.status(200).body(l);
    }

    @GetMapping
    public ResponseEntity<List<LeaveRequest>> getAllLeaves() {
        List<LeaveRequest> l = leaveService.getAllLeaves();
        if(l==null){
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.status(200).body(l);
    }

    @GetMapping("/{id}")
    public ResponseEntity<LeaveRequest> getLeaveById(@PathVariable int id) {
        LeaveRequest l = leaveService.getLeaveById(id);
        if(l==null){
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.status(200).body(l);
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<LeaveRequest>> getLeaveByEmployee(@PathVariable int employeeId) {
        List<LeaveRequest> leaves = leaveService.getLeaveOfEmployee(employeeId);
        if (leaves == null || leaves.isEmpty()) {
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.status(200).body(leaves);
    }

    @PutMapping("/{id}")
    public ResponseEntity<LeaveRequest> updateLeave(@RequestBody LeaveRequest leave, @PathVariable int id) {
        LeaveRequest l = leaveService.updateLeave(leave,id);
        if(l==null){
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.status(200).body(l);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteLeave(@PathVariable int id) {
        boolean l = leaveService.deleteLeave(id);
        if(l){
            return ResponseEntity.status(200).body("Delete Leave Successfully");
        }
        return ResponseEntity.status(404).body("Delete Leave Failed");
    }

    @PutMapping("/status/{id}")
    public ResponseEntity<LeaveRequest> updateLeaveStatus(@PathVariable int id, @RequestBody String status) {
        LeaveRequest updatedLeave = leaveService.updateLeaveStatus(id,status);
        if (updatedLeave == null) {
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.status(200).body(updatedLeave);
    }
}
