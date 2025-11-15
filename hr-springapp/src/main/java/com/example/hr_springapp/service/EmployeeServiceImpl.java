package com.example.hr_springapp.service;
import com.example.hr_springapp.model.Employee;
import com.example.hr_springapp.model.User;
import com.example.hr_springapp.repository.EmployeeRepo;
import com.example.hr_springapp.repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class EmployeeServiceImpl implements EmployeeService {
    EmployeeRepo employeeRepo;
    PasswordEncoder passwordEncoder;
    UserRepo userRepo;
    EmailService emailService;

    @Autowired
    public EmployeeServiceImpl(EmployeeRepo employeeRepo, PasswordEncoder passwordEncoder, UserRepo userRepo,EmailService emailService) {
        this.emailService=emailService;
        this.employeeRepo = employeeRepo;
        this.passwordEncoder = passwordEncoder;
        this.userRepo = userRepo;
    }

    @Override
    public Employee addEmployee(Employee employee) {
        String tempPassword = UUID.randomUUID().toString().substring(0, 8);

        // 3. Create User account
        User user = new User();
        user.setEmail(employee.getEmail());
        user.setUsername(employee.getFirstName() + " " + employee.getLastName());
        user.setPhoneNumber(employee.getPhoneNumber());
        user.setPassword(passwordEncoder.encode(tempPassword));
        user.setUserRole("User");
        user.setAccountStatus(true);
        User savedUser=userRepo.save(user);

        employee.setUserId(savedUser.getUserId());
        Employee savedEmployee=employeeRepo.save(employee);

        // 4. Send credentials to employee
        emailService.sendEmployeeCredentials(employee.getEmail(), employee.getFirstName(), tempPassword);

        return savedEmployee;
    }

    @Override
    public Employee getEmployeeById(int id,int loggedInUserId) {
        if(id!=loggedInUserId){
            return null;
        }
        return employeeRepo.findById(id).orElse(null);
    }

    @Override
    public Employee getEmployeeByUserId(int userId) {
        return employeeRepo.findByUserId(userId).orElse(null);
    }

    @Override
    public Employee updateEmployee(Employee employee, int id) {
        Optional<Employee> optEmp=employeeRepo.findById(id);
        if(optEmp.isPresent()){
            Employee emp=optEmp.get();
            emp.setFirstName(employee.getFirstName());
            emp.setLastName(employee.getLastName());
            emp.setEmail(employee.getEmail());
            emp.setGender(employee.getGender());
            emp.setDepartment(employee.getDepartment());
            emp.setPhoneNumber(employee.getPhoneNumber());
            emp.setAddress(employee.getAddress());
            emp.setDesignation(employee.getDesignation());
            emp.setProfilePicture(employee.getProfilePicture());
            return employeeRepo.save(emp);
        }
        return null;
    }

    @Override
    public List<Employee> getAllEmployees() {
        return employeeRepo.findAll();
    }

    @Override
    public Boolean deleteEmployee(int id) {
        Optional<Employee> optEmp = employeeRepo.findById(id);
        if (optEmp.isPresent()) {
            Employee emp=optEmp.get();
            employeeRepo.delete(emp);
            return true;
        }
        return false;
    }

}
