"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

// Prominent without a second high-contrast block: this sits on the surface
// tone, not a dark or green band, so the green CTA stays the only one.
const checks = [
  "Security headers and HTTPS setup",
  "Exposed secrets and API keys",
  "Login, permissions and database access rules",
  "Outdated packages with known vulnerabilities",
  "Rate limiting and spam protection on forms",
  "Backups and recovery",
];

// One audit product, named as it is everywhere else on the site.
const prices = [
  { label: "Website audit", price: "from R2,500", note: "includes security checks" },
  { label: "App security review", price: "from R4,500" },
];

export function SecurityReview() {
  return (
    <section
      id="security"
      className="border-t border-line bg-surface py-[clamp(64px,9vw,104px)]"
    >
      <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">

        <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)]">

          {/* -- Left: the pitch -- */}
          <Reveal>
            <div className="max-w-[560px]">
              <span className="section-label">Security reviews</span>
              <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)] font-bold leading-tight tracking-tight text-ink">
                Built your app with AI? Make sure it is safe to launch.
              </h2>
              <p className="mt-5 text-[1rem] leading-relaxed text-ink-secondary">
                AI tools make building fast, but they often leave the door
                open: API keys exposed in the browser, database rules anyone
                can read, and logins with no protection against abuse. We check
                your site or app for the common security gaps, give you a
                written report, and can fix what we find.
              </p>
              <Link
                href="/contact?service=security-review"
                className="group mt-9 inline-flex items-center gap-2 rounded-lg bg-brand-primary px-7 py-3.5 text-[0.95rem] font-semibold text-white transition-colors duration-200 hover:bg-brand-primary-dark"
              >
                Request a security review
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>

          {/* -- Right: what we check, with the two starting prices -- */}
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-line bg-white p-8">
              <h3 className="text-[1.05rem] font-semibold leading-snug tracking-tight text-ink">
                What we check
              </h3>

              <ul className="mt-6 flex flex-col gap-3">
                {checks.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      size={16}
                      className="mt-0.5 shrink-0 text-brand-primary"
                      aria-hidden="true"
                    />
                    <span className="text-[0.9375rem] leading-relaxed text-ink-secondary">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-4 border-t border-line pt-7">
                {prices.map((item) => (
                  <div key={item.label}>
                    <p className="text-[1.25rem] font-bold leading-tight tracking-tight text-ink">
                      {item.label} {item.price}
                    </p>
                    {item.note && (
                      <p className="mt-1 text-[0.875rem] leading-relaxed text-ink-secondary">
                        {item.note}
                      </p>
                    )}
                  </div>
                ))}
                <p className="text-[0.875rem] leading-relaxed text-ink-secondary">
                  Fixes are quoted separately.
                </p>
              </div>
            </div>
          </Reveal>

        </div>

        {/* -- Scope and limits, stated plainly rather than buried -- */}
        <Reveal delay={0.15}>
          <p className="mt-10 max-w-[80ch] border-t border-line pt-7 text-[0.8125rem] leading-relaxed text-ink-secondary">
            We only test systems you own or are authorised to have tested, with
            written permission. A security review reduces common risks; it is
            not a guarantee or a substitute for a full penetration test.
          </p>
        </Reveal>

      </div>
    </section>
  );
}
