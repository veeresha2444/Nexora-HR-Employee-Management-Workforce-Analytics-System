import { useState } from "react";
import { LayoutDashboard, Users, Building2, Hexagon } from "lucide-react";
import Dashboard from "./pages/Dashboard.jsx";
import Employees from "./pages/Employees.jsx";
import Departments from "./pages/Departments.jsx";
import { ToastProvider } from "./components/Toast.jsx";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, Page: Dashboard },
  { id: "employees", label: "Employees", icon: Users, Page: Employees },
  { id: "departments", label: "Departments", icon: Building2, Page: Departments },
];

export default function App() {
  const [page, setPage] = useState("dashboard");
  const { Page } = NAV.find((n) => n.id === page);

  return (
    <ToastProvider>
      <div className="layout">
        <aside className="sidebar">
          <div className="brand">
            <Hexagon size={26} />
            <span>Nexora HR </span>
          </div>
          <nav>
            {NAV.map(({ id, label, icon: Icon }) => (
              <button key={id} className={`nav-item ${page === id ? "active" : ""}`} onClick={() => setPage(id)}>
                <Icon size={19} />
                <span>{label}</span>
              </button>
            ))}
          </nav>
          <div className="sidebar-foot">
            <p>Full Stack Developer@Veersha</p>
            <small>Spring Boot · React · MySQL</small>
          </div>
        </aside>
        <main className="content">
          <Page goTo={setPage} />
        </main>
      </div>
    </ToastProvider>
  );
}
