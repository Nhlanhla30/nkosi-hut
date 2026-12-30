"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  FlaskConical,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import { AnimatedLogo } from "@/components/ui/AnimatedLogo";

const proofPoints = [
  { icon: FlaskConical, label: "Automated tests on every build" },
  { icon: ShieldCheck, label: "Testing led by an ISTQB certified tester" },
  { icon: BadgeCheck, label: "Registered South African company" },
  { icon: Landmark, label: "CSD registered supplier" },
  { icon: Award, label: "B-BBEE Level 1" },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section className="pt-32 pb-[clamp(48px,6vw,80px)] lg:pt-40">
      <div className="mx-auto w-full max-w-[1200px] px-[clamp(20px,5vw,80px)]">
        <div className="grid grid-cols-1 items-center gap-y-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-x-16">

          {/* -- Left: copy -- */}
          <div className="max-w-[620px]">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="section-label"
            >
              Johannesburg technology partner for small businesses
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease }}
              className="mt-6 text-[clamp(2.5rem,5.4vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-ink"
            >
              Your business technology, done{" "}
              <span className="text-brand-primary">properly</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease }}
              className="mt-7 max-w-[560px] text-[clamp(1rem,1.3vw,1.125rem)] leading-[1.7] text-ink-secondary"
            >
              We check your website and systems for security gaps, set up AI
              and automation that takes repetitive work off your hands, and
              look after everything once it is running. When you need
              something new, we build it, test it and launch it.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/start"
                className="group inline-flex items-center gap-2 rounded-lg bg-brand-primary px-7 py-3.5 text-[0.95rem] font-semibold text-white transition-colors duration-200 hover:bg-brand-primary-dark"
              >
                Tell us what you need
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/#services"
                className="inline-flex items-center gap-2 rounded-lg border border-brand-primary bg-white px-7 py-3.5 text-[0.95rem] font-semibold text-brand-primary transition-colors duration-200 hover:bg-surface"
              >
                See our services
              </Link>
            </motion.div>

            {/* Proof row */}
            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
              className="mt-12 flex flex-col gap-3 border-t border-line pt-7 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3"
            >
              {proofPoints.map((point) => (
                <li
                  key={point.label}
                  className="flex items-center gap-2.5 text-[0.875rem] text-ink-secondary"
                >
                  <point.icon
                    size={16}
                    className="shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  {point.label}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* -- Right: the mark drawing itself into a delivery pipeline -- */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease }}
            className="order-last flex justify-center lg:justify-end"
          >
            <AnimatedLogo className="w-full max-w-[290px] sm:max-w-[360px] lg:max-w-[420px]" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
