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
import Image from "next/image";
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
  { task: "Shift changeover — Front Desk", status: "completed", time: "08:00 AM" },
  { task: "Guest check-in verification", status: "completed", time: "09:15 AM" },
  { task: "Room availability audit", status: "in_progress", time: "10:30 AM" },
  { task: "Maintenance task log — Floor 3", status: "pending", time: "11:00 AM" },
  { task: "Cash deposit recording", status: "pending", time: "02:00 PM" },
];

const revenue = [
  { label: "Today", value: "$12,480" },
  { label: "This Week", value: "$68,320" },
  { label: "This Month", value: "$284,150" },
  { label: "Occupancy", value: "78%" },
];

const properties = [
  {
    name: "Grand Horizon property",
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=200&fit=crop&q=80",
    occupancy: 82,
    rooms: 142,
    revenue: "$8,420",
  },
  {
    name: "Skyline Suites",
    img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&h=200&fit=crop&q=80",
    occupancy: 74,
    rooms: 68,
    revenue: "$2,860",
  },
  {
    name: "The Amiras Residence",
    img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=200&fit=crop&q=80",
    occupancy: 91,
    rooms: 95,
    revenue: "$4,200",
  },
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
            className="card group p-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-light">
                <s.icon className="h-4 w-4 text-accent" strokeWidth={1.5} />
              </div>
              <ArrowRight className="h-3 w-3 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
            <p className="mt-3 text-2xl font-bold">{s.value}</p>
            <p className="text-sm font-medium text-muted">{s.label}</p>
            {s.change && (
              <p className="mt-2 flex items-center gap-1 text-xs text-muted">
                {s.trend === "up" && <TrendingUp className="h-3 w-3 text-success" />}
                {s.trend === "down" && <TrendingDown className="h-3 w-3 text-danger" />}
                {s.change}
              </p>
            )}
          </Link>
        ))}
      </div>

      {/* Properties Quick View */}
      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Properties</h2>
          <Link href="/dashboard/properties" className="text-xs font-medium text-accent hover:underline">
            View all
          </Link>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {properties.map((p) => (
            <div key={p.name} className="card overflow-hidden">
              <div className="relative h-32">
                <Image
                  src={p.img}
                  alt={p.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <p className="text-sm font-semibold text-white">{p.name}</p>
                </div>
                <div className="absolute top-3 right-3 rounded-md bg-white/90 px-2 py-1 text-xs font-semibold backdrop-blur-sm">
                  {p.occupancy}% occ.
                </div>
              </div>
              <div className="flex items-center justify-between p-4">
                <div>
                  <p className="text-xs text-muted">Rooms</p>
                  <p className="text-sm font-semibold">{p.rooms}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted">Today&apos;s Revenue</p>
                  <p className="text-sm font-semibold text-accent">{p.revenue}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        {/* Revenue Summary */}
        <div className="card p-6 lg:col-span-2">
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
          <div className="mt-5 border-t border-border pt-4">
            <Link
              href="/dashboard/reports"
              className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
            >
              View full reports
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        {/* Today's KRAs */}
        <div className="card p-6 lg:col-span-3">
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
          <div className="mt-5 border-t border-border pt-4">
            <Link
              href="/dashboard/kras"
              className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
            >
              Manage KRAs
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* Low Stock Alerts */}
      <div className="card mt-6 border-warning/20 bg-warning/[0.02] p-5">
        <h3 className="flex items-center gap-2 text-sm font-semibold">
          <AlertCircle className="h-4 w-4 text-warning" strokeWidth={1.5} />
          Low Stock Alerts
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            "Bed Linens (12 remaining)",
            "Bathroom Amenity Kits (8 remaining)",
            "Paper Towels (15 remaining)",
            "Cleaning Solution (4 remaining)",
            "Mini Bar Stock (6 remaining)",
          ].map((item) => (
            <span
              key={item}
              className="rounded-md border border-warning/20 bg-white px-3 py-1.5 text-xs shadow-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
