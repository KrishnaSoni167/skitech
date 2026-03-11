import {
  Building2,
  Users,
  ClipboardList,
  BarChart3,
  Zap,
  Target,
  TrendingUp,
  Layers,
} from "lucide-react";

export const features = [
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

export const benefits = [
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

export const phases = [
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

export const pricingPlans = [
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

export const testimonials = [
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

export const faqs = [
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

export const stats = [
  { val: 50, suffix: "+", label: "propertys Managed" },
  { val: 1200, suffix: "+", label: "Active Users" },
  { val: 99, suffix: ".9%", label: "Uptime SLA" },
  { val: 4, suffix: ".8", label: "User Rating" },
];

export const logos = [
  "Grand Horizon",
  "Skyline Suites",
  "The Amiras",
  "Pacific propertys",
  "Meridian Group",
  "Crown propertys",
  "Azure Resorts",
  "Oasis Inn",
];
