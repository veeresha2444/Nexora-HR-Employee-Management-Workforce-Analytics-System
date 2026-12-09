package com.example.ems;

import com.example.ems.model.EmployeeType;
import com.example.ems.service.*;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.*;

class SalaryPolicyTest {

    @Test
    void fullTimeGets75Percent() {
        BigDecimal net = new FullTimeSalaryPolicy().calculateNetSalary(new BigDecimal("100000"));
        assertEquals(0, net.compareTo(new BigDecimal("75000.00")));
    }

    @Test
    void contractGets90Percent() {
        BigDecimal net = new ContractSalaryPolicy().calculateNetSalary(new BigDecimal("100000"));
        assertEquals(0, net.compareTo(new BigDecimal("90000.00")));
    }

    @Test
    void policiesSupportOnlyTheirType() {
        assertTrue(new InternSalaryPolicy().supports(EmployeeType.INTERN));
        assertFalse(new InternSalaryPolicy().supports(EmployeeType.FULL_TIME));
    }
}
