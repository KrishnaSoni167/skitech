import { Search, Filter, MoreHorizontal, Mail, Phone } from "lucide-react";

const employees = [
  { name: "Sarah Mitchell", email: "sarah.m@grandhorizon.com", phone: "(305) 555-0142", department: "Front Desk", role: "Shift Manager", property: "Grand Horizon Hotel", status: "active" },
  { name: "James Rodriguez", email: "james.r@grandhorizon.com", phone: "(305) 555-0198", department: "Operations", role: "Operations Lead", property: "Grand Horizon Hotel", status: "active" },
  { name: "Emily Chen", email: "emily.c@skylinesuites.com", phone: "(512) 555-0273", department: "Finance", role: "Accountant", property: "Skyline Suites", status: "active" },
  { name: "Michael Davis", email: "michael.d@amiras.com", phone: "(720) 555-0361", department: "Maintenance", role: "Maintenance Supervisor", property: "The Amiras Residence", status: "active" },
  { name: "Lisa Park", email: "lisa.p@grandhorizon.com", phone: "(305) 555-0415", department: "Marketing", role: "Marketing Coordinator", property: "Grand Horizon Hotel", status: "active" },
  { name: "David Kim", email: "david.k@skylinesuites.com", phone: "(512) 555-0527", department: "Front Desk", role: "Night Auditor", property: "Skyline Suites", status: "on_leave" },
  { name: "Rachel Green", email: "rachel.g@amiras.com", phone: "(720) 555-0643", department: "Sales", role: "Sales Executive", property: "The Amiras Residence", status: "active" },
  { name: "Tom Wilson", email: "tom.w@grandhorizon.com", phone: "(305) 555-0756", department: "Laundry", role: "Laundry Supervisor", property: "Grand Horizon Hotel", status: "active" },
];

export default function EmployeesPage() {
  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Employees</h1>
          <p className="mt-1 text-sm text-muted">
            {employees.length} employees across all properties.
          </p>
        </div>
        <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent/90 transition-colors">
          Add Employee
        </button>
      </div>

      {/* Filters */}
      <div className="mb-5 flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.5} />
          <input
            type="text"
            placeholder="Search employees..."
            className="w-full rounded-md border border-border bg-white py-2 pl-9 pr-4 text-sm placeholder:text-muted/60 focus:border-accent focus:outline-none"
          />
        </div>
        <button className="flex items-center gap-2 rounded-md border border-border bg-white px-3 py-2 text-sm text-muted hover:text-foreground transition-colors">
          <Filter className="h-4 w-4" strokeWidth={1.5} />
          Filter
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-lg border border-border bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-accent-light/50">
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Employee
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Department
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Role
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Property
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Status
              </th>
              <th className="px-5 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {employees.map((emp) => (
              <tr key={emp.email} className="hover:bg-accent-light/30 transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-light text-xs font-semibold text-accent">
                      {emp.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{emp.name}</p>
                      <div className="flex items-center gap-3 text-xs text-muted">
                        <span className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {emp.email}
                        </span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className="rounded bg-accent-light px-2 py-0.5 text-xs font-medium text-accent">
                    {emp.department}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-sm">{emp.role}</td>
                <td className="px-5 py-3.5 text-sm text-muted">{emp.property}</td>
                <td className="px-5 py-3.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                      emp.status === "active"
                        ? "bg-success/10 text-success"
                        : "bg-warning/10 text-warning"
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${emp.status === "active" ? "bg-success" : "bg-warning"}`} />
                    {emp.status === "active" ? "Active" : "On Leave"}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <button className="text-muted hover:text-foreground">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
