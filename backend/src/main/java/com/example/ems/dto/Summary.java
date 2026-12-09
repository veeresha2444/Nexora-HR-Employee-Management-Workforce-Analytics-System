package com.example.ems.dto;

import java.math.BigDecimal;
import java.util.Map;

public record Summary(long totalEmployees, long totalDepartments, BigDecimal totalPayroll,
                      BigDecimal averageSalary, Map<String, Long> byType) {}
