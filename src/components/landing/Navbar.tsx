"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { User } from "lucide-react";
import { useRouter } from "next/navigation";

export function Navbar() {
  const router = useRouter();

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about-us" },
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Blogs", href: "#blogs" },
    { label: "Contact", href: "#contact" },
  ];

  const navStyle = {
    background: "rgba(255,255,255,0.92)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    borderRadius: "999px",
    boxShadow:
      "0 0 0 1.5px rgba(249,115,22,0.20), 0 0 28px 4px rgba(249,115,22,0.09), 0 4px 24px 0 rgba(0,0,0,0.06)",
  };

  const gradientRingStyle = {
    position: "absolute" as const,
    inset: -1.5,
    borderRadius: "999px",
    padding: "1.5px",
    background:
      "linear-gradient(120deg, rgba(251,100,20,0.55) 0%, rgba(255,180,80,0.22) 50%, rgba(251,100,20,0.50) 100%)",
    WebkitMask:
      "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
    WebkitMaskComposite: "xor" as const,
    maskComposite: "exclude" as const,
    pointerEvents: "none" as const,
    zIndex: 1,
  };

  const outerGlowStyle = {
    position: "absolute" as const,
    inset: -6,
    borderRadius: "999px",
    background:
      "linear-gradient(120deg, rgba(251,100,20,0.07) 0%, rgba(255,180,80,0.03) 50%, rgba(251,100,20,0.07) 100%)",
    pointerEvents: "none" as const,
    zIndex: 0,
    filter: "blur(6px)",
  };

  const dividerStyle = {
    width: 1,
    height: 20,
    flexShrink: 0,
    background:
      "linear-gradient(180deg, transparent, rgba(251,146,60,0.40), transparent)",
  };

  return (
    <div className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4">
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-[760px]"
        style={navStyle}
      >
        {/* Outer glow */}
        <span aria-hidden="true" style={outerGlowStyle} />

        <nav>
          {/* Gradient border ring */}
          <span aria-hidden="true" style={gradientRingStyle} />

          <div className="flex h-[58px] items-center px-5 gap-3">

            {/* Logo */}
            <div className="flex shrink-0 items-center">
              <Image
                src="/logo2.png"
                alt="Skitec Logo"
                width={110}
                height={44}
                className="w-auto object-contain"
                style={{ height: 34 }}
              />
            </div>

            {/* Divider */}
            <span style={dividerStyle} />

            {/* Nav Links */}
            <div className="flex flex-1 items-center justify-center gap-0.5">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group relative rounded-full px-3 py-1.5 text-[12.5px] font-medium text-neutral-500 transition-colors duration-200 hover:text-orange-500"
                >
                  <span className="absolute inset-0 rounded-full bg-orange-50 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                  <span className="relative">{item.label}</span>
                </Link>
              ))}
            </div>

            {/* Divider */}
            <span style={dividerStyle} />

            {/* Profile Icon */}
            <button
              onClick={() => router.push('/login')}
              aria-label="Profile"
              className="group flex shrink-0 items-center justify-center w-9 h-9 rounded-full bg-orange-50 border border-orange-100 transition-all duration-200 hover:bg-orange-100 hover:border-orange-300 hover:shadow-md hover:shadow-orange-100"
            >
              <User
                size={16}
                className="text-orange-400 transition-colors duration-200 group-hover:text-orange-500"
              />
            </button>

          </div>
        </nav>
      </motion.div>
    </div>
  );
}

