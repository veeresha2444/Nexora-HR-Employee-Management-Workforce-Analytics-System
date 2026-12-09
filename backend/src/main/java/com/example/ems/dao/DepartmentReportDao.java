package com.example.ems.dao;

import com.example.ems.dto.DepartmentReport;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/** Plain JDBC (JdbcTemplate + raw SQL) used for dashboard / reporting queries. */
@Repository
public class DepartmentReportDao {

    private final JdbcTemplate jdbc;

    public DepartmentReportDao(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    public List<DepartmentReport> getDepartmentReport() {
        String sql = """
                SELECT d.name AS department_name,
                       COUNT(e.id) AS employee_count,
                       COALESCE(AVG(e.salary), 0) AS avg_salary
                FROM department d
                LEFT JOIN employee e ON e.department_id = d.id
                GROUP BY d.id, d.name
                ORDER BY d.name
                """;
        return jdbc.query(sql, (rs, i) -> new DepartmentReport(
                rs.getString("department_name"),
                rs.getInt("employee_count"),
                rs.getBigDecimal("avg_salary").setScale(2, RoundingMode.HALF_UP)));
    }

    public BigDecimal getTotalPayroll() {
        return jdbc.queryForObject("SELECT COALESCE(SUM(salary), 0) FROM employee", BigDecimal.class);
    }

    public long countEmployees() {
        Long n = jdbc.queryForObject("SELECT COUNT(*) FROM employee", Long.class);
        return n == null ? 0 : n;
    }

    public long countDepartments() {
        Long n = jdbc.queryForObject("SELECT COUNT(*) FROM department", Long.class);
        return n == null ? 0 : n;
    }

    public Map<String, Long> countByType() {
        Map<String, Long> result = new LinkedHashMap<>();
        jdbc.query("SELECT employee_type, COUNT(*) AS c FROM employee GROUP BY employee_type",
                rs -> { result.put(rs.getString("employee_type"), rs.getLong("c")); });
        return result;
    }
}
