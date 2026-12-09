# NexoraTeam – Full-Stack Employee Management

| Layer | Tech |
|---|---|
| Frontend | React 18 (Vite), lucide-react icons, custom CSS |
| Backend | Java 17, Spring Boot 3, Spring Web (REST), Bean Validation |
| ORM | Hibernate (Spring Data JPA) – entities, relationships, JPQL |
| Plain JDBC | `JdbcTemplate` for dashboard / report queries |
| Database | MySQL 8 |
| Build | Maven |

## 1. Start MySQL
Either use your own MySQL, or run the included container:
    docker compose up -d
Default credentials: user `root`, password `root`. Database `ems_db` is created automatically.
(Different password? edit `backend/src/main/resources/application.properties`
or set env vars `DB_USERNAME` / `DB_PASSWORD`.)

## 2. Start the backend  (http://localhost:8080)
    cd backend
    mvn spring-boot:run
Tables are created by Hibernate and demo data is inserted on first run.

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
