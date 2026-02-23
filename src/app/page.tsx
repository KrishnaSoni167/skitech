import Link from "next/link";
import {
  Building2,
  Users,
  ClipboardList,
  Package,
  BarChart3,
  Shield,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

const modules = [
  {
    icon: Building2,
    title: "Property Management",
    desc: "Profile setup, departments, vendors, and owner details in one place.",
  },
  {
    icon: Users,
    title: "Employee Management",
    desc: "Profiles, department mapping, roles, and contact information.",
  },
  {
    icon: ClipboardList,
    title: "SOP Management",
    desc: "Create, version, and control visibility of standard operating procedures.",
  },
  {
    icon: Package,
    title: "Supplies & Stock",
    desc: "Inventory tracking, low-stock alerts, department-wise usage.",
  },
  {
    icon: BarChart3,
    title: "KRA & Reporting",
    desc: "Daily, weekly, monthly, and quarterly KRAs with automated reports.",
  },
  {
    icon: Shield,
    title: "Access Control",
    desc: "Role-based permissions for Finance, Operations, Managers, and GMs.",
  },
];

const phases = [
  {
    number: "01",
    title: "Core Foundation",
    items: [
      "Property & employee setup",
      "SOP management",
      "Supplies & stock tracking",
      "User & access management",
    ],
  },
  {
    number: "02",
    title: "KRA & Reporting",
    items: [
      "Daily/weekly/monthly KRAs",
      "Revenue reporting",
      "Role-based dashboards",
      "Performance indicators",
    ],
  },
  {
    number: "03",
    title: "Intelligence & Mobile",
    items: [
      "Business intelligence",
      "Channel integrations",
      "AI assistant",
      "iOS & Android apps",
    ],
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-sm font-bold text-white">
              S
            </div>
            <span className="text-lg font-semibold tracking-tight">
              Skitec
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#modules"
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              Modules
            </a>
            <a
              href="#phases"
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              Roadmap
            </a>
            <Link
              href="/dashboard"
              className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent/90 transition-colors"
            >
              Open Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-24 pb-20">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
            Hospitality Operations Platform
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            One platform for every hotel operation.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Skitec centralizes property management, workforce, SOPs, finance,
            and reporting into a single system built for hotel operators who need
            clarity, not complexity.
          </p>
          <div className="mt-10 flex items-center gap-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent/90 transition-colors"
            >
              View Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#modules"
              className="inline-flex items-center gap-1 rounded-md border border-border px-6 py-3 text-sm font-medium text-foreground hover:bg-accent-light transition-colors"
            >
              See Modules
            </a>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section id="modules" className="border-t border-border bg-accent-light">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            Core Modules
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            Everything you need to run a property.
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((m) => (
              <div
                key={m.title}
                className="rounded-lg border border-border bg-white p-6"
              >
                <m.icon className="h-5 w-5 text-accent" strokeWidth={1.5} />
                <h3 className="mt-4 text-base font-semibold">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Phases */}
      <section id="phases" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            Delivery Roadmap
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            Built in three structured phases.
          </h2>
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {phases.map((p) => (
              <div key={p.number} className="relative">
                <span className="text-5xl font-bold text-accent/10">
                  {p.number}
                </span>
                <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
                <ul className="mt-4 space-y-2">
                  {p.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-muted"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-success"
                        strokeWidth={1.5}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h2 className="text-2xl font-bold tracking-tight">
            Ready to streamline your operations?
          </h2>
          <p className="mt-3 text-muted">
            Access the dashboard to explore property management, workforce
            tools, and reporting.
          </p>
          <Link
            href="/dashboard"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent/90 transition-colors"
          >
            Open Dashboard
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <span className="text-sm text-muted">
            Skitec &mdash; Built by Newmeric Tech LLC
          </span>
          <span className="text-sm text-muted">&copy; 2025</span>
        </div>
      </footer>
    </div>
  );
}
