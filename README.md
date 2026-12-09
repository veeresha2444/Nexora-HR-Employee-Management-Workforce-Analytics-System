Nexora HR – Employee Management & Workforce Analytics System

## 3. Start the frontend  (http://localhost:5173)
    cd frontend
    npm install
    npm run dev

## Features
- Dashboard: stat cards, headcount-per-department chart, employment-type donut, recent hires
- Employees: search, add, edit, delete, net-salary breakdown
- Departments: add / delete (blocked while a department still has employees)
- Validation errors and server errors shown as toasts

## OOP concepts in the backend
- Abstraction + inheritance: abstract `Person` -> `Employee`
- Encapsulation: private fields with getters/setters
- Interface + polymorphism (Strategy): `SalaryPolicy` with Full-time / Contract / Intern implementations

## REST API
| Method | URL |
|---|---|
| GET / POST | /api/employees  (GET supports ?search=) |
| GET / PUT / DELETE | /api/employees/{id} |
| GET | /api/employees/{id}/net-salary |
| GET / POST | /api/departments |
| DELETE | /api/departments/{id} |
| GET | /api/reports/summary , /api/reports/departments |
