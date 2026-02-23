import { CheckCircle2, Clock, AlertCircle, Circle, CalendarDays } from "lucide-react";

const dailyKRAs = [
  { task: "Shift changeover — Morning to Afternoon", assignee: "Sarah Mitchell", time: "08:00 AM", status: "completed" },
  { task: "Guest check-in verification (12 guests)", assignee: "Sarah Mitchell", time: "09:15 AM", status: "completed" },
  { task: "Customer complaint — Room 304 noise", assignee: "James Rodriguez", time: "09:45 AM", status: "completed" },
  { task: "Room availability check & update", assignee: "David Kim", time: "10:30 AM", status: "in_progress" },
  { task: "Maintenance task — HVAC Floor 2", assignee: "Michael Davis", time: "11:00 AM", status: "in_progress" },
  { task: "Cash deposit recording — AM shift", assignee: "Emily Chen", time: "02:00 PM", status: "pending" },
  { task: "Google review capture (target: 5)", assignee: "Lisa Park", time: "04:00 PM", status: "pending" },
  { task: "Guest check-out processing", assignee: "Sarah Mitchell", time: "05:00 PM", status: "pending" },
];

const weeklyKRAs = [
  { task: "Property image uploads to OTAs", assignee: "Lisa Park", due: "Feb 28", status: "in_progress" },
  { task: "Supply stock review & reorder", assignee: "James Rodriguez", due: "Feb 28", status: "pending" },
];

const monthlyKRAs = [
  { task: "Monthly revenue report — February", assignee: "Emily Chen", due: "Mar 05", status: "pending" },
];

const statusConfig = {
  completed: { icon: CheckCircle2, color: "text-success", bg: "bg-success/10", label: "Done" },
  in_progress: { icon: Clock, color: "text-warning", bg: "bg-warning/10", label: "In Progress" },
  pending: { icon: Circle, color: "text-muted", bg: "bg-muted/10", label: "Pending" },
};

type KRAItem = { task: string; assignee: string; status: string; time?: string; due?: string };

function KRASection({ title, badge, items }: { title: string; badge: string; items: KRAItem[] }) {
  const completed = items.filter((i) => i.status === "completed").length;
  return (
    <div className="rounded-lg border border-border bg-white">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="text-sm font-semibold">{title}</h2>
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted">
            {completed}/{items.length} completed
          </span>
          <span className="rounded-full bg-accent-light px-2.5 py-0.5 text-xs font-medium text-accent">
            {badge}
          </span>
        </div>
      </div>
      <div className="divide-y divide-border">
        {items.map((kra, i) => {
          const cfg = statusConfig[kra.status as keyof typeof statusConfig];
          return (
            <div key={i} className="flex items-center gap-4 px-5 py-3.5">
              <cfg.icon className={`h-4 w-4 shrink-0 ${cfg.color}`} strokeWidth={1.5} />
              <div className="flex-1 min-w-0">
                <p className="text-sm">{kra.task}</p>
                <p className="text-xs text-muted">{kra.assignee}</p>
              </div>
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${cfg.bg} ${cfg.color}`}>
                {cfg.label}
              </span>
              <span className="text-xs text-muted whitespace-nowrap">
                {kra.time ?? kra.due}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function KRAsPage() {
  const allDaily = dailyKRAs.length;
  const doneDaily = dailyKRAs.filter((k) => k.status === "completed").length;
  const pct = Math.round((doneDaily / allDaily) * 100);

  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Key Responsibility Areas
          </h1>
          <p className="mt-1 text-sm text-muted">
            Track daily, weekly, monthly, and quarterly KRAs.
          </p>
        </div>
        <button className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent/90 transition-colors">
          Add KRA
        </button>
      </div>

      {/* Summary */}
      <div className="mb-6 grid gap-4 sm:grid-cols-4">
        <div className="rounded-lg border border-border bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Daily Compliance</p>
          <p className="mt-2 text-2xl font-bold">{pct}%</p>
          <div className="mt-2 h-1.5 w-full rounded-full bg-accent-light">
            <div className="h-1.5 rounded-full bg-accent" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div className="rounded-lg border border-border bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Completed</p>
          <p className="mt-2 text-2xl font-bold text-success">{doneDaily}</p>
          <p className="mt-1 text-xs text-muted">of {allDaily} daily tasks</p>
        </div>
        <div className="rounded-lg border border-border bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">In Progress</p>
          <p className="mt-2 text-2xl font-bold text-warning">
            {dailyKRAs.filter((k) => k.status === "in_progress").length}
          </p>
          <p className="mt-1 text-xs text-muted">active right now</p>
        </div>
        <div className="rounded-lg border border-border bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Pending</p>
          <p className="mt-2 text-2xl font-bold">
            {dailyKRAs.filter((k) => k.status === "pending").length}
          </p>
          <p className="mt-1 text-xs text-muted">awaiting action</p>
        </div>
      </div>

      {/* KRA Lists */}
      <div className="space-y-6">
        <KRASection title="Daily KRAs" badge="Today" items={dailyKRAs} />
        <KRASection title="Weekly KRAs" badge="This Week" items={weeklyKRAs} />
        <KRASection title="Monthly KRAs" badge="February" items={monthlyKRAs} />
      </div>
    </>
  );
}
