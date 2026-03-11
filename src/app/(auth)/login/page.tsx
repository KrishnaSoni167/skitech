"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, ArrowRight, BarChart3, Wrench, Shield, ChevronLeft, Building2 } from "lucide-react";

type Role = "manager" | "staff" | "admin";

const roles = [
  {
    id: "manager" as Role,
    label: "Manager",
    desc: "Manage properties, analytics, and reports",
    icon: BarChart3,
    gradient: "linear-gradient(135deg, #7C3AED, #A855F7)",
    glow: "rgba(124,58,237,0.4)",
  },
  {
    id: "staff" as Role,
    label: "Staff",
    desc: "Handle daily operations and property tasks",
    icon: Wrench,
    gradient: "linear-gradient(135deg, #6366F1, #818CF8)",
    glow: "rgba(99,102,241,0.4)",
  },
  {
    id: "admin" as Role,
    label: "Admin",
    desc: "Manage organization and system settings",
    icon: Shield,
    gradient: "linear-gradient(135deg, #8B5CF6, #C084FC)",
    glow: "rgba(139,92,246,0.4)",
  },
];

export default function LoginPage() {
  const [step, setStep] = useState<"role" | "form">("role");
  const [role, setRole] = useState<Role | null>(null);
  const [hoveredRole, setHoveredRole] = useState<Role | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [captcha, setCaptcha] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const handleRoleSelect = (r: Role) => {
    setRole(r);
    setTimeout(() => setStep("form"), 180);
  };

  const handleLogin = () => {
    if (!email || !password || !captcha) return;
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2200);
  };

  const selectedRole = roles.find((r) => r.id === role);
  const isReady = email && password && captcha;

  const orbs = [
    { w: 600, h: 600, top: "-20%", left: "-10%", color: "rgba(124,58,237,0.15)", dur: 10 },
    { w: 500, h: 500, top: "50%", right: "-10%", color: "rgba(99,102,241,0.12)", dur: 13 },
    { w: 400, h: 400, bottom: "-15%", left: "30%", color: "rgba(167,139,250,0.10)", dur: 9 },
    { w: 300, h: 300, top: "20%", right: "20%", color: "rgba(196,130,252,0.08)", dur: 11 },
  ];

  return (
    <div style={{
      minHeight: "100vh", width: "100%", display: "flex", alignItems: "center",
      justifyContent: "center", position: "relative", overflow: "hidden",
      background: "linear-gradient(135deg, #0F172A 0%, #1a1040 50%, #1E1B4B 100%)",
      fontFamily: "'Inter', 'Poppins', system-ui, sans-serif",
    }}>

      {/* Animated background orbs */}
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: orb.dur, repeat: Infinity, ease: "easeInOut", delay: i * 1.5 }}
          style={{
            position: "absolute", width: orb.w, height: orb.h,
            borderRadius: "50%", pointerEvents: "none", zIndex: 0,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: "blur(40px)",
            ...(orb.top && { top: orb.top }),
            ...(orb.left && { left: orb.left }),
            ...(orb.right && { right: orb.right }),
            ...(orb.bottom && { bottom: orb.bottom }),
          }}
        />
      ))}

      {/* Star grid */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(rgba(167,139,250,0.15) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />

      {/* Floating particles */}
      {mounted && Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 600 }}
          animate={{
            opacity: [0, 0.5, 0],
            y: [600 + Math.random() * 200, -100],
            x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
          }}
          transition={{ duration: 10 + Math.random() * 8, repeat: Infinity, delay: Math.random() * 10, ease: "linear" }}
          style={{
            position: "absolute", width: Math.random() * 3 + 1, height: Math.random() * 3 + 1,
            borderRadius: "50%", background: `rgba(${Math.random() > 0.5 ? "167,139,250" : "124,58,237"},0.6)`,
            pointerEvents: "none", zIndex: 0,
          }}
        />
      ))}

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ position: "absolute", top: 28, left: 36, display: "flex", alignItems: "center", gap: 10, zIndex: 10 }}
      >
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: "linear-gradient(135deg, #7C3AED, #A855F7)",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 0 20px rgba(124,58,237,0.5)",
        }}>
          <Building2 size={18} color="white" />
        </div>
        <span style={{ fontSize: 18, fontWeight: 800, color: "white", letterSpacing: "-0.3px" }}>
          Ski<span style={{ color: "#A78BFA" }}>Tech</span>
        </span>
      </motion.div>

      {/* Step indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={{ position: "absolute", top: 36, right: 36, display: "flex", alignItems: "center", gap: 8, zIndex: 10 }}
      >
        {["role", "form"].map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{
              width: 28, height: 28, borderRadius: "50%",
              background: step === s || (s === "role" && step === "form")
                ? "linear-gradient(135deg, #7C3AED, #A855F7)"
                : "rgba(255,255,255,0.08)",
              border: "1px solid rgba(167,139,250,0.3)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 11, fontWeight: 700, color: "white",
              boxShadow: step === s ? "0 0 14px rgba(124,58,237,0.5)" : "none",
              transition: "all 0.3s",
            }}>
              {i + 1}
            </div>
            {i === 0 && (
              <div style={{
                width: 32, height: 1,
                background: step === "form" ? "rgba(167,139,250,0.6)" : "rgba(255,255,255,0.1)",
                transition: "all 0.4s",
              }} />
            )}
          </div>
        ))}
      </motion.div>

      {/* Main content */}
      <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: 900, padding: "0 20px" }}>
        <AnimatePresence mode="wait">

          {/* STEP 1 — Role Selection */}
          {step === "role" && (
            <motion.div
              key="role"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Header */}
              <div style={{ textAlign: "center", marginBottom: 48 }}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  style={{
                    display: "inline-flex", alignItems: "center", gap: 6,
                    background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)",
                    borderRadius: 999, padding: "5px 14px", marginBottom: 20,
                  }}
                >
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#A78BFA" }} />
                  <span style={{ fontSize: 12, color: "#A78BFA", fontWeight: 600, letterSpacing: "0.5px" }}>
                    PROPERTY MANAGEMENT PLATFORM
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  style={{ fontSize: 38, fontWeight: 800, color: "white", margin: "0 0 12px", letterSpacing: "-1px", lineHeight: 1.1 }}
                >
                  Who are you
                  <span style={{
                    background: "linear-gradient(135deg, #7C3AED, #C084FC)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  }}> signing in</span> as?
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  style={{ fontSize: 15, color: "rgba(255,255,255,0.45)", margin: 0 }}
                >
                  Select your role to access the right workspace
                </motion.p>
              </div>

              {/* Role cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
                {roles.map((r, i) => {
                  const Icon = r.icon;
                  const isHovered = hoveredRole === r.id;
                  return (
                    <motion.button
                      key={r.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ y: -8, transition: { duration: 0.2 } }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleRoleSelect(r.id)}
                      onMouseEnter={() => setHoveredRole(r.id)}
                      onMouseLeave={() => setHoveredRole(null)}
                      style={{
                        background: isHovered
                          ? "rgba(255,255,255,0.08)"
                          : "rgba(255,255,255,0.04)",
                        backdropFilter: "blur(20px)",
                        WebkitBackdropFilter: "blur(20px)",
                        border: isHovered
                          ? "1px solid rgba(124,58,237,0.6)"
                          : "1px solid rgba(255,255,255,0.08)",
                        borderRadius: 24,
                        padding: "36px 28px",
                        cursor: "pointer",
                        textAlign: "left",
                        transition: "all 0.25s",
                        boxShadow: isHovered
                          ? `0 20px 60px rgba(0,0,0,0.3), 0 0 0 1px rgba(124,58,237,0.3), 0 0 40px ${r.glow}`
                          : "0 4px 20px rgba(0,0,0,0.2)",
                        position: "relative",
                        overflow: "hidden",
                      }}
                    >
                      {/* Top shimmer on hover */}
                      {isHovered && (
                        <motion.div
                          animate={{ x: ["-100%", "200%"] }}
                          transition={{ duration: 1, repeat: Infinity, repeatDelay: 0.5 }}
                          style={{
                            position: "absolute", top: 0, left: 0, right: 0, height: "100%",
                            background: "linear-gradient(90deg, transparent, rgba(167,139,250,0.06), transparent)",
                            pointerEvents: "none",
                          }}
                        />
                      )}

                      {/* Icon */}
                      <div style={{
                        width: 52, height: 52, borderRadius: 14,
                        background: isHovered ? r.gradient : "rgba(255,255,255,0.06)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        marginBottom: 20, transition: "all 0.25s",
                        boxShadow: isHovered ? `0 8px 24px ${r.glow}` : "none",
                      }}>
                        <Icon size={22} color={isHovered ? "white" : "rgba(167,139,250,0.7)"} />
                      </div>

                      <h3 style={{
                        fontSize: 18, fontWeight: 700, color: "white",
                        margin: "0 0 8px", letterSpacing: "-0.3px",
                      }}>
                        {r.label}
                      </h3>
                      <p style={{
                        fontSize: 13, color: "rgba(255,255,255,0.40)",
                        margin: "0 0 20px", lineHeight: 1.6,
                      }}>
                        {r.desc}
                      </p>

                      {/* Arrow */}
                      <div style={{
                        display: "flex", alignItems: "center", gap: 6,
                        fontSize: 12, fontWeight: 600, color: isHovered ? "#A78BFA" : "rgba(255,255,255,0.25)",
                        transition: "all 0.2s",
                      }}>
                        Continue
                        <motion.div animate={{ x: isHovered ? 4 : 0 }} transition={{ duration: 0.2 }}>
                          <ArrowRight size={13} />
                        </motion.div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 2 — Login Form */}
          {step === "form" && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: "flex", justifyContent: "center" }}
            >
              <div style={{ width: "100%", maxWidth: 420 }}>

                {/* Back button */}
                <motion.button
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  onClick={() => setStep("role")}
                  style={{
                    display: "flex", alignItems: "center", gap: 6,
                    background: "none", border: "none", cursor: "pointer",
                    color: "rgba(255,255,255,0.4)", fontSize: 13, fontWeight: 500,
                    marginBottom: 24, padding: 0, transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "#A78BFA"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255,255,255,0.4)"}
                >
                  <ChevronLeft size={14} /> Back to role selection
                </motion.button>

                {/* Card */}
                <div style={{
                  background: "rgba(255,255,255,0.04)",
                  backdropFilter: "blur(40px)",
                  WebkitBackdropFilter: "blur(40px)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 28,
                  padding: "40px 36px",
                  boxShadow: "0 30px 80px rgba(0,0,0,0.4), 0 0 0 1px rgba(124,58,237,0.15), 0 0 60px rgba(124,58,237,0.08)",
                  position: "relative", overflow: "hidden",
                }}>

                  {/* Top glow line */}
                  <motion.div
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ duration: 3, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
                    style={{
                      position: "absolute", top: 0, left: 0, right: 0, height: 1,
                      background: "linear-gradient(90deg, transparent, rgba(124,58,237,0.8), rgba(167,139,250,0.6), transparent)",
                    }}
                  />

                  {/* Role badge */}
                  {selectedRole && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      style={{
                        display: "inline-flex", alignItems: "center", gap: 7,
                        background: "rgba(124,58,237,0.15)",
                        border: "1px solid rgba(124,58,237,0.35)",
                        borderRadius: 999, padding: "5px 12px 5px 8px", marginBottom: 24,
                      }}
                    >
                      <div style={{
                        width: 22, height: 22, borderRadius: 6,
                        background: selectedRole.gradient,
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        <selectedRole.icon size={12} color="white" />
                      </div>
                      <span style={{ fontSize: 12, color: "#A78BFA", fontWeight: 600 }}>
                        {selectedRole.label}
                      </span>
                    </motion.div>
                  )}

                  {/* Heading */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    style={{ marginBottom: 28 }}
                  >
                    <h2 style={{ fontSize: 24, fontWeight: 800, color: "white", margin: "0 0 6px", letterSpacing: "-0.5px" }}>
                      Welcome back to SkiTech
                    </h2>
                    <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.38)", margin: 0 }}>
                      Sign in to manage your properties
                    </p>
                  </motion.div>

                  {/* Fields */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

                    {/* Email */}
                    {["email", "password"].map((field, i) => (
                      <motion.div
                        key={field}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + i * 0.08 }}
                      >
                        <label style={{
                          fontSize: 11.5, fontWeight: 700, color: "rgba(255,255,255,0.45)",
                          display: "block", marginBottom: 6, letterSpacing: "0.6px", textTransform: "uppercase",
                        }}>
                          {field === "email" ? "Email Address" : "Password"}
                        </label>
                        <div style={{ position: "relative" }}>
                          <input
                            type={field === "password" ? (showPassword ? "text" : "password") : "email"}
                            value={field === "email" ? email : password}
                            onChange={(e) => field === "email" ? setEmail(e.target.value) : setPassword(e.target.value)}
                            placeholder={field === "email" ? "you@skitec.io" : "••••••••"}
                            onFocus={() => setActiveField(field)}
                            onBlur={() => setActiveField(null)}
                            style={{
                              width: "100%",
                              padding: field === "password" ? "12px 42px 12px 14px" : "12px 14px",
                              borderRadius: 12, fontSize: 14,
                              border: activeField === field
                                ? "1px solid rgba(124,58,237,0.7)"
                                : "1px solid rgba(255,255,255,0.08)",
                              background: activeField === field
                                ? "rgba(124,58,237,0.08)"
                                : "rgba(255,255,255,0.04)",
                              color: "white", outline: "none",
                              transition: "all 0.2s", boxSizing: "border-box",
                              boxShadow: activeField === field
                                ? "0 0 0 3px rgba(124,58,237,0.15)"
                                : "none",
                            }}
                          />
                          {field === "password" && (
                            <button
                              onClick={() => setShowPassword(!showPassword)}
                              style={{
                                position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                                background: "none", border: "none", cursor: "pointer",
                                color: "rgba(255,255,255,0.3)", padding: 0, display: "flex", alignItems: "center",
                                transition: "color 0.15s",
                              }}
                              onMouseEnter={(e) => e.currentTarget.style.color = "#A78BFA"}
                              onMouseLeave={(e) => e.currentTarget.style.color = "rgba(255,255,255,0.3)"}
                            >
                              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                            </button>
                          )}
                        </div>
                      </motion.div>
                    ))}

                    {/* Captcha */}
                    <motion.div
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.36 }}
                      onClick={() => setCaptcha(!captcha)}
                      style={{
                        border: captcha ? "1px solid rgba(124,58,237,0.6)" : "1px solid rgba(255,255,255,0.08)",
                        borderRadius: 12, padding: "11px 14px",
                        background: captcha ? "rgba(124,58,237,0.08)" : "rgba(255,255,255,0.03)",
                        display: "flex", alignItems: "center", justifyContent: "space-between",
                        cursor: "pointer", transition: "all 0.22s",
                        boxShadow: captcha ? "0 0 0 3px rgba(124,58,237,0.12)" : "none",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <motion.div
                          animate={{ scale: captcha ? [1, 1.25, 1] : 1 }}
                          transition={{ duration: 0.3 }}
                          style={{
                            width: 20, height: 20, borderRadius: 5, flexShrink: 0,
                            border: captcha ? "none" : "1.5px solid rgba(255,255,255,0.2)",
                            background: captcha ? "linear-gradient(135deg, #7C3AED, #A855F7)" : "transparent",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            transition: "all 0.22s",
                            boxShadow: captcha ? "0 0 12px rgba(124,58,237,0.6)" : "none",
                          }}
                        >
                          <AnimatePresence>
                            {captcha && (
                              <motion.svg
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0 }}
                                width="11" height="9" viewBox="0 0 11 9" fill="none"
                              >
                                <path d="M1 4.5L4 7.5L10 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              </motion.svg>
                            )}
                          </AnimatePresence>
                        </motion.div>
                        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", userSelect: "none" }}>
                          I am not a robot
                        </span>
                      </div>
                      <div style={{ fontSize: 9, color: "rgba(255,255,255,0.2)", textAlign: "right", lineHeight: 1.5 }}>
                        reCAPTCHA<br />Privacy · Terms
                      </div>
                    </motion.div>

                    {/* Remember + Forgot */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.42 }}
                      style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}
                    >
                      <div
                        style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}
                        onClick={() => setRemember(!remember)}
                      >
                        <div style={{
                          width: 16, height: 16, borderRadius: 4, flexShrink: 0,
                          border: remember ? "none" : "1.5px solid rgba(255,255,255,0.18)",
                          background: remember ? "linear-gradient(135deg, #7C3AED, #A855F7)" : "transparent",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          transition: "all 0.2s",
                        }}>
                          {remember && (
                            <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                              <path d="M1 3.5L3.5 6L8 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </div>
                        <span style={{ fontSize: 12.5, color: "rgba(255,255,255,0.38)", userSelect: "none" }}>
                          Remember me
                        </span>
                      </div>
                      <Link href="/forgot-password" style={{
                        fontSize: 12.5, color: "#A78BFA", textDecoration: "none",
                        fontWeight: 500, transition: "color 0.15s",
                      }}>
                        Forgot password?
                      </Link>
                    </motion.div>

                    {/* Submit */}
                    <motion.button
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.48 }}
                      whileTap={isReady ? { scale: 0.98 } : {}}
                      onClick={handleLogin}
                      style={{
                        width: "100%", padding: "13px", borderRadius: 13, border: "none",
                        background: isReady
                          ? "linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)"
                          : "rgba(255,255,255,0.06)",
                        color: isReady ? "white" : "rgba(255,255,255,0.2)",
                        fontSize: 14, fontWeight: 700,
                        cursor: isReady ? "pointer" : "not-allowed",
                        transition: "all 0.25s",
                        boxShadow: isReady ? "0 4px 24px rgba(124,58,237,0.45)" : "none",
                        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                        marginTop: 4, position: "relative", overflow: "hidden",
                      }}
                      onMouseEnter={(e) => {
                        if (isReady) {
                          e.currentTarget.style.transform = "translateY(-2px)";
                          e.currentTarget.style.boxShadow = "0 8px 32px rgba(124,58,237,0.55)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = isReady ? "0 4px 24px rgba(124,58,237,0.45)" : "none";
                      }}
                    >
                      {isReady && (
                        <motion.div
                          animate={{ x: ["-100%", "200%"] }}
                          transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                          style={{
                            position: "absolute", inset: 0,
                            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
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
                                style={{ width: 6, height: 6, borderRadius: "50%", background: "white" }}
                              />
                            ))}
                          </motion.div>
                        ) : (
                          <motion.span key="text" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            style={{ display: "flex", alignItems: "center", gap: 7 }}>
                            Login
                            <motion.div animate={{ x: isReady ? [0, 3, 0] : 0 }}
                              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
                              <ArrowRight size={15} />
                            </motion.div>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </div>

                  {/* Footer */}
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    style={{ textAlign: "center", fontSize: 13, color: "rgba(255,255,255,0.28)", margin: "22px 0 0" }}
                  >
                    Not registered?{" "}
                    <Link href="/register" style={{
                      color: "#A78BFA", fontWeight: 600, textDecoration: "none",
                    }}>
                      Create Organization
                    </Link>
                  </motion.p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}