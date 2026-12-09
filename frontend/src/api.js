const BASE = import.meta.env.VITE_API_URL || "/api";

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(BASE + path, { headers: { "Content-Type": "application/json" }, ...options });
  } catch {
    throw new Error("Cannot reach the server. Is the Spring Boot backend running on port 8080?");
  }
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = data?.errors ? Object.values(data.errors).join(", ") : data?.message || "Something went wrong";
    throw new Error(msg);
  }
  return data;
}

const body = (method, payload) => ({ method, body: JSON.stringify(payload) });

export const api = {
  employees: {
    list: (search = "") => request(`/employees${search ? `?search=${encodeURIComponent(search)}` : ""}`),
    create: (p) => request("/employees", body("POST", p)),
    update: (id, p) => request(`/employees/${id}`, body("PUT", p)),
    remove: (id) => request(`/employees/${id}`, { method: "DELETE" }),
    netSalary: (id) => request(`/employees/${id}/net-salary`),
  },
  departments: {
    list: () => request("/departments"),
    create: (name) => request("/departments", body("POST", { name })),
    remove: (id) => request(`/departments/${id}`, { method: "DELETE" }),
  },
  reports: {
    summary: () => request("/reports/summary"),
    departments: () => request("/reports/departments"),
  },
};

export const money = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n ?? 0);

export const TYPE_LABEL = { FULL_TIME: "Full-time", CONTRACT: "Contract", INTERN: "Intern" };
