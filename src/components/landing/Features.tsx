"use client";

import { motion } from "framer-motion";
import { features } from "@/lib/landingData";
import { staggerContainer, fadeInUp } from "@/lib/animationVariants";
import { Reveal } from "./Reveal";

export function Features() {
  return (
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
  );
}
