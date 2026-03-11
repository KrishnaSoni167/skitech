"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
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
          <i>
          Control Operations. Track Performance. Grow Revenue
          </i>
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
          Skitec centralizes property management, workforce, SOPs, finance, and reporting into a single system built for hotel operators who need clarity, not complexity.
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
            href="/book-trial"
            className="relative inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-medium text-white shadow-xl shadow-accent/25 transition-all hover:scale-[1.03] hover:bg-[#ff7f24] hover:shadow-2xl hover:shadow-accent/30"
          >
            Book Free Trial
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
