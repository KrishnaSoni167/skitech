"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Building2, User, Phone, Globe, Mail, GitBranch, MessageSquare, CheckCircle2, ChevronDown } from "lucide-react";

const countries = [
  "United States", "United Kingdom", "Canada", "Australia", "India",
  "Germany", "France", "Singapore", "UAE", "Saudi Arabia",
  "South Africa", "Brazil", "Mexico", "Japan", "Other",
];

const branchOptions = ["1", "2–5", "6–10", "11–25", "26–50", "50+"];

export default function BookTrialPage() {
  const [form, setForm] = useState({
    org: "", name: "", phone: "", country: "", email: "", message: "",
  });
  const [branches, setBranches] = useState("");
  const [activeField, setActiveField] = useState<string | null>(null);
  const [countryOpen, setCountryOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const update = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));
  const isReady = form.org && form.name && form.phone && form.country && form.email && branches;

  const handleSubmit = () => {
    if (!isReady) return;
    setIsLoading(true);
    setTimeout(() => { setIsLoading(false); setSubmitted(true); }, 2000);
  };

  const inputBase = (field: string) => ({
    width: "100%",
    padding: "12px 14px 12px 40px",
    borderRadius: 12,
    fontSize: 14,
    border: activeField === field
      ? "1px solid rgba(167,139,250,0.7)"
      : "1px solid rgba(255,255,255,0.08)",
    background: activeField === field
      ? "rgba(124,58,237,0.12)"
      : "rgba(255,255,255,0.04)",
    color: "white",
    outline: "none",
    transition: "all 0.22s",
    boxSizing: "border-box" as const,
    boxShadow: activeField === field ? "0 0 0 3px rgba(124,58,237,0.18)" : "none",
  });

  const labelStyle = {
    fontSize: 11.5, fontWeight: 700 as const, color: "rgba(255,255,255,0.45)",
    display: "block" as const, marginBottom: 6,
    letterSpacing: "0.6px", textTransform: "uppercase" as const,
  };

  const iconStyle = (field: string) => ({
    position: "absolute" as const, left: 13, top: "50%", transform: "translateY(-50%)",
    color: activeField === field ? "#A78BFA" : "rgba(255,255,255,0.25)",
    transition: "color 0.2s", pointerEvents: "none" as const,
  });

  const orbs = [
    { w: 700, h: 700, top: "-25%", left: "-15%", color: "rgba(124,58,237,0.14)", dur: 11 },
    { w: 500, h: 500, bottom: "-20%", right: "-10%", color: "rgba(99,102,241,0.12)", dur: 14 },
    { w: 400, h: 400, top: "35%", right: "15%", color: "rgba(167,139,250,0.09)", dur: 9 },
    { w: 300, h: 300, bottom: "10%", left: "20%", color: "rgba(196,130,252,0.07)", dur: 12 },
  ];

  return (
    <div style={{
      minHeight: "100vh", width: "100%", display: "flex", alignItems: "center",
      justifyContent: "center", position: "relative", overflow: "hidden",
      background: "linear-gradient(135deg, #0F172A 0%, #1a1040 50%, #1E1B4B 100%)",
      fontFamily: "'Inter', 'Poppins', system-ui, sans-serif",
      padding: "40px 20px",
    }}>

      {/* Animated orbs */}
      {orbs.map((orb, i) => (
        <motion.div key={i}
          animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: orb.dur, repeat: Infinity, ease: "easeInOut", delay: i * 1.8 }}
          style={{
            position: "absolute", width: orb.w, height: orb.h, borderRadius: "50%",
            pointerEvents: "none", zIndex: 0, filter: "blur(50px)",
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            ...(orb.top && { top: orb.top }), ...(orb.left && { left: orb.left }),
            ...(orb.right && { right: orb.right }), ...(orb.bottom && { bottom: orb.bottom }),
          }}
        />
      ))}

      {/* Star grid */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(rgba(167,139,250,0.12) 1px, transparent 1px)",
        backgroundSize: "44px 44px",
      }} />

      {/* Floating dots */}
      {Array.from({ length: 16 }).map((_, i) => (
        <motion.div key={i}
          animate={{ opacity: [0, 0.4, 0], y: [400, -80] }}
          transition={{
            duration: 9 + Math.random() * 7, repeat: Infinity,
            delay: Math.random() * 12, ease: "linear",
          }}
          style={{
            position: "absolute",
            left: `${Math.random() * 100}%`,
            bottom: 0,
            width: Math.random() * 3 + 1.5,
            height: Math.random() * 3 + 1.5,
            borderRadius: "50%",
            background: `rgba(167,139,250,${0.3 + Math.random() * 0.4})`,
            pointerEvents: "none", zIndex: 0,
          }}
        />
      ))}

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ position: "absolute", top: 28, left: 36, display: "flex", alignItems: "center", gap: 10, zIndex: 10 }}
      >
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: "linear-gradient(135deg, #7C3AED, #A855F7)",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 0 20px rgba(124,58,237,0.55)",
        }}>
          <Building2 size={18} color="white" />
        </div>
        <span style={{ fontSize: 18, fontWeight: 800, color: "white", letterSpacing: "-0.3px" }}>
          Ski<span style={{ color: "#A78BFA" }}>Tech</span>
        </span>
      </motion.div>

      {/* Back to login */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{ position: "absolute", top: 36, right: 36, zIndex: 10 }}
      >
        <Link href="/login" style={{
          fontSize: 13, color: "rgba(255,255,255,0.35)", textDecoration: "none",
          fontWeight: 500, transition: "color 0.2s",
          display: "flex", alignItems: "center", gap: 5,
        }}>
          Already have an account?{" "}
          <span style={{ color: "#A78BFA", fontWeight: 700 }}>Sign in</span>
        </Link>
      </motion.div>

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 780 }}
      >
        {/* Card glow */}
        <motion.div
          animate={{ opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute", inset: -24, borderRadius: 52,
            background: "radial-gradient(ellipse, rgba(124,58,237,0.18) 0%, transparent 70%)",
            filter: "blur(24px)", pointerEvents: "none", zIndex: -1,
          }}
        />

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="form"
              exit={{ opacity: 0, scale: 0.95 }}
              style={{
                background: "rgba(76, 59, 111, 0.45)",
                backdropFilter: "blur(40px)",
                WebkitBackdropFilter: "blur(40px)",
                border: "1px solid rgba(167,139,250,0.18)",
                borderRadius: 32,
                padding: "48px 52px",
                boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(124,58,237,0.2), 0 0 80px rgba(124,58,237,0.08)",
                position: "relative", overflow: "hidden",
              }}
            >
              {/* Shimmer top */}
              <motion.div
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 4 }}
                style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: 1,
                  background: "linear-gradient(90deg, transparent, rgba(167,139,250,0.9), rgba(196,130,252,0.6), transparent)",
                }}
              />

              {/* Inner top gradient */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 160,
                background: "linear-gradient(180deg, rgba(124,58,237,0.12) 0%, transparent 100%)",
                pointerEvents: "none", borderRadius: "32px 32px 0 0",
              }} />

              {/* Header */}
              <div style={{ marginBottom: 36, position: "relative" }}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  style={{
                    display: "inline-flex", alignItems: "center", gap: 7,
                    background: "rgba(124,58,237,0.2)",
                    border: "1px solid rgba(124,58,237,0.4)",
                    borderRadius: 999, padding: "5px 14px", marginBottom: 16,
                  }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{ width: 6, height: 6, borderRadius: "50%", background: "#A78BFA" }}
                  />
                  <span style={{ fontSize: 11.5, color: "#C4B5FD", fontWeight: 700, letterSpacing: "0.6px", textTransform: "uppercase" }}>
                    Free Trial — No Credit Card Required
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  style={{ fontSize: 30, fontWeight: 800, color: "white", margin: "0 0 8px", letterSpacing: "-0.6px" }}
                >
                  Book a{" "}
                  <span style={{
                    background: "linear-gradient(135deg, #A78BFA, #C084FC)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  }}>
                    Free Trial
                  </span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  style={{ fontSize: 14, color: "rgba(255,255,255,0.42)", margin: 0 }}
                >
                  Experience smarter property management with SkiTech.
                </motion.p>
              </div>

              {/* Form grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, position: "relative" }}>

                {/* Org name */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }}
                >
                  <label style={labelStyle}>Organization Name</label>
                  <div style={{ position: "relative" }}>
                    <span style={iconStyle("org")}><Building2 size={15} /></span>
                    <input type="text" placeholder="Grand Hotels Group" value={form.org}
                      onChange={(e) => update("org", e.target.value)}
                      onFocus={() => setActiveField("org")} onBlur={() => setActiveField(null)}
                      style={inputBase("org")}
                    />
                  </div>
                </motion.div>

                {/* Full name */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.36 }}
                >
                  <label style={labelStyle}>Full Name</label>
                  <div style={{ position: "relative" }}>
                    <span style={iconStyle("name")}><User size={15} /></span>
                    <input type="text" placeholder="John Smith" value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      onFocus={() => setActiveField("name")} onBlur={() => setActiveField(null)}
                      style={inputBase("name")}
                    />
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.40 }}
                >
                  <label style={labelStyle}>Phone Number</label>
                  <div style={{ position: "relative" }}>
                    <span style={iconStyle("phone")}><Phone size={15} /></span>
                    <input type="tel" placeholder="+1 234 567 890" value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      onFocus={() => setActiveField("phone")} onBlur={() => setActiveField(null)}
                      style={inputBase("phone")}
                    />
                  </div>
                </motion.div>

                {/* Country dropdown */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.44 }}
                  style={{ position: "relative" }}
                >
                  <label style={labelStyle}>Country</label>
                  <div style={{ position: "relative" }}>
                    <span style={{ ...iconStyle("country"), zIndex: 2 }}><Globe size={15} /></span>
                    <button
                      onClick={() => setCountryOpen(!countryOpen)}
                      onBlur={() => setTimeout(() => setCountryOpen(false), 150)}
                      style={{
                        ...inputBase("country"),
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        cursor: "pointer", textAlign: "left",
                        color: form.country ? "white" : "rgba(255,255,255,0.28)",
                        border: countryOpen ? "1px solid rgba(167,139,250,0.7)" : "1px solid rgba(255,255,255,0.08)",
                        background: countryOpen ? "rgba(124,58,237,0.12)" : "rgba(255,255,255,0.04)",
                        boxShadow: countryOpen ? "0 0 0 3px rgba(124,58,237,0.18)" : "none",
                      }}
                    >
                      <span style={{ paddingLeft: 26 }}>{form.country || "Select country"}</span>
                      <motion.div animate={{ rotate: countryOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                        <ChevronDown size={14} color="rgba(255,255,255,0.35)" />
                      </motion.div>
                    </button>

                    <AnimatePresence>
                      {countryOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -8, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.97 }}
                          transition={{ duration: 0.18 }}
                          style={{
                            position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0, zIndex: 100,
                            background: "rgba(30, 20, 60, 0.98)",
                            backdropFilter: "blur(20px)",
                            border: "1px solid rgba(167,139,250,0.25)",
                            borderRadius: 12, overflow: "hidden",
                            boxShadow: "0 16px 48px rgba(0,0,0,0.5)",
                            maxHeight: 200, overflowY: "auto",
                          }}
                        >
                          {countries.map((c) => (
                            <button key={c} onClick={() => { update("country", c); setCountryOpen(false); }}
                              style={{
                                width: "100%", padding: "10px 14px", textAlign: "left",
                                background: form.country === c ? "rgba(124,58,237,0.25)" : "transparent",
                                border: "none", cursor: "pointer", fontSize: 13.5,
                                color: form.country === c ? "#C4B5FD" : "rgba(255,255,255,0.65)",
                                transition: "all 0.15s",
                              }}
                              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(124,58,237,0.15)"}
                              onMouseLeave={(e) => e.currentTarget.style.background = form.country === c ? "rgba(124,58,237,0.25)" : "transparent"}
                            >
                              {c}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>

                {/* Email */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.48 }}
                >
                  <label style={labelStyle}>Email Address</label>
                  <div style={{ position: "relative" }}>
                    <span style={iconStyle("email")}><Mail size={15} /></span>
                    <input type="email" placeholder="john@grandhotel.com" value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      onFocus={() => setActiveField("email")} onBlur={() => setActiveField(null)}
                      style={inputBase("email")}
                    />
                  </div>
                </motion.div>

                {/* Branches */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.52 }}
                >
                  <label style={labelStyle}>Number of Branches / Properties</label>
                  <div style={{ display: "flex", gap: 7, flexWrap: "wrap" as const }}>
                    {branchOptions.map((b, i) => (
                      <motion.button key={b}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.52 + i * 0.04 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setBranches(b)}
                        style={{
                          padding: "8px 14px", borderRadius: 999, fontSize: 12.5, fontWeight: 700,
                          border: branches === b ? "1px solid rgba(167,139,250,0.7)" : "1px solid rgba(255,255,255,0.1)",
                          background: branches === b
                            ? "linear-gradient(135deg, rgba(124,58,237,0.5), rgba(168,85,247,0.4))"
                            : "rgba(255,255,255,0.04)",
                          color: branches === b ? "#E9D5FF" : "rgba(255,255,255,0.35)",
                          cursor: "pointer", transition: "all 0.18s",
                          boxShadow: branches === b ? "0 0 12px rgba(124,58,237,0.3)" : "none",
                        }}
                      >
                        {b}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>

                {/* Message — full width */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.56 }}
                  style={{ gridColumn: "1 / -1" }}
                >
                  <label style={labelStyle}>
                    Message / Business Requirements{" "}
                    <span style={{ color: "rgba(255,255,255,0.2)", fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>
                      (optional)
                    </span>
                  </label>
                  <div style={{ position: "relative" }}>
                    <span style={{ ...iconStyle("message"), top: 16, transform: "none" }}>
                      <MessageSquare size={15} />
                    </span>
                    <textarea
                      rows={3}
                      placeholder="Tell us about your properties, current challenges, or specific requirements..."
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      onFocus={() => setActiveField("message")} onBlur={() => setActiveField(null)}
                      style={{
                        ...inputBase("message"),
                        padding: "12px 14px 12px 40px",
                        resize: "none", lineHeight: 1.6,
                        fontFamily: "inherit",
                      }}
                    />
                  </div>
                </motion.div>

                {/* Submit — full width */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.60 }}
                  style={{ gridColumn: "1 / -1" }}
                >
                  <motion.button
                    whileTap={isReady ? { scale: 0.98 } : {}}
                    onClick={handleSubmit}
                    style={{
                      width: "100%", padding: "14px", borderRadius: 14, border: "none",
                      background: isReady
                        ? "linear-gradient(135deg, #7C3AED 0%, #9333EA 50%, #A855F7 100%)"
                        : "rgba(255,255,255,0.06)",
                      color: isReady ? "white" : "rgba(255,255,255,0.2)",
                      fontSize: 15, fontWeight: 800,
                      cursor: isReady ? "pointer" : "not-allowed",
                      transition: "all 0.25s",
                      boxShadow: isReady ? "0 6px 28px rgba(124,58,237,0.50)" : "none",
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                      letterSpacing: "-0.2px", position: "relative", overflow: "hidden",
                    }}
                    onMouseEnter={(e) => {
                      if (isReady) {
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.boxShadow = "0 10px 36px rgba(124,58,237,0.60)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = isReady ? "0 6px 28px rgba(124,58,237,0.50)" : "none";
                    }}
                  >
                    {isReady && (
                      <motion.div
                        animate={{ x: ["-100%", "200%"] }}
                        transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1.5 }}
                        style={{
                          position: "absolute", inset: 0,
                          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)",
                          pointerEvents: "none",
                        }}
                      />
                    )}
                    <AnimatePresence mode="wait">
                      {isLoading ? (
                        <motion.div key="dots" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                          style={{ display: "flex", gap: 5, alignItems: "center" }}>
                          {[0, 1, 2].map((i) => (
                            <motion.div key={i}
                              animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                              style={{ width: 7, height: 7, borderRadius: "50%", background: "white" }}
                            />
                          ))}
                        </motion.div>
                      ) : (
                        <motion.span key="text" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                          style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          Book Free Trial
                          <motion.div
                            animate={isReady ? { x: [0, 4, 0] } : {}}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                          >
                            <ArrowRight size={16} />
                          </motion.div>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>

                  {/* Footer note */}
                  <motion.p
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
                    style={{ textAlign: "center", fontSize: 12.5, color: "rgba(255,255,255,0.28)", margin: "14px 0 0" }}
                  >
                    🕐 Our team will contact you within 24 hours to schedule your demo.
                  </motion.p>
                </motion.div>
              </div>
            </motion.div>
          ) : (

            /* Success state */
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: "rgba(76, 59, 111, 0.45)",
                backdropFilter: "blur(40px)",
                WebkitBackdropFilter: "blur(40px)",
                border: "1px solid rgba(167,139,250,0.18)",
                borderRadius: 32,
                padding: "80px 52px",
                boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(124,58,237,0.2)",
                textAlign: "center", position: "relative", overflow: "hidden",
              }}
            >
              <motion.div
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{
                  position: "absolute", inset: -20, borderRadius: 52,
                  background: "radial-gradient(ellipse, rgba(124,58,237,0.25) 0%, transparent 70%)",
                  filter: "blur(20px)", pointerEvents: "none",
                }}
              />

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                style={{
                  width: 80, height: 80, borderRadius: "50%",
                  background: "linear-gradient(135deg, #7C3AED, #A855F7)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  margin: "0 auto 28px",
                  boxShadow: "0 0 40px rgba(124,58,237,0.6)",
                }}
              >
                <CheckCircle2 size={36} color="white" />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
                style={{ fontSize: 28, fontWeight: 800, color: "white", margin: "0 0 10px", letterSpacing: "-0.5px" }}
              >
                You're all set! 🎉
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}
                style={{ fontSize: 15, color: "rgba(255,255,255,0.45)", margin: "0 0 32px", lineHeight: 1.7 }}
              >
                Thanks, <strong style={{ color: "#C4B5FD" }}>{form.name}</strong>! Your free trial request for{" "}
                <strong style={{ color: "#C4B5FD" }}>{form.org}</strong> has been received.<br />
                Our team will reach out to <strong style={{ color: "#C4B5FD" }}>{form.email}</strong> within 24 hours.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
              >
                <Link href="/login" style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  padding: "12px 28px", borderRadius: 12,
                  background: "linear-gradient(135deg, #7C3AED, #A855F7)",
                  color: "white", textDecoration: "none", fontWeight: 700, fontSize: 14,
                  boxShadow: "0 4px 20px rgba(124,58,237,0.45)",
                }}>
                  Back to Sign In <ArrowRight size={15} />
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}