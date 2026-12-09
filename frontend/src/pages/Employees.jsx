import { useEffect, useState, useCallback } from "react";
import { Plus, Search, Pencil, Trash2, Wallet } from "lucide-react";
import { api, money, TYPE_LABEL } from "../api.js";
import Avatar from "../components/Avatar.jsx";
import Modal from "../components/Modal.jsx";
import { useToast } from "../components/Toast.jsx";

const EMPTY = { name: "", email: "", salary: "", employeeType: "FULL_TIME", joiningDate: "", departmentId: "" };

export default function Employees() {
  const toast = useToast();
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(null);        // null = closed, object = open
  const [editingId, setEditingId] = useState(null);
  const [salary, setSalary] = useState(null);

  const load = useCallback(() => {
    api.employees.list(search)
      .then(setEmployees)
      .catch((e) => toast(e.message, "error"))
      .finally(() => setLoading(false));
  }, [search, toast]);

  useEffect(() => { api.departments.list().then(setDepartments).catch(() => {}); }, []);
  useEffect(() => {
    const t = setTimeout(load, 250); // debounce search
    return () => clearTimeout(t);
  }, [load]);

  const openAdd = () => { setEditingId(null); setForm({ ...EMPTY, departmentId: departments[0]?.id ?? "" }); };
  const openEdit = (e) => {
    setEditingId(e.id);
    setForm({
      name: e.name, email: e.email, salary: e.salary, employeeType: e.employeeType,
      joiningDate: e.joiningDate || "", departmentId: e.department?.id ?? "",
    });
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const payload = {
      ...form,
      salary: Number(form.salary),
      departmentId: Number(form.departmentId),
      joiningDate: form.joiningDate || null,
    };
    try {
      editingId ? await api.employees.update(editingId, payload) : await api.employees.create(payload);
      toast(editingId ? "Employee updated" : "Employee added");
      setForm(null);
      load();
    } catch (e) { toast(e.message, "error"); }
  };

  const remove = async (e) => {
    if (!window.confirm(`Delete ${e.name}?`)) return;
    try { await api.employees.remove(e.id); toast("Employee deleted"); load(); }
    catch (err) { toast(err.message, "error"); }
  };

  const showSalary = async (e) => {
    try { setSalary(await api.employees.netSalary(e.id)); } catch (err) { toast(err.message, "error"); }
  };

  const set = (k) => (ev) => setForm({ ...form, [k]: ev.target.value });

  return (
    <>
      <header className="page-head">
        <div>
          <h1>Employees</h1>
          <p className="muted">{employees.length} people in your organisation</p>
        </div>
        <button className="btn primary" onClick={openAdd}><Plus size={18} /> Add employee</button>
      </header>

      <div className="card table-card">
        <div className="search">
          <Search size={18} />
          <input placeholder="Search by name…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        {loading ? <div className="state">Loading…</div> : employees.length === 0 ? (
          <div className="state">No employees found.</div>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr><th>Employee</th><th>Department</th><th>Type</th><th>Salary</th><th>Joined</th><th /></tr>
              </thead>
              <tbody>
                {employees.map((e) => (
                  <tr key={e.id}>
                    <td>
                      <div className="person">
                        <Avatar name={e.name} />
                        <div><b>{e.name}</b><p className="muted">{e.email}</p></div>
                      </div>
                    </td>
                    <td>{e.department?.name}</td>
                    <td><span className={`badge ${e.employeeType}`}>{TYPE_LABEL[e.employeeType]}</span></td>
                    <td>{money(e.salary)}</td>
                    <td className="muted">{e.joiningDate}</td>
                    <td className="actions">
                      <button className="icon-btn" title="Net salary" onClick={() => showSalary(e)}><Wallet size={17} /></button>
                      <button className="icon-btn" title="Edit" onClick={() => openEdit(e)}><Pencil size={17} /></button>
                      <button className="icon-btn danger" title="Delete" onClick={() => remove(e)}><Trash2 size={17} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {form && (
        <Modal title={editingId ? "Edit employee" : "Add employee"} onClose={() => setForm(null)}>
          <form className="form" onSubmit={submit}>
            <label>Full name<input required value={form.name} onChange={set("name")} placeholder="Jane Doe" /></label>
            <label>Email<input required type="email" value={form.email} onChange={set("email")} placeholder="jane@company.com" /></label>
            <div className="row">
              <label>Salary (₹)<input required type="number" min="1" value={form.salary} onChange={set("salary")} /></label>
              <label>Joining date<input type="date" value={form.joiningDate} onChange={set("joiningDate")} /></label>
            </div>
            <div className="row">
              <label>Type
                <select value={form.employeeType} onChange={set("employeeType")}>
                  {Object.entries(TYPE_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </label>
              <label>Department
                <select required value={form.departmentId} onChange={set("departmentId")}>
                  <option value="" disabled>Select…</option>
                  {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
              </label>
            </div>
            <div className="form-actions">
              <button type="button" className="btn ghost" onClick={() => setForm(null)}>Cancel</button>
              <button className="btn primary">{editingId ? "Save changes" : "Add employee"}</button>
            </div>
          </form>
        </Modal>
      )}

      {salary && (
        <Modal title="Salary breakdown" onClose={() => setSalary(null)}>
          <div className="salary">
            <p className="muted">{salary.employee} · {TYPE_LABEL[salary.type]}</p>
            <div className="salary-row"><span>Gross salary</span><b>{money(salary.grossSalary)}</b></div>
            <div className="salary-row"><span>Deductions</span><b>− {money(salary.grossSalary - salary.netSalary)}</b></div>
            <div className="salary-row total"><span>Net salary</span><b>{money(salary.netSalary)}</b></div>
          </div>
        </Modal>
      )}
    </>
  );
}
