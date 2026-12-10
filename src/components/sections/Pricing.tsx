"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import {
  pricing,
  pricingNote,
  pricingFinePrint,
  pricingProcurementNote,
} from "@/lib/constants";

// Three equal cards in the same light card style as the service cards.
// No "most popular" badge and no tier is visually promoted: every figure is
// a starting price, and the real number comes from a quote.
export function Pricing() {
  return (
    <section id="pricing" className="py-[clamp(64px,9vw,104px)]">
      <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">

        <Reveal>
          <div className="mb-[clamp(40px,5vw,64px)] max-w-[640px]">
            <span className="section-label">Pricing</span>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)] font-bold leading-tight tracking-tight text-ink">
              Clear starting prices
            </h2>
            <p className="mt-5 text-[1rem] leading-relaxed text-ink-secondary">
              Every project gets a fixed quote before work starts. A 50%
              deposit begins the work and the balance is due at launch.
            </p>
            <p className="mt-4 text-[1rem] leading-relaxed text-ink-secondary">
              Starting prices are for small-business projects. Larger,
              multi-phase or public-sector projects are quoted on scope.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pricing.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.08} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_14px_36px_rgba(16,32,26,0.08)]">
                <h3 className="text-[1.05rem] font-semibold leading-snug tracking-tight text-ink">
                  {tier.name}
                </h3>

                <p className="mt-3 text-[clamp(1.6rem,2.6vw,2rem)] font-bold leading-none tracking-tight text-ink">
                  {tier.price}
                </p>

                <ul className="mt-7 flex flex-1 flex-col gap-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-brand-primary"
                        aria-hidden="true"
                      />
                      <span className="text-[0.9375rem] leading-relaxed text-ink-secondary">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={tier.ctaHref}
                  className="group mt-8 inline-flex w-full items-center justify-center rounded-lg border border-brand-primary bg-white px-6 py-3 text-[0.9375rem] font-semibold text-brand-primary transition-colors duration-200 hover:bg-surface"
                >
                  {tier.ctaLabel}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 border-t border-line pt-7">
            <p className="text-[0.9375rem] leading-relaxed text-ink-secondary">
              {pricingNote}
            </p>
            <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-ink-secondary">
              {pricingFinePrint}
            </p>
            <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-ink-secondary">
              {pricingProcurementNote}
            </p>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
