"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function DashboardPreview() {
  return (
    <section className="relative pb-0 pt-8 overflow-hidden">

      {/* Full background gradient — teal left, orange right */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          background:
            "radial-gradient(ellipse at 0% 80%, rgba(20,184,166,0.28) 0%, transparent 55%), radial-gradient(ellipse at 100% 80%, rgba(249,115,22,0.22) 0%, transparent 55%), radial-gradient(ellipse at 50% 100%, rgba(251,146,60,0.10) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      {/* Subtle top fade so it blends into the section above */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 80,
          zIndex: 1,
          background: "linear-gradient(180deg, white 0%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 pb-0">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative"
        >
          {/* Glowing border ring around card */}
          <div
            style={{
              position: "absolute",
              inset: -2,
              zIndex: -1,
              borderRadius: 28,
              padding: "2px",
              background:
                "linear-gradient(135deg, rgba(20,184,166,0.45) 0%, rgba(255,255,255,0.15) 40%, rgba(249,115,22,0.45) 100%)",
              WebkitMask:
                "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
              pointerEvents: "none",
            }}
          />

          {/* Bottom shadow puddle */}
          <div
            style={{
              position: "absolute",
              bottom: -20,
              left: "5%",
              right: "5%",
              height: 40,
              zIndex: -1,
              background:
                "linear-gradient(90deg, rgba(20,184,166,0.20), rgba(249,115,22,0.18), rgba(20,184,166,0.20))",
              filter: "blur(18px)",
              borderRadius: "999px",
              pointerEvents: "none",
            }}
          />

          {/* Floating card */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            style={{
              borderRadius: 24,
              background: "white",
              padding: 12,
              boxShadow:
                "0 8px 16px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.10), 0 0 0 1px rgba(0,0,0,0.04)",
            }}
          >
            <div style={{ overflow: "hidden", borderRadius: 16 }}>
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

      {/* Bottom section continues into gradient — no hard cut */}
      <div
        style={{
          height: 80,
          background:
            "linear-gradient(180deg, transparent 0%, radial-gradient(ellipse at 0% 100%, rgba(20,184,166,0.15), transparent 60%), white 100%)",
          position: "relative",
          zIndex: 0,
        }}
      />
    </section>
  );
}