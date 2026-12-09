package com.example.ems.controller;

import com.example.ems.dao.DepartmentReportDao;
import com.example.ems.dto.DepartmentReport;
import com.example.ems.dto.Summary;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

/** Dashboard endpoints powered by plain JDBC. */
@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private final DepartmentReportDao dao;

    public ReportController(DepartmentReportDao dao) { this.dao = dao; }

    @GetMapping("/departments")
    public List<DepartmentReport> departmentReport() { return dao.getDepartmentReport(); }

    @GetMapping("/summary")
    public Summary summary() {
        long employees = dao.countEmployees();
        BigDecimal payroll = dao.getTotalPayroll();
        BigDecimal avg = employees == 0 ? BigDecimal.ZERO
                : payroll.divide(BigDecimal.valueOf(employees), 2, RoundingMode.HALF_UP);
        return new Summary(employees, dao.countDepartments(), payroll, avg, dao.countByType());
    }
}
