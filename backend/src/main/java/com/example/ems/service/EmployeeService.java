package com.example.ems.service;

import com.example.ems.dto.EmployeeRequest;
import com.example.ems.dto.SalaryResponse;
import com.example.ems.exception.DuplicateResourceException;
import com.example.ems.exception.ResourceNotFoundException;
import com.example.ems.model.Department;
import com.example.ems.model.Employee;
import com.example.ems.repository.DepartmentRepository;
import com.example.ems.repository.EmployeeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@Transactional
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final List<SalaryPolicy> salaryPolicies; // POLYMORPHISM: Spring injects all implementations

    public EmployeeService(EmployeeRepository employeeRepository,
                           DepartmentRepository departmentRepository,
                           List<SalaryPolicy> salaryPolicies) {
        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
        this.salaryPolicies = salaryPolicies;
    }

    @Transactional(readOnly = true)
    public List<Employee> findAll() { return employeeRepository.findAll(); }

    @Transactional(readOnly = true)
    public Employee findById(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id " + id));
    }

    @Transactional(readOnly = true)
    public List<Employee> search(String keyword) { return employeeRepository.searchByName(keyword); }

    public Employee create(EmployeeRequest req) {
        if (employeeRepository.existsByEmail(req.email())) {
            throw new DuplicateResourceException("Email already exists: " + req.email());
        }
        Employee e = new Employee();
        apply(e, req);
        return employeeRepository.save(e);
    }

    public Employee update(Long id, EmployeeRequest req) {
        Employee e = findById(id);
        apply(e, req);
        return employeeRepository.save(e);
    }

    public void delete(Long id) {
        employeeRepository.delete(findById(id));
    }

    @Transactional(readOnly = true)
    public SalaryResponse calculateSalary(Long id) {
        Employee e = findById(id);
        SalaryPolicy policy = salaryPolicies.stream()
                .filter(p -> p.supports(e.getEmployeeType()))
                .findFirst()
                .orElseThrow(() -> new IllegalStateException("No salary policy for " + e.getEmployeeType()));
        return new SalaryResponse(e.getName(), e.getEmployeeType().name(),
                e.getSalary(), policy.calculateNetSalary(e.getSalary()));
    }

    private void apply(Employee e, EmployeeRequest req) {
        Department dept = departmentRepository.findById(req.departmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id " + req.departmentId()));
        e.setName(req.name());
        e.setEmail(req.email());
        e.setSalary(req.salary());
        e.setEmployeeType(req.employeeType());
        e.setJoiningDate(req.joiningDate() != null ? req.joiningDate() : LocalDate.now());
        e.setDepartment(dept);
    }
}
