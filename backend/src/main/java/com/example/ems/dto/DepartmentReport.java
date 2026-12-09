package com.example.ems.dto;

import java.math.BigDecimal;

public record DepartmentReport(String departmentName, int employeeCount, BigDecimal averageSalary) {}
