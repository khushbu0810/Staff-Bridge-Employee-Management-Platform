package com.example.hr_springapp.controller;
import com.example.hr_springapp.config.MyUserDetailService;
import com.example.hr_springapp.config.UserPrinciple;
import com.example.hr_springapp.model.Employee;
import com.example.hr_springapp.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http:localhost:4200")
@RequestMapping("/employee")
public class EmployeeController {
    EmployeeService employeeService;

    @Autowired
    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    @PostMapping
    public ResponseEntity<Employee> addEmployee(@RequestBody Employee employee) {
        Employee emp=employeeService.addEmployee(employee);
        if(emp==null){
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.status(200).body(emp);
    }

    @GetMapping
    public ResponseEntity<List<Employee>> getAllEmployees() {
        List<Employee> emp=employeeService.getAllEmployees();
        if(emp==null){
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.status(200).body(emp);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getEmployeeById(@PathVariable int id, @AuthenticationPrincipal UserPrinciple userDetails) {
        System.out.println("requested ID: "+id);
        System.out.println("LoggedIn ID: "+(userDetails!=null?userDetails.getId():null));

        if(userDetails==null){
            return ResponseEntity.status(401).body("Unauthorized");
        }

        int loggedInUserId = userDetails.getId();

        if (id != loggedInUserId) {
            return ResponseEntity.status(403).body("Access Denied: You can view only your own profile.");
        }

        Employee emp = employeeService.getEmployeeByUserId(loggedInUserId);
        System.out.println(emp);

        if(emp==null){
            return ResponseEntity.status(403).body("Access Denied: You can view only your own profile.");
        }

        return ResponseEntity.status(200).body(emp);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Employee> updateEmployee(@RequestBody Employee employee,@PathVariable int id) {
        Employee emp=employeeService.updateEmployee(employee,id);
        if(emp==null){
            return ResponseEntity.status(404).build();
        }
        return ResponseEntity.status(200).body(emp);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteEmployee(@PathVariable int id) {
        boolean deleted=employeeService.deleteEmployee(id);
        if(deleted){
            return ResponseEntity.status(200).body("Employee deleted successfully");
        }
        return ResponseEntity.status(404).body("Employee not found");
    }


}
