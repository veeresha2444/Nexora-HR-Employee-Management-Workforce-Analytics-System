package com.example.ems.service;

import com.example.ems.model.EmployeeType;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;
import java.math.RoundingMode;

/** Contract: flat 10% TDS, no PF. */
@Component
public class ContractSalaryPolicy implements SalaryPolicy {
    @Override public boolean supports(EmployeeType type) { return type == EmployeeType.CONTRACT; }
    @Override public BigDecimal calculateNetSalary(BigDecimal gross) {
        return gross.multiply(new BigDecimal("0.90")).setScale(2, RoundingMode.HALF_UP);
    }
}
