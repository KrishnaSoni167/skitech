"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useInView, type Variants } from "framer-motion";
import {
  Zap,
  ArrowRight,
  Building2,
  Users,
  ClipboardList,
  BarChart3,
  Target,
  TrendingUp,
  Layers,
  Check,
  CheckCircle2,
  ChevronDown,
  Star,
} from "lucide-react";

/* ─── Data ──────────────────────────────────────────────── */

const features = [
  {
    icon: Building2,
    title: "Property Management",
    desc: "Centralized property profiles, departments, vendor management, room tracking, and ownership details.",
  },
  {
    icon: Users,
    title: "Employee Management",
    desc: "Workforce profiles, department mapping, shift scheduling, role assignment, and real-time visibility.",
  },
  {
    icon: ClipboardList,
    title: "SOP Management",
    desc: "Create, version, control access, and ensure compliance across every property and department.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    desc: "Revenue dashboards, KRA compliance tracking, occupancy metrics, and automated performance reports.",
  },
];

const benefits = [
  {
    icon: Zap,
    title: "Automated Workflows",
    desc: "Reduce manual work with automated SOPs, stock alerts, and KRA tracking that keeps your team aligned.",
  },
  {
    icon: Target,
    title: "Multi-Property Tracking",
    desc: "Monitor occupancy, revenue, and operations across all your properties from a single dashboard.",
  },
  {
    icon: TrendingUp,
    title: "Performance Insights",
    desc: "Daily, weekly, and monthly KRAs with real-time compliance dashboards for every department.",
  },
  {
    icon: Layers,
    title: "Built for Scale",
    desc: "From a single boutique property to a portfolio of properties — Skitec grows with your operations.",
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

const pricingPlans = [
  {
    name: "Starter",
    desc: "Perfect for single-property operators getting started.",
    price: "$49",
    popular: false,
    features: [
      "Up to 3 properties",
      "50 employee profiles",
      "Basic SOP management",
      "Stock tracking & alerts",
      "Standard reporting",
      "Email support",
    ],
  },
  {
    name: "Professional",
    desc: "For growing teams managing multiple properties.",
    price: "$99",
    popular: true,
    features: [
      "Unlimited properties",
      "Unlimited employees",
      "Advanced KRA dashboards",
      "Revenue analytics & reports",
      "Role-based access control",
      "Priority support",
      "AI-powered insights",
    ],
  },
];

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "General Manager, Grand Horizon property",
    quote:
      "Skitec transformed how we manage our three properties. The centralized dashboard gives me clarity I never had before.",
    initials: "SM",
  },
  {
    name: "James Chen",
    role: "Operations Director, Skyline Suites",
    quote:
      "The SOP management alone saved us hours every week. Our compliance went from 72% to 94% in two months.",
    initials: "JC",
  },
  {
    name: "Priya Sharma",
    role: "Finance Manager, The Amiras Residence",
    quote:
      "Finally, a platform that understands hospitality. The KRA tracking and revenue insights are exactly what we needed.",
    initials: "PS",
  },
];

const faqs = [
  {
    q: "What is Skitec?",
    a: "Skitec is a hospitality operations platform that centralizes property management, workforce, SOPs, supplies, and reporting into one system built specifically for property operators.",
  },
  {
    q: "How many properties can I manage?",
    a: "The Starter plan supports up to 3 properties. The Professional plan offers unlimited properties with advanced analytics and KRA dashboards.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes! You can start a 14-day free trial with full access to all features. No credit card required.",
  },
  {
    q: "Can I import existing data?",
    a: "Absolutely. Skitec supports bulk import for properties, employees, SOPs, and inventory data via CSV or our API.",
  },
  {
    q: "What kind of support do you offer?",
    a: "Starter plans include email support with 24-hour response time. Professional plans get priority support with dedicated onboarding assistance.",
  },
];

const stats = [
  { val: 50, suffix: "+", label: "propertys Managed" },
  { val: 1200, suffix: "+", label: "Active Users" },
  { val: 99, suffix: ".9%", label: "Uptime SLA" },
  { val: 4, suffix: ".8", label: "User Rating" },
];

const logos = [
  "Grand Horizon",
  "Skyline Suites",
  "The Amiras",
  "Pacific propertys",
  "Meridian Group",
  "Crown propertys",
  "Azure Resorts",
  "Oasis Inn",
];

/* ─── Variants ──────────────────────────────────────────── */

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/* ─── Helpers ───────────────────────────────────────────── */

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Counter({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1500;
    const start = performance.now();
    let raf: number;
    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.floor(eased * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ─── Page ──────────────────────────────────────────────── */

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      {/* ── Navbar ─────────────────────────────────────── */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 border-b border-border/60 bg-white/70 backdrop-blur-xl"
      >
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-white">
              <Zap className="h-5 w-5" strokeWidth={2.5} />
            </div>
            <span className="text-lg font-bold tracking-tight">Skitec</span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            {["Features", "Pricing", "Testimonials", "FAQ"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {item}
              </a>
            ))}
          </div>
          <Link
            href="/dashboard"
            className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#ff7f24] hover:shadow-lg hover:shadow-accent/20"
          >
            Get Started &rarr;
          </Link>
        </div>
      </motion.nav>

      {/* ── Hero ───────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-20">
        {/* Animated gradient mesh */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          {/* Grid pattern */}
          <div className="absolute inset-0 [background-image:linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] [background-size:60px_60px]" />
          {/* Radial fade */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_0%,#F7F7F7_70%)]" />
          {/* Animated orbs */}
          <motion.div
            className="absolute -top-32 left-[15%] h-[600px] w-[600px] rounded-full bg-accent/15 blur-[120px]"
            animate={{ x: [0, 80, 0], y: [0, -40, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -top-16 right-[10%] h-[500px] w-[500px] rounded-full bg-teal/15 blur-[100px]"
            animate={{ x: [0, -60, 0], y: [0, 60, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute left-1/2 top-1/3 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-[#FFB47B]/10 blur-[80px]"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="relative mx-auto max-w-[1280px] px-6 text-center">
          {/* Glassmorphism backdrop behind hero text */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="pointer-events-none absolute left-1/2 top-1/2 -z-[1] h-[110%] w-[min(90%,720px)] -translate-x-1/2 -translate-y-1/2 rounded-[40px] border border-white/60 bg-white/40 shadow-[0_8px_60px_rgba(255,106,0,0.06)] backdrop-blur-2xl"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-xs font-medium text-accent shadow-sm ring-1 ring-accent/10 backdrop-blur-sm"
          >
            <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold text-white">
              New
            </span>
            Hospitality Operations Platform
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mx-auto mt-8 max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[64px]"
          >
            One platform for every{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-accent via-teal to-accent bg-clip-text text-transparent [background-size:200%_auto] animate-shimmer">
                property
              </span>
              <motion.span
                className="absolute -bottom-1 left-0 h-1 rounded-full bg-gradient-to-r from-accent to-teal"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
              />
            </span>{" "}
            operation.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mx-auto mt-6 max-w-[560px] text-base leading-relaxed text-muted md:text-lg"
          >
            Centralize property management, workforce, SOPs, finance, and
            reporting &mdash; all from one easy-to-use dashboard.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="relative mt-10 inline-block"
          >
            {/* Pulse ring */}
            <motion.div
              className="absolute inset-0 rounded-full bg-accent/20"
              animate={{ scale: [1, 1.4], opacity: [0.4, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
            <Link
              href="/dashboard"
              className="relative inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-medium text-white shadow-xl shadow-accent/25 transition-all hover:scale-[1.03] hover:bg-[#ff7f24] hover:shadow-2xl hover:shadow-accent/30"
            >
              Start Free Trial
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Dashboard Preview ──────────────────────────── */}
      <section className="-mt-4 pb-24">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            {/* Animated gradient glow */}
            <motion.div
              className="absolute -inset-8 -z-10 rounded-[48px] bg-[radial-gradient(circle,_#39C8B5,_#FF6A00)] blur-[80px]"
              animate={{ opacity: [0.12, 0.22, 0.12] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Floating card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="rounded-3xl bg-white p-3 shadow-[0_20px_60px_rgba(0,0,0,0.08)] md:p-4"
            >
              <div className="overflow-hidden rounded-2xl">
                {/* Browser chrome */}
                <div className="flex items-center gap-3 bg-[#0B0B0B] px-4 py-2.5">
                  <div className="flex gap-1.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                    <div className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                    <div className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                  </div>
                  <div className="flex h-5 max-w-xs flex-1 items-center rounded-md bg-white/10 px-3">
                    <span className="text-[10px] text-white/40">
                      app.skitec.io/dashboard
                    </span>
                  </div>
                </div>

                {/* Dashboard screenshot */}
                <Image
                  src="/image.png"
                  alt="Skitec Dashboard"
                  width={1280}
                  height={800}
                  className="block w-full"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Social Proof ───────────────────────────────── */}
      <section className="overflow-hidden border-y border-border/50 py-16">
        <div className="mx-auto max-w-[1280px] px-6">
          {/* Animated counters */}
          <Reveal>
            <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-3xl font-bold text-accent">
                    <Counter target={s.val} suffix={s.suffix} />
                  </p>
                  <p className="mt-1 text-xs text-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Marquee logos */}
          <div className="relative mt-12">
            <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-20 bg-gradient-to-r from-[#F7F7F7] to-transparent" />
            <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-20 bg-gradient-to-l from-[#F7F7F7] to-transparent" />
            <div className="overflow-hidden">
              <motion.div
                className="flex gap-16 whitespace-nowrap"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  duration: 25,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {[...logos, ...logos].map((name, i) => (
                  <span
                    key={i}
                    className="text-base font-bold tracking-tight text-foreground/25 md:text-lg"
                  >
                    {name}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ───────────────────────────────────── */}
      <section id="features" className="py-24 md:py-32">
        <div className="mx-auto max-w-[1280px] px-6">
          <Reveal className="text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              Core Modules
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight lg:text-[42px]">
              Everything You Need to Run Your{" "}
              <span className="text-accent">Properties</span>
            </h2>
          </Reveal>

          <motion.div
            className="mt-14 grid gap-5 sm:grid-cols-2"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {features.map((f) => (
              <motion.div
                key={f.title}
                variants={fadeInUp}
                whileHover={{
                  y: -6,
                  boxShadow: "0 20px 40px rgba(255, 106, 0, 0.08)",
                }}
                transition={{ duration: 0.3 }}
                className="group rounded-[20px] border border-[#F0F0F0] bg-white p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light transition-colors group-hover:bg-accent/10">
                  <f.icon
                    className="h-6 w-6 text-accent"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="mt-5 text-[22px] font-semibold">{f.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Benefits ───────────────────────────────────── */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-[1280px] px-6">
          <Reveal className="text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              Why Skitec
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight lg:text-[42px]">
              Designed for Modern{" "}
              <span className="text-accent">property Operations</span>
            </h2>
          </Reveal>

          <motion.div
            className="mt-14 grid gap-5 sm:grid-cols-2"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {benefits.map((b) => (
              <motion.div
                key={b.title}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-[#eee] bg-[#F7F7F7] p-7 transition-shadow hover:shadow-[0_8px_20px_rgba(0,0,0,0.04)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-light">
                  <b.icon
                    className="h-5 w-5 text-accent"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{b.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {b.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Roadmap ────────────────────────────────────── */}
      <section id="roadmap" className="py-24 md:py-32">
        <div className="mx-auto max-w-[1280px] px-6">
          <Reveal className="text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              Delivery Roadmap
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight lg:text-[42px]">
              Built in Three Structured{" "}
              <span className="text-accent">Phases</span>
            </h2>
          </Reveal>

          <motion.div
            className="mt-14 grid gap-6 lg:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {phases.map((p, idx) => (
              <motion.div
                key={p.number}
                variants={fadeInUp}
                whileHover={{
                  y: -6,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.06)",
                }}
                className="rounded-[20px] border border-[#F0F0F0] bg-white p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                    {p.number}
                  </span>
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                </div>
                <ul className="mt-6 space-y-3">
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
                <div className="mt-6 border-t border-border pt-4">
                  {idx < 2 ? (
                    <span className="text-xs font-medium text-success">
                      Phase {idx + 1} &mdash; Active
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-accent">
                      Coming Soon
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Pricing ────────────────────────────────────── */}
      <section id="pricing" className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-[1280px] px-6">
          <Reveal className="text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              Pricing
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight lg:text-[42px]">
              Our Flexible{" "}
              <span className="text-accent">Pricing Plans</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base text-muted">
              Start with a 14-day free trial. No credit card required.
            </p>
          </Reveal>

          <motion.div
            className="mx-auto mt-14 grid max-w-3xl gap-6 md:grid-cols-2"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {pricingPlans.map((plan) => (
              <motion.div
                key={plan.name}
                variants={fadeInUp}
                whileHover={{ y: -6 }}
                className={
                  plan.popular
                    ? "rounded-[21px] bg-gradient-to-r from-teal to-accent p-[1.5px]"
                    : ""
                }
              >
                <div
                  className={`flex h-full flex-col rounded-[20px] bg-white p-9 ${
                    !plan.popular ? "border border-[#eee]" : ""
                  }`}
                >
                  {plan.popular && (
                    <span className="mb-4 inline-block self-start rounded-full bg-accent-light px-3 py-1 text-xs font-semibold text-accent">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <p className="mt-1 text-sm text-muted">{plan.desc}</p>
                  <div className="mt-6">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-sm text-muted">/month</span>
                  </div>
                  <Link
                    href="/dashboard"
                    className={`mt-6 block w-full rounded-full py-3 text-center text-sm font-medium transition-all hover:scale-[1.02] ${
                      plan.popular
                        ? "bg-accent text-white shadow-lg shadow-accent/20 hover:bg-[#ff7f24]"
                        : "border border-border text-foreground hover:bg-accent-light"
                    }`}
                  >
                    Get Started
                  </Link>
                  <ul className="mt-8 space-y-3">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 text-sm text-muted"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 text-accent"
                          strokeWidth={2}
                        />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────── */}
      <section id="testimonials" className="py-24 md:py-32">
        <div className="mx-auto max-w-[1280px] px-6">
          <Reveal className="text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              Testimonials
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight lg:text-[42px]">
              What Our <span className="text-accent">Customers</span> Are
              Saying
            </h2>
          </Reveal>

          <motion.div
            className="mt-14 grid gap-6 md:grid-cols-3"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeInUp}
                whileHover={{
                  y: -6,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                }}
                className="rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)]"
              >
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-accent text-accent"
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────── */}
      <section id="faq" className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal className="text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-accent">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight lg:text-[42px]">
              Frequently Asked{" "}
              <span className="text-accent">Questions</span>
            </h2>
          </Reveal>

          <div className="mt-14 space-y-3">
            {faqs.map((faq, i) => (
              <Reveal key={faq.q} delay={i * 0.05}>
                <div
                  className={`rounded-2xl border transition-all ${
                    openFaq === i
                      ? "border-accent/20 bg-white shadow-sm"
                      : "border-[#eee] bg-[#F7F7F7]"
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between p-5 text-left text-sm font-semibold"
                  >
                    {faq.q}
                    <motion.div
                      animate={{ rotate: openFaq === i ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <ChevronDown className="h-4 w-4 shrink-0 text-muted" />
                    </motion.div>
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-muted">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ──────────────────────────────────── */}
      <section className="relative overflow-hidden py-24 md:py-32">
        {/* Gradient background */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,_#39C8B5_0%,_#FF6A00_100%)] opacity-[0.08]" />
        <motion.div
          className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_#39C8B5,_#FF6A00)] opacity-20 blur-[120px]"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Floating shapes */}
        <motion.div
          className="absolute left-[10%] top-[20%] h-3 w-3 rounded-full border-2 border-accent/30"
          animate={{ y: [0, -20, 0], rotate: [0, 360] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[15%] top-[30%] h-5 w-5 rounded border-2 border-teal/30"
          animate={{ y: [0, 20, 0], rotate: [0, -180, -360] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[20%] left-[20%] h-2 w-2 rounded-full bg-accent/20"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[25%] right-[10%] h-4 w-4 rotate-45 border-2 border-teal/20"
          animate={{ y: [0, 15, 0], rotate: [45, 225, 45] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />

        <Reveal className="mx-auto max-w-[1280px] px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight lg:text-[42px]">
            Ready to Streamline Your{" "}
            <span className="text-accent">Operations</span>?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-muted">
            Join property teams who have simplified their daily operations with
            Skitec&apos;s centralized management platform.
          </p>
          <div className="relative mt-10 inline-block">
            <motion.div
              className="absolute inset-0 rounded-full bg-accent/20"
              animate={{ scale: [1, 1.4], opacity: [0.3, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
            <Link
              href="/dashboard"
              className="relative inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-medium text-white shadow-xl shadow-accent/25 transition-all hover:scale-[1.03] hover:bg-[#ff7f24] hover:shadow-2xl"
            >
              Start Free Trial
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ── Footer ─────────────────────────────────────── */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      <footer className="relative overflow-hidden bg-[#0B0B0B] text-[#BFBFBF]">
        {/* Watermark */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-center overflow-hidden">
          <span className="translate-y-1/3 text-[160px] font-black tracking-tighter text-white/[0.03] md:text-[240px]">
            Skitec
          </span>
        </div>

        <div className="relative mx-auto max-w-[1280px] px-6 py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand + Newsletter */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-white">
                  <Zap className="h-5 w-5" strokeWidth={2.5} />
                </div>
                <span className="text-lg font-bold text-white">Skitec</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed">
                Centralize operations, finance, workforce, SOPs, and reporting
                for propertys and properties.
              </p>
              <div className="mt-6">
                <p className="mb-2 text-xs font-medium text-white">
                  Stay updated
                </p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 rounded-full bg-white/10 px-4 py-2 text-sm text-white outline-none placeholder:text-white/30 focus:ring-2 focus:ring-accent/50"
                  />
                  <button className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#ff7f24]">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white">Product</h4>
              <ul className="mt-4 space-y-2.5">
                {["Features", "Pricing", "Dashboard", "Roadmap"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href={`#${item.toLowerCase()}`}
                        className="text-sm transition-colors hover:text-white"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Company</h4>
              <ul className="mt-4 space-y-2.5">
                {["About", "Blog", "Careers", "Contact"].map((item) => (
                  <li key={item}>
                    <span className="cursor-pointer text-sm transition-colors hover:text-white">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Legal</h4>
              <ul className="mt-4 space-y-2.5">
                {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
                  (item) => (
                    <li key={item}>
                      <span className="cursor-pointer text-sm transition-colors hover:text-white">
                        {item}
                      </span>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
            <span className="text-xs text-[#666]">
              Skitec &mdash; Built by Newmeric Tech LLC
            </span>
            <span className="text-xs text-[#666]">
              &copy; 2025 Skitec. All rights reserved.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
