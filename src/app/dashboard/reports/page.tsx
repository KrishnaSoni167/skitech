import { Download, CalendarDays, TrendingUp, DollarSign, Users, BarChart3 } from "lucide-react";

const dailyRevenue = [
  { shift: "Morning (6AM–2PM)", revenue: "$4,280", rooms: 18, emp: "Sarah Mitchell" },
  { shift: "Afternoon (2PM–10PM)", revenue: "$5,640", rooms: 24, emp: "David Kim" },
  { shift: "Night (10PM–6AM)", revenue: "$2,560", rooms: 8, emp: "Tom Wilson" },
];

const weeklyRevenue = [
  { week: "Feb 10 – Feb 16", revenue: "$62,400", occupancy: "76%", change: "+4.2%" },
  { week: "Feb 17 – Feb 23", revenue: "$68,320", occupancy: "82%", change: "+9.5%" },
];

const monthlyData = [
  { month: "November 2024", revenue: "$248,600", kra: "88%", occupancy: "72%" },
  { month: "December 2024", revenue: "$312,400", kra: "91%", occupancy: "85%" },
  { month: "January 2025", revenue: "$274,200", kra: "86%", occupancy: "78%" },
  { month: "February 2025", revenue: "$284,150", kra: "89%", occupancy: "80%" },
];

const employeeRevenue = [
  { name: "Sarah Mitchell", revenue: "$28,420", shifts: 22, avg: "$1,292" },
  { name: "David Kim", revenue: "$24,880", shifts: 20, avg: "$1,244" },
  { name: "Tom Wilson", revenue: "$18,340", shifts: 18, avg: "$1,019" },
  { name: "Rachel Green", revenue: "$15,620", shifts: 16, avg: "$976" },
];

export default function ReportsPage() {
  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Reports</h1>
          <p className="mt-1 text-sm text-muted">
            Revenue, KRA compliance, and performance summaries.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-md border border-border bg-white px-4 py-2 text-sm font-medium text-foreground hover:bg-accent-light transition-colors">
            <CalendarDays className="h-4 w-4" strokeWidth={1.5} />
            Date Range
          </button>
          <button className="flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent/90 transition-colors">
            <Download className="h-4 w-4" strokeWidth={1.5} />
            Export
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <div className="rounded-lg border border-border bg-white p-5">
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-muted" strokeWidth={1.5} />
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Today</p>
          </div>
          <p className="mt-2 text-2xl font-bold">$12,480</p>
          <p className="mt-1 flex items-center gap-1 text-xs text-success">
            <TrendingUp className="h-3 w-3" /> +12.3% vs yesterday
          </p>
        </div>
        <div className="rounded-lg border border-border bg-white p-5">
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-muted" strokeWidth={1.5} />
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">This Week</p>
          </div>
          <p className="mt-2 text-2xl font-bold">$68,320</p>
          <p className="mt-1 flex items-center gap-1 text-xs text-success">
            <TrendingUp className="h-3 w-3" /> +9.5% vs last week
          </p>
        </div>
        <div className="rounded-lg border border-border bg-white p-5">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-muted" strokeWidth={1.5} />
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">KRA Compliance</p>
          </div>
          <p className="mt-2 text-2xl font-bold">89%</p>
          <p className="mt-1 text-xs text-muted">Monthly average</p>
        </div>
        <div className="rounded-lg border border-border bg-white p-5">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted" strokeWidth={1.5} />
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Occupancy</p>
          </div>
          <p className="mt-2 text-2xl font-bold">82%</p>
          <p className="mt-1 text-xs text-muted">Current week avg</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Daily Shift Revenue */}
        <div className="rounded-lg border border-border bg-white">
          <div className="border-b border-border px-5 py-4">
            <h2 className="text-sm font-semibold">Daily Shift Revenue</h2>
            <p className="text-xs text-muted">Today&apos;s breakdown by shift</p>
          </div>
          <div className="divide-y divide-border">
            {dailyRevenue.map((r) => (
              <div key={r.shift} className="flex items-center justify-between px-5 py-3.5">
                <div>
                  <p className="text-sm font-medium">{r.shift}</p>
                  <p className="text-xs text-muted">{r.emp} &middot; {r.rooms} rooms</p>
                </div>
                <p className="text-sm font-semibold">{r.revenue}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Employee Revenue */}
        <div className="rounded-lg border border-border bg-white">
          <div className="border-b border-border px-5 py-4">
            <h2 className="text-sm font-semibold">Employee Revenue Contribution</h2>
            <p className="text-xs text-muted">This month</p>
          </div>
          <div className="divide-y divide-border">
            {employeeRevenue.map((e) => (
              <div key={e.name} className="flex items-center justify-between px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-light text-xs font-semibold text-accent">
                    {e.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{e.name}</p>
                    <p className="text-xs text-muted">{e.shifts} shifts &middot; {e.avg}/shift</p>
                  </div>
                </div>
                <p className="text-sm font-semibold">{e.revenue}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Revenue */}
        <div className="rounded-lg border border-border bg-white">
          <div className="border-b border-border px-5 py-4">
            <h2 className="text-sm font-semibold">Weekly Revenue</h2>
          </div>
          <div className="divide-y divide-border">
            {weeklyRevenue.map((w) => (
              <div key={w.week} className="flex items-center justify-between px-5 py-3.5">
                <div>
                  <p className="text-sm font-medium">{w.week}</p>
                  <p className="text-xs text-muted">Occupancy: {w.occupancy}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{w.revenue}</p>
                  <p className="text-xs text-success">{w.change}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Overview */}
        <div className="rounded-lg border border-border bg-white">
          <div className="border-b border-border px-5 py-4">
            <h2 className="text-sm font-semibold">Monthly Overview</h2>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-accent-light/50">
                <th className="px-5 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-muted">Month</th>
                <th className="px-5 py-2.5 text-right text-xs font-semibold uppercase tracking-wide text-muted">Revenue</th>
                <th className="px-5 py-2.5 text-right text-xs font-semibold uppercase tracking-wide text-muted">KRA</th>
                <th className="px-5 py-2.5 text-right text-xs font-semibold uppercase tracking-wide text-muted">Occ.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {monthlyData.map((m) => (
                <tr key={m.month}>
                  <td className="px-5 py-3 text-sm">{m.month}</td>
                  <td className="px-5 py-3 text-right text-sm font-semibold">{m.revenue}</td>
                  <td className="px-5 py-3 text-right text-sm">{m.kra}</td>
                  <td className="px-5 py-3 text-right text-sm">{m.occupancy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
