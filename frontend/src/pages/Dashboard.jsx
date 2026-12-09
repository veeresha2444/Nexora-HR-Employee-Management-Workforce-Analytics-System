import { useEffect, useState } from "react";
import { Users, Building2, Wallet, TrendingUp } from "lucide-react";
import { api, money, TYPE_LABEL } from "../api.js";
import Avatar from "../components/Avatar.jsx";

const TYPE_COLOR = { FULL_TIME: "#6366f1", CONTRACT: "#f59e0b", INTERN: "#10b981" };

export default function Dashboard({ goTo }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.reports.summary(), api.reports.departments(), api.employees.list()])
      .then(([summary, departments, employees]) => setData({ summary, departments, employees }))
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <div className="state error">{error}</div>;
  if (!data) return <div className="state">Loading dashboard…</div>;

  const { summary, departments, employees } = data;
  const maxCount = Math.max(1, ...departments.map((d) => d.employeeCount));
  const total = Object.values(summary.byType).reduce((a, b) => a + b, 0) || 1;

  let acc = 0;
  const stops = Object.entries(summary.byType).map(([type, n]) => {
    const start = (acc / total) * 100;
    acc += n;
    return `${TYPE_COLOR[type]} ${start}% ${(acc / total) * 100}%`;
  });

  const recent = [...employees].sort((a, b) => (b.joiningDate || "").localeCompare(a.joiningDate || "")).slice(0, 5);

  const stats = [
    { label: "Total employees", value: summary.totalEmployees, icon: Users, tone: "indigo" },
    { label: "Departments", value: summary.totalDepartments, icon: Building2, tone: "pink" },
    { label: "Monthly payroll", value: money(summary.totalPayroll), icon: Wallet, tone: "amber" },
    { label: "Average salary", value: money(summary.averageSalary), icon: TrendingUp, tone: "green" },
  ];

  return (
    <>
      <section className="hero">
        <div>
          <h1>Welcome to Nexora HR </h1>
          <p>Here’s Employee Management & Workforce Analytics System</p>
          <p>Java, Spring Boot, Hibernate, JDBC, MySQL, React, REST API, Maven</p>
        </div>
        <button className="btn light" onClick={() => goTo("employees")}>Manage employees</button>
      </section>

      <section className="stats">
        {stats.map(({ label, value, icon: Icon, tone }) => (
          <div className="card stat" key={label}>
            <div className={`stat-icon ${tone}`}><Icon size={22} /></div>
            <div>
              <p className="muted">{label}</p>
              <h2>{value}</h2>
            </div>
          </div>
        ))}
      </section>

      <section className="grid-2">
        <div className="card">
          <h3>Headcount by department</h3>
          <div className="bars">
            {departments.map((d) => (
              <div className="bar-row" key={d.departmentName}>
                <span className="bar-label">{d.departmentName}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${(d.employeeCount / maxCount) * 100}%` }} />
                </div>
                <span className="bar-value">{d.employeeCount}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>Employment type</h3>
          <div className="donut-wrap">
            <div className="donut" style={{ background: `conic-gradient(${stops.join(",")})` }}>
              <div className="donut-hole"><b>{summary.totalEmployees}</b><small>people</small></div>
            </div>
            <ul className="legend">
              {Object.entries(summary.byType).map(([type, n]) => (
                <li key={type}>
                  <i style={{ background: TYPE_COLOR[type] }} />
                  {TYPE_LABEL[type]} <b>{n}</b>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="card">
        <h3>Recently joined</h3>
        <ul className="recent">
          {recent.map((e) => (
            <li key={e.id}>
              <Avatar name={e.name} size={40} />
              <div className="grow">
                <b>{e.name}</b>
                <p className="muted">{e.department?.name}</p>
              </div>
              <span className={`badge ${e.employeeType}`}>{TYPE_LABEL[e.employeeType]}</span>
              <span className="muted">{e.joiningDate}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
