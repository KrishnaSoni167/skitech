import Link from "next/link";
import Image from "next/image";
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
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop&q=80",
  },
  {
    icon: Users,
    title: "Employee Management",
    desc: "Profiles, department mapping, roles, and contact information.",
    img: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=400&fit=crop&q=80",
  },
  {
    icon: ClipboardList,
    title: "SOP Management",
    desc: "Create, version, and control visibility of standard operating procedures.",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop&q=80",
  },
  {
    icon: Package,
    title: "Supplies & Stock",
    desc: "Inventory tracking, low-stock alerts, department-wise usage.",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop&q=80",
  },
  {
    icon: BarChart3,
    title: "KRA & Reporting",
    desc: "Daily, weekly, monthly, and quarterly KRAs with automated reports.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&q=80",
  },
  {
    icon: Shield,
    title: "Access Control",
    desc: "Role-based permissions for Finance, Operations, Managers, and GMs.",
    img: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=600&h=400&fit=crop&q=80",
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
      <nav className="sticky top-0 z-50 border-b border-border bg-white/80 backdrop-blur-sm">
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
              className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-accent/90 transition-colors"
            >
              Open Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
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
                className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-accent/90 transition-colors"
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
          <div className="relative">
            <div className="overflow-hidden rounded-xl shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
              <Image
                src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&h=600&fit=crop&q=80"
                alt="Modern hotel lobby"
                width={800}
                height={600}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-5 -left-5 rounded-lg border border-border bg-white p-4 shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
              <p className="text-xs font-medium text-muted">Avg. Occupancy</p>
              <p className="text-2xl font-bold text-accent">82%</p>
              <p className="text-xs text-success">+4.2% this week</p>
            </div>
            {/* Floating KRA card */}
            <div className="absolute -top-3 -right-3 rounded-lg border border-border bg-white px-4 py-3 shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
              <p className="text-xs font-medium text-muted">KRA Compliance</p>
              <p className="text-xl font-bold text-success">89%</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-y border-border bg-accent-light/50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          {[
            { val: "3", label: "Properties Managed" },
            { val: "47", label: "Active Employees" },
            { val: "24", label: "SOPs Published" },
            { val: "99.9%", label: "Uptime" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-xl font-bold text-accent">{s.val}</p>
              <p className="text-xs text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Modules */}
      <section id="modules" className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            Core Modules
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            Everything you need to run a property.
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((m) => (
              <div
                key={m.title}
                className="card group overflow-hidden"
              >
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={m.img}
                    alt={m.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex h-8 w-8 items-center justify-center rounded-md bg-white/90 backdrop-blur-sm">
                    <m.icon className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-semibold">{m.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {m.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-width image break */}
      <section className="relative h-64 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&h=500&fit=crop&q=80"
          alt="Hotel exterior"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-accent/70" />
        <div className="relative mx-auto flex h-full max-w-6xl items-center px-6">
          <div className="text-white">
            <h2 className="text-2xl font-bold">Built for multi-property operations.</h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/80">
              Whether you manage a single boutique hotel or a portfolio of
              properties, Skitec scales with your operations from day one.
            </p>
          </div>
        </div>
      </section>

      {/* Phases */}
      <section id="phases" className="bg-accent-light/30">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            Delivery Roadmap
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            Built in three structured phases.
          </h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {phases.map((p, idx) => (
              <div key={p.number} className="card p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-sm font-bold text-white">
                    {p.number}
                  </span>
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                </div>
                <ul className="mt-5 space-y-3">
                  {p.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-muted"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-success"
                        strokeWidth={1.5}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                {idx < 2 && (
                  <div className="mt-5 border-t border-border pt-3">
                    <span className="text-xs font-medium text-success">Delivery phase {idx + 1}</span>
                  </div>
                )}
                {idx === 2 && (
                  <div className="mt-5 border-t border-border pt-3">
                    <span className="text-xs font-medium text-accent">Coming soon</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-border">
        <div className="absolute inset-0 opacity-5">
          <Image
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600&h=500&fit=crop&q=80"
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="relative mx-auto max-w-6xl px-6 py-20 text-center">
          <h2 className="text-2xl font-bold tracking-tight">
            Ready to streamline your operations?
          </h2>
          <p className="mt-3 text-muted">
            Access the dashboard to explore property management, workforce
            tools, and reporting.
          </p>
          <Link
            href="/dashboard"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-accent/90 transition-colors"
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
