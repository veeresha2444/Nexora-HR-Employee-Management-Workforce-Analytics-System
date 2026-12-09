import { useEffect, useState, useCallback } from "react";
import { Plus, Trash2, Building2 } from "lucide-react";
import { api, money } from "../api.js";
import { useToast } from "../components/Toast.jsx";

export default function Departments() {
  const toast = useToast();
  const [departments, setDepartments] = useState([]);
  const [report, setReport] = useState([]);
  const [name, setName] = useState("");

  const load = useCallback(() => {
    Promise.all([api.departments.list(), api.reports.departments()])
      .then(([d, r]) => { setDepartments(d); setReport(r); })
      .catch((e) => toast(e.message, "error"));
  }, [toast]);

  useEffect(load, [load]);

  const add = async (e) => {
    e.preventDefault();
    try { await api.departments.create(name.trim()); setName(""); toast("Department created"); load(); }
    catch (err) { toast(err.message, "error"); }
  };

  const remove = async (d) => {
    if (!window.confirm(`Delete ${d.name}?`)) return;
    try { await api.departments.remove(d.id); toast("Department deleted"); load(); }
    catch (err) { toast(err.message, "error"); }
  };

  const stats = (n) => report.find((r) => r.departmentName === n);

  return (
    <>
      <header className="page-head">
        <div>
          <h1>Departments</h1>
          <p className="muted">Organise your teams</p>
        </div>
        <form className="inline-form" onSubmit={add}>
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="New department name" />
          <button className="btn primary"><Plus size={18} /> Add</button>
        </form>
      </header>

      <div className="dept-grid">
        {departments.map((d) => {
          const s = stats(d.name);
          return (
            <div className="card dept" key={d.id}>
              <div className="dept-top">
                <div className="stat-icon indigo"><Building2 size={22} /></div>
                <button className="icon-btn danger" title="Delete" onClick={() => remove(d)}><Trash2 size={17} /></button>
              </div>
              <h3>{d.name}</h3>
              <div className="dept-meta">
                <div><b>{s?.employeeCount ?? 0}</b><small>Employees</small></div>
                <div><b>{money(s?.averageSalary)}</b><small>Avg. salary</small></div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
