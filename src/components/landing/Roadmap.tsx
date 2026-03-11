"use client";

import { motion } from "framer-motion";
import { phases } from "@/lib/landingData";
import { staggerContainer, fadeInUp } from "@/lib/animationVariants";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "./Reveal";

export function Roadmap() {
  return (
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
  );
}
