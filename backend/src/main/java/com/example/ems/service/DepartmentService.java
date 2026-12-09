package com.example.ems.service;

import com.example.ems.exception.DuplicateResourceException;
import com.example.ems.exception.ResourceNotFoundException;
import com.example.ems.model.Department;
import com.example.ems.repository.DepartmentRepository;
import com.example.ems.repository.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DepartmentService {

    private final DepartmentRepository repo;
    private final EmployeeRepository employeeRepo;

    public DepartmentService(DepartmentRepository repo, EmployeeRepository employeeRepo) {
        this.repo = repo;
        this.employeeRepo = employeeRepo;
    }

    public List<Department> findAll() { return repo.findAll(); }

    public Department findById(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Department not found with id " + id));
    }

    public Department create(Department d) {
        if (d.getName() == null || d.getName().isBlank()) {
            throw new IllegalArgumentException("Department name is required");
        }
        if (repo.existsByName(d.getName())) {
            throw new DuplicateResourceException("Department already exists: " + d.getName());
        }
        return repo.save(d);
    }

    public void delete(Long id) {
        Department d = findById(id);
        if (!employeeRepo.findByDepartmentId(id).isEmpty()) {
            throw new DuplicateResourceException("Cannot delete '" + d.getName() + "' because it still has employees");
        }
        repo.delete(d);
    }
}
