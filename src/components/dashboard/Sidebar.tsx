"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Users,
  ClipboardList,
  Package,
  Target,
  BarChart3,
  LogOut,
} from "lucide-react";

const nav = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/properties", label: "Properties", icon: Building2 },
  { href: "/dashboard/employees", label: "Employees", icon: Users },
  { href: "/dashboard/sops", label: "SOPs", icon: ClipboardList },
  { href: "/dashboard/supplies", label: "Supplies", icon: Package },
  { href: "/dashboard/kras", label: "KRAs", icon: Target },
  { href: "/dashboard/reports", label: "Reports", icon: BarChart3 },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-30 flex h-screen w-56 flex-col border-r border-border bg-white shadow-[2px_0_8px_rgba(0,0,0,0.03)]">
      {/* Logo */}
      <div className="flex items-center gap-2 border-b border-border px-5 py-4">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-xs font-bold text-white">
          S
        </div>
        <span className="text-base font-semibold tracking-tight">Skitec</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {nav.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                    active
                      ? "bg-accent-light font-medium text-accent"
                      : "text-muted hover:bg-accent-light hover:text-foreground"
                  }`}
                >
                  <item.icon className="h-4 w-4" strokeWidth={1.5} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom */}
      <div className="border-t border-border px-3 py-3">
        <div className="flex items-center gap-3 rounded-md px-3 py-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-light text-xs font-semibold text-accent">
            GM
          </div>
          <div className="flex-1 min-w-0">
            <p className="truncate text-sm font-medium">General Manager</p>
            <p className="truncate text-xs text-muted">admin@skitec.io</p>
          </div>
          <Link href="/" title="Back to site">
            <LogOut className="h-4 w-4 text-muted hover:text-foreground" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </aside>
  );
}
