package com.example.ems.service;

import com.example.ems.model.EmployeeType;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;
import java.math.RoundingMode;

/** Intern: stipend, no deductions. */
@Component
public class InternSalaryPolicy implements SalaryPolicy {
    @Override public boolean supports(EmployeeType type) { return type == EmployeeType.INTERN; }
    @Override public BigDecimal calculateNetSalary(BigDecimal gross) {
        return gross.setScale(2, RoundingMode.HALF_UP);
    }
}
