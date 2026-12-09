package com.example.ems.dto;

import java.math.BigDecimal;

public record SalaryResponse(String employee, String type, BigDecimal grossSalary, BigDecimal netSalary) {}
