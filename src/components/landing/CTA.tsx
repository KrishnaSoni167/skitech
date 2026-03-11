"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function CTA() {
  return (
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
            href="/book-trial"
            className="relative inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-medium text-white shadow-xl shadow-accent/25 transition-all hover:scale-[1.03] hover:bg-[#ff7f24] hover:shadow-2xl"
          >
            Book Free Trial
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
