package com.example.ems.dto;

import com.example.ems.model.EmployeeType;
import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.time.LocalDate;

public record EmployeeRequest(
        @NotBlank(message = "Name is required") String name,
        @NotBlank @Email(message = "Valid email is required") String email,
        @NotNull @Positive(message = "Salary must be positive") BigDecimal salary,
        @NotNull(message = "Employee type is required") EmployeeType employeeType,
        LocalDate joiningDate,
        @NotNull(message = "Department id is required") Long departmentId
) {}
