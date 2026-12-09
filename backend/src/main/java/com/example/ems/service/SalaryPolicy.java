package com.example.ems.service;

import com.example.ems.model.EmployeeType;
import java.math.BigDecimal;

/** OOP: INTERFACE. Different employee types calculate net salary differently. */
public interface SalaryPolicy {
    boolean supports(EmployeeType type);
    BigDecimal calculateNetSalary(BigDecimal grossSalary);
}
