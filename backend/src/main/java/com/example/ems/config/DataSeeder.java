package com.example.ems.config;

import com.example.ems.model.*;
import com.example.ems.repository.DepartmentRepository;
import com.example.ems.repository.EmployeeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;

/** Inserts demo data the first time the app runs against an empty database. */
@Component
public class DataSeeder implements CommandLineRunner {

    private final DepartmentRepository departments;
    private final EmployeeRepository employees;

    public DataSeeder(DepartmentRepository departments, EmployeeRepository employees) {
        this.departments = departments;
        this.employees = employees;
    }

    @Override
    public void run(String... args) {
        if (departments.count() > 0) return;

        Department eng = dept("Engineering");
        Department hr = dept("Human Resources");
        Department fin = dept("Finance");
        Department mkt = dept("Marketing");

        emp("Aarav Sharma", "aarav@teamhub.io", 120000, EmployeeType.FULL_TIME, "2022-03-15", eng);
        emp("Priya Nair", "priya@teamhub.io", 85000, EmployeeType.FULL_TIME, "2023-01-10", hr);
        emp("Rohan Das", "rohan@teamhub.io", 60000, EmployeeType.CONTRACT, "2024-06-01", eng);
        emp("Sneha Rao", "sneha@teamhub.io", 25000, EmployeeType.INTERN, "2025-06-01", fin);
        emp("Karthik Iyer", "karthik@teamhub.io", 110000, EmployeeType.FULL_TIME, "2021-09-20", fin);
        emp("Meera Joshi", "meera@teamhub.io", 95000, EmployeeType.FULL_TIME, "2023-07-05", mkt);
        emp("Vikram Singh", "vikram@teamhub.io", 70000, EmployeeType.CONTRACT, "2025-02-11", mkt);
        emp("Ananya Gupta", "ananya@teamhub.io", 30000, EmployeeType.INTERN, "2025-08-18", eng);
    }

    private Department dept(String name) {
        Department d = new Department();
        d.setName(name);
        return departments.save(d);
    }

    private void emp(String name, String email, int salary, EmployeeType type, String date, Department d) {
        Employee e = new Employee();
        e.setName(name);
        e.setEmail(email);
        e.setSalary(BigDecimal.valueOf(salary));
        e.setEmployeeType(type);
        e.setJoiningDate(LocalDate.parse(date));
        e.setDepartment(d);
        employees.save(e);
    }
}
