"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { pricingPlans } from "@/lib/landingData";
import { staggerContainer, fadeInUp } from "@/lib/animationVariants";
import { Reveal } from "./Reveal";

export function Pricing() {
  return (
    <section id="pricing" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6">
        <Reveal className="text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            Pricing
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight lg:text-[42px]">
            Our Flexible{" "}
            <span className="text-accent">Pricing Plans</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-muted">
            Start with a 14-day free trial. No credit card required.
          </p>
        </Reveal>

        <motion.div
          className="mx-auto mt-14 grid max-w-3xl gap-6 md:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {pricingPlans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={fadeInUp}
              whileHover={{ y: -6 }}
              className={
                plan.popular
                  ? "rounded-[21px] bg-gradient-to-r from-teal to-accent p-[1.5px]"
                  : ""
              }
            >
              <div
                className={`flex h-full flex-col rounded-[20px] bg-white p-9 ${
                  !plan.popular ? "border border-[#eee]" : ""
                }`}
              >
                {plan.popular && (
                  <span className="mb-4 inline-block self-start rounded-full bg-accent-light px-3 py-1 text-xs font-semibold text-accent">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted">{plan.desc}</p>
                <div className="mt-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-sm text-muted">/month</span>
                </div>
                <Link
                  href="/dashboard"
                  className={`mt-6 block w-full rounded-full py-3 text-center text-sm font-medium transition-all hover:scale-[1.02] ${
                    plan.popular
                      ? "bg-accent text-white shadow-lg shadow-accent/20 hover:bg-[#ff7f24]"
                      : "border border-border text-foreground hover:bg-accent-light"
                  }`}
                >
                  Get Started
                </Link>
                <ul className="mt-8 space-y-3">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2.5 text-sm text-muted"
                    >
                      <Check
                        className="h-4 w-4 shrink-0 text-accent"
                        strokeWidth={2}
                      />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
