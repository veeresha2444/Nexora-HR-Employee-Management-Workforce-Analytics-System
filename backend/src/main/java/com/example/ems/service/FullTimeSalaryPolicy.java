package com.example.ems.service;

import com.example.ems.model.EmployeeType;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;
import java.math.RoundingMode;

/** Full-time: 25% total deductions (tax + provident fund). */
@Component
public class FullTimeSalaryPolicy implements SalaryPolicy {
    @Override public boolean supports(EmployeeType type) { return type == EmployeeType.FULL_TIME; }
    @Override public BigDecimal calculateNetSalary(BigDecimal gross) {
        return gross.multiply(new BigDecimal("0.75")).setScale(2, RoundingMode.HALF_UP);
    }
}
