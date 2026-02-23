import {
  Building2,
  Users,
  ClipboardList,
  Package,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Clock,
} from "lucide-react";
import Link from "next/link";

const stats = [
  {
    label: "Properties",
    value: "3",
    change: null,
    icon: Building2,
    href: "/dashboard/properties",
  },
  {
    label: "Employees",
    value: "47",
    change: "+3 this month",
    trend: "up",
    icon: Users,
    href: "/dashboard/employees",
  },
  {
    label: "Active SOPs",
    value: "24",
    change: "2 pending review",
    trend: null,
    icon: ClipboardList,
    href: "/dashboard/sops",
  },
  {
    label: "Stock Items",
    value: "186",
    change: "5 low stock",
    trend: "down",
    icon: Package,
    href: "/dashboard/supplies",
  },
];

const recentKRAs = [
  {
    task: "Shift changeover — Front Desk",
    status: "completed",
    time: "08:00 AM",
  },
  {
    task: "Guest check-in verification",
    status: "completed",
    time: "09:15 AM",
  },
  {
    task: "Room availability audit",
    status: "in_progress",
    time: "10:30 AM",
  },
  {
    task: "Maintenance task log — Floor 3",
    status: "pending",
    time: "11:00 AM",
  },
  {
    task: "Cash deposit recording",
    status: "pending",
    time: "02:00 PM",
  },
];

const revenue = [
  { label: "Today", value: "$12,480" },
  { label: "This Week", value: "$68,320" },
  { label: "This Month", value: "$284,150" },
  { label: "Occupancy", value: "78%" },
];

const statusIcon = {
  completed: <CheckCircle2 className="h-4 w-4 text-success" strokeWidth={1.5} />,
  in_progress: <Clock className="h-4 w-4 text-warning" strokeWidth={1.5} />,
  pending: <AlertCircle className="h-4 w-4 text-muted" strokeWidth={1.5} />,
};

export default function DashboardOverview() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-muted">
          Operational overview across all properties.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="group rounded-lg border border-border bg-white p-5 transition-colors hover:border-accent/30"
          >
            <div className="flex items-center justify-between">
              <s.icon className="h-4 w-4 text-muted" strokeWidth={1.5} />
              <ArrowRight className="h-3 w-3 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
            <p className="mt-3 text-2xl font-bold">{s.value}</p>
            <p className="text-sm font-medium text-muted">{s.label}</p>
            {s.change && (
              <p className="mt-2 flex items-center gap-1 text-xs text-muted">
                {s.trend === "up" && (
                  <TrendingUp className="h-3 w-3 text-success" />
                )}
                {s.trend === "down" && (
                  <TrendingDown className="h-3 w-3 text-danger" />
                )}
                {s.change}
              </p>
            )}
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        {/* Revenue Summary */}
        <div className="rounded-lg border border-border bg-white p-6 lg:col-span-2">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
            Revenue Summary
          </h2>
          <div className="mt-5 space-y-4">
            {revenue.map((r) => (
              <div key={r.label} className="flex items-center justify-between">
                <span className="text-sm text-muted">{r.label}</span>
                <span className="text-sm font-semibold">{r.value}</span>
              </div>
            ))}
          </div>
          <Link
            href="/dashboard/reports"
            className="mt-6 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
          >
            View full reports
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        {/* Today's KRAs */}
        <div className="rounded-lg border border-border bg-white p-6 lg:col-span-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
              Today&apos;s KRAs
            </h2>
            <span className="rounded-full bg-accent-light px-2.5 py-0.5 text-xs font-medium text-accent">
              2 of 5 done
            </span>
          </div>
          <div className="mt-5 divide-y divide-border">
            {recentKRAs.map((kra) => (
              <div
                key={kra.task}
                className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
              >
                {statusIcon[kra.status as keyof typeof statusIcon]}
                <span className="flex-1 text-sm">{kra.task}</span>
                <span className="text-xs text-muted">{kra.time}</span>
              </div>
            ))}
          </div>
          <Link
            href="/dashboard/kras"
            className="mt-6 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
          >
            Manage KRAs
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {/* Low Stock Alerts */}
      <div className="mt-6 rounded-lg border border-warning/30 bg-warning/5 p-5">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <AlertCircle className="h-4 w-4 text-warning" strokeWidth={1.5} />
          Low Stock Alerts
        </h3>
        <div className="mt-3 flex flex-wrap gap-3">
          {[
            "Bed Linens (12 remaining)",
            "Bathroom Amenity Kits (8 remaining)",
            "Paper Towels (15 remaining)",
            "Cleaning Solution (4 remaining)",
            "Mini Bar Stock (6 remaining)",
          ].map((item) => (
            <span
              key={item}
              className="rounded-md border border-warning/20 bg-white px-3 py-1.5 text-xs"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
