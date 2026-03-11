"use client";

import { motion } from "framer-motion";
import { stats, logos } from "@/lib/landingData";
import { Counter } from "./Counter";
import { Reveal } from "./Reveal";

export function SocialProof() {
  return (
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
  );
}
