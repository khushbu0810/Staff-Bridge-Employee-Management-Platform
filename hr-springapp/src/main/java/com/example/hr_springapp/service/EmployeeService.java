package com.example.hr_springapp.service;
import com.example.hr_springapp.model.Employee;
import java.util.List;

public interface EmployeeService {
    Employee addEmployee(Employee employee);
    Employee getEmployeeById(int id,int loggedInUserId);

    Employee getEmployeeByUserId(int userId);

    Employee updateEmployee(Employee employee, int id);
    List<Employee> getAllEmployees();
    Boolean deleteEmployee(int id);
}
