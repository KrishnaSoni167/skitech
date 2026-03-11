"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, ArrowRight, BarChart3, Wrench, Shield, ChevronLeft, Building2 } from "lucide-react";

type Role = "manager" | "staff" | "admin";

const roles: Role[] = ["manager", "staff", "admin"];

const roleConfig = {
  manager: { label: "Manager", desc: "Manage properties, analytics, and reports", icon: BarChart3 },
  staff: { label: "Staff", desc: "Handle daily operations and property tasks", icon: Wrench },
  admin: { label: "Admin", desc: "Manage organization and system settings", icon: Shield },
};

const orbs = [
  { w: 600, h: 600, top: "-20%", left: "-10%", color: "rgba(124,58,237,0.15)", dur: 10 },
  { w: 500, h: 500, top: "50%", right: "-10%", color: "rgba(99,102,241,0.12)", dur: 13 },
  { w: 400, h: 400, bottom: "-15%", left: "30%", color: "rgba(167,139,250,0.10)", dur: 9 },
  { w: 300, h: 300, top: "20%", right: "20%", color: "rgba(196,130,252,0.08)", dur: 11 },
];

function AnimatedOrbs() {
  return (
    <>
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: orb.dur, repeat: Infinity, ease: "easeInOut", delay: i * 1.5 }}
          className="absolute rounded-full pointer-events-none z-0"
          style={{
            width: orb.w,
            height: orb.h,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: "blur(40px)",
            top: orb.top,
            left: orb.left,
            right: orb.right,
            bottom: orb.bottom,
          }}
        />
      ))}
    </>
  );
}

function StarGrid() {
  return (
    <div
      className="absolute inset-0 z-0 pointer-events-none"
      style={{
        backgroundImage: "radial-gradient(rgba(167,139,250,0.15) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    />
  );
}

function FloatingParticles() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <>
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 600 }}
          animate={{
            opacity: [0, 0.5, 0],
            y: [600 + Math.random() * 200, -100],
            x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
          }}
          transition={{ duration: 10 + Math.random() * 8, repeat: Infinity, delay: Math.random() * 10, ease: "linear" }}
          className="absolute rounded-full pointer-events-none z-0"
          style={{
            width: Math.random() * 3 + 1,
            height: Math.random() * 3 + 1,
            background: `rgba(${Math.random() > 0.5 ? "167,139,250" : "124,58,237"},0.6)`,
          }}
        />
      ))}
    </>
  );
}

function Logo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="absolute top-7 left-9 flex items-center gap-2.5 z-10"
    >
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-purple-500 flex items-center justify-center shadow-lg shadow-violet-500/50">
        <Building2 size={18} className="text-white" />
      </div>
      <span className="text-lg font-extrabold text-white tracking-tight">
        Ski<span className="text-purple-300">Tech</span>
      </span>
    </motion.div>
  );
}

function StepIndicator({ step }: { step: "role" | "form" }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="absolute top-9 right-9 flex items-center gap-2 z-10"
    >
      {(["role", "form"] as const).map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <div
            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
              step === s || (s === "role" && step === "form")
                ? "bg-gradient-to-br from-violet-600 to-purple-500 shadow-lg shadow-violet-500/50"
                : "bg-white/8 border border-purple-300/30"
            }`}
          >
            {i + 1}
          </div>
          {i === 0 && (
            <div
              className="w-8 h-0.5 transition-all duration-400"
              style={{ background: step === "form" ? "rgba(167,139,250,0.6)" : "rgba(255,255,255,0.1)" }}
            />
          )}
        </div>
      ))}
    </motion.div>
  );
}

function RoleCard({
  role,
  isHovered,
  onClick,
  onHover,
  delay,
}: {
  role: Role;
  isHovered: boolean;
  onClick: () => void;
  onHover: (hovered: boolean) => void;
  delay: number;
}) {
  const config = roleConfig[role];
  const Icon = config.icon;

  return (
    <motion.button
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      className={`relative overflow-hidden rounded-2xl p-9 text-left transition-all duration-250 backdrop-blur-xl ${
        isHovered
          ? "bg-white/8 border border-violet-600/60 shadow-2xl shadow-black/30"
          : "bg-white/4 border border-white/8 shadow-lg shadow-black/20"
      }`}
    >
      {isHovered && (
        <motion.div
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 1, repeat: Infinity, repeatDelay: 0.5 }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-300/6 to-transparent pointer-events-none"
        />
      )}

      <div
        className={`w-13 h-13 rounded-xl flex items-center justify-center mb-5 transition-all duration-250 ${
          isHovered ? "bg-gradient-to-br from-violet-600 to-purple-500" : "bg-white/6"
        }`}
        style={{ boxShadow: isHovered ? "0 8px 24px rgba(124,58,237,0.4)" : "none" }}
      >
        <Icon size={22} className={isHovered ? "text-white" : "text-purple-300/70"} />
      </div>

      <h3 className="text-lg font-bold text-white mb-2">{config.label}</h3>
      <p className="text-sm text-white/40 leading-relaxed mb-5">{config.desc}</p>

      <div className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${
        isHovered ? "text-purple-300" : "text-white/25"
      }`}>
        Continue
        <motion.div animate={{ x: isHovered ? 4 : 0 }}>
          <ArrowRight size={13} />
        </motion.div>
      </div>
    </motion.button>
  );
}

function RoleSelection({
  onSelect,
}: {
  onSelect: (role: Role) => void;
}) {
  const [hoveredRole, setHoveredRole] = useState<Role | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-1.5 bg-violet-600/15 border border-violet-600/30 rounded-full px-3.5 py-1.5 mb-5"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-purple-300" />
          <span className="text-xs text-purple-300 font-semibold tracking-wide">
            PROPERTY MANAGEMENT PLATFORM
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl font-extrabold text-white tracking-tight mb-3"
        >
          Who are you{" "}
          <span className="bg-gradient-to-r from-violet-600 to-purple-400 bg-clip-text text-transparent">
            signing in
          </span> as?
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-sm text-white/45"
        >
          Select your role to access the right workspace
        </motion.p>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {roles.map((role, i) => (
          <RoleCard
            key={role}
            role={role}
            isHovered={hoveredRole === role}
            onClick={() => onSelect(role)}
            onHover={(hovered) => setHoveredRole(hovered ? role : null)}
            delay={0.3 + i * 0.1}
          />
        ))}
      </div>
    </motion.div>
  );
}

function LoginForm({
  role,
  onBack,
}: {
  role: Role;
  onBack: () => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [captcha, setCaptcha] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const config = roleConfig[role];
  const Icon = config.icon;
  const isReady = email && password && captcha;

  const handleLogin = () => {
    if (!isReady) return;
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2200);
  };

  const gradients = {
    manager: "from-violet-600 to-purple-500",
    staff: "from-indigo-500 to-indigo-400",
    admin: "from-purple-500 to-purple-400",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="flex justify-center"
    >
      <div className="w-full max-w-md">
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          onClick={onBack}
          className="flex items-center gap-1.5 bg-transparent border-none cursor-pointer text-white/40 text-sm font-medium mb-6 transition-colors hover:text-purple-300"
        >
          <ChevronLeft size={14} /> Back to role selection
        </motion.button>

        <div className="relative overflow-hidden rounded-2xl bg-white/4 backdrop-blur-xl border border-white/8 p-10 shadow-2xl shadow-black/40">
          <motion.div
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
            className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-600/80 to-transparent"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-1.5 bg-violet-600/15 border border-violet-600/35 rounded-full px-3 py-1.5 pl-2 mb-6"
          >
            <div className={`w-[22px] h-[22px] rounded-md flex items-center justify-center bg-gradient-to-br ${gradients[role]}`}>
              <Icon size={12} className="text-white" />
            </div>
            <span className="text-xs text-purple-300 font-semibold">{config.label}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 2 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-7"
          >
            <h2 className="text-2xl font-extrabold text-white mb-1.5">Welcome back to SkiTech</h2>
            <p className="text-sm text-white/38">Sign in to manage your properties</p>
          </motion.div>

          <div className="flex flex-col gap-3.5">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <label className="text-xs font-bold text-white/45 block mb-1.5 tracking-wide uppercase">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setActiveField("email")}
                onBlur={() => setActiveField(null)}
                placeholder="you@skitec.io"
                className={`w-full px-3.5 py-3 rounded-xl text-sm text-white bg-white/4 border outline-none transition-all ${
                  activeField === "email"
                    ? "border-violet-600/70 bg-violet-600/8 shadow-[0_0_0_3px_rgba(124,58,237,0.15)]"
                    : "border-white/8"
                }`}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.28 }}
            >
              <label className="text-xs font-bold text-white/45 block mb-1.5 tracking-wide uppercase">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setActiveField("password")}
                  onBlur={() => setActiveField(null)}
                  placeholder="••••••••"
                  className={`w-full px-3.5 py-3 rounded-xl text-sm text-white bg-white/4 border outline-none transition-all ${
                    activeField === "password"
                      ? "border-violet-600/70 bg-violet-600/8 shadow-[0_0_0_3px_rgba(124,58,237,0.15)]"
                      : "border-white/8"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 transition-colors hover:text-purple-300"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.36 }}
              onClick={() => setCaptcha(!captcha)}
              className={`rounded-xl p-3 flex items-center justify-between cursor-pointer transition-all ${
                captcha
                  ? "border border-violet-600/60 bg-violet-600/8 shadow-[0_0_0_3px_rgba(124,58,237,0.12)]"
                  : "border border-white/8 bg-white/3"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-5 h-[17px] rounded-md flex items-center justify-center transition-all ${
                    captcha
                      ? "bg-gradient-to-br from-violet-600 to-purple-500 shadow-lg shadow-violet-500/60"
                      : "border border-white/20"
                  }`}
                >
                  {captcha && (
                    <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                      <path d="M1 4.5L4 7.5L10 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-white/55 select-none">I am not a robot</span>
              </div>
              <div className="text-[9px] text-white/20 text-right leading-relaxed">
                reCAPTCHA<br />Privacy · Terms
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.42 }}
              className="flex items-center justify-between"
            >
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => setRemember(!remember)}
              >
                <div
                  className={`w-4 h-4 rounded flex items-center justify-center transition-all ${
                    remember ? "bg-gradient-to-br from-violet-600 to-purple-500" : "border border-white/18"
                  }`}
                >
                  {remember && (
                    <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                      <path d="M1 3.5L3.5 6L8 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-white/38 select-none">Remember me</span>
              </div>
              <Link href="/forgot-password" className="text-sm text-purple-300 font-medium transition-colors hover:text-purple-200">
                Forgot password?
              </Link>
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48 }}
              whileTap={isReady ? { scale: 0.98 } : {}}
              onClick={handleLogin}
              disabled={!isReady || isLoading}
              className={`w-full py-3.5 rounded-xl border-none font-bold text-sm flex items-center justify-center gap-2 mt-1 transition-all ${
                isReady
                  ? "bg-gradient-to-r from-violet-600 to-purple-500 text-white cursor-pointer shadow-lg shadow-violet-500/45 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-500/55"
                  : "bg-white/6 text-white/20 cursor-not-allowed"
              }`}
            >
              {isReady && (
                <motion.div
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none"
                />
              )}
              {isLoading ? (
                <div className="flex gap-1.25 items-center">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      className="w-1.5 h-1.5 rounded-full bg-white"
                    />
                  ))}
                </div>
              ) : (
                <span className="flex items-center gap-1.75">
                  Login
                  <motion.div animate={{ x: isReady ? [0, 3, 0] : 0 }}>
                    <ArrowRight size={15} />
                  </motion.div>
                </span>
              )}
            </motion.button>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center text-sm text-white/28 mt-5"
          >
            Not registered?{" "}
            <Link href="/register" className="text-purple-300 font-semibold transition-colors hover:text-purple-200">
              Create Organization
            </Link>
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}

export default function LoginPage() {
  const [step, setStep] = useState<"role" | "form">("role");
  const [role, setRole] = useState<Role | null>(null);

  const handleRoleSelect = (r: Role) => {
    setRole(r);
    setTimeout(() => setStep("form"), 180);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/building.png')" }}
      />
      <Logo />
      <StepIndicator step={step} />

      <div className="relative z-10 w-full max-w-4xl px-5">
        <AnimatePresence mode="wait">
          {step === "role" && (
            <RoleSelection key="role" onSelect={handleRoleSelect} />
          )}
          {step === "form" && role && (
            <LoginForm key="form" role={role} onBack={() => setStep("role")} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
