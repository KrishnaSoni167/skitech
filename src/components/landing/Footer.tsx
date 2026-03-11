"use client";

import { Zap } from "lucide-react";

export function Footer() {
  return (
    <>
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
    </>
  );
}
