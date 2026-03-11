"use client";

import { motion } from "framer-motion";
import { benefits } from "@/lib/landingData";
import { staggerContainer, fadeInUp } from "@/lib/animationVariants";
import { Reveal } from "./Reveal";

export function Benefits() {
  return (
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
  );
}
