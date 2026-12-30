"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import {
  pricingGroups,
  pricingNote,
  pricingFinePrint,
  pricingProcurementNote,
} from "@/lib/constants";

// Grouped the same way the services are, and as hairline rows rather than a
// wall of cards: fifteen starting prices as cards is a scrolling exercise,
// and a visitor comparing two of them wants them on adjacent lines. Groups
// rather than tabs, because tabs hide two thirds of the prices behind a tap
// on the phone, which is where most of this is read.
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

        <div className="flex flex-col gap-6">
          {pricingGroups.map((group, groupIndex) => (
            <Reveal key={group.id} delay={groupIndex * 0.06}>
              <div className="overflow-hidden rounded-2xl border border-line bg-white">
                <h3 className="border-b border-line bg-surface px-[clamp(20px,3vw,32px)] py-5 text-[1.05rem] font-semibold leading-snug tracking-tight text-ink">
                  {group.title}
                </h3>

                <ul>
                  {group.tiers.map((tier) => (
                    <li
                      key={tier.name}
                      className="border-b border-line last:border-b-0"
                    >
                      <Link
                        href={tier.href}
                        aria-label={`Request a quote for ${tier.name}`}
                        className="group/tier flex flex-col gap-x-8 gap-y-3 px-[clamp(20px,3vw,32px)] py-6 transition-colors duration-200 hover:bg-surface sm:flex-row sm:items-baseline sm:justify-between"
                      >
                        <span className="sm:max-w-[62ch]">
                          <span className="block text-[1rem] font-semibold leading-snug tracking-tight text-ink">
                            {tier.name}
                          </span>
                          <span className="mt-2 block text-[0.9375rem] leading-relaxed text-ink-secondary">
                            {tier.line}
                          </span>
                        </span>

                        <span className="flex shrink-0 items-baseline gap-3 sm:flex-col sm:items-end sm:gap-1.5">
                          <span className="text-[1.125rem] font-bold leading-none tracking-tight text-ink">
                            {tier.price}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-brand-primary">
                            Request a quote
                            <ArrowRight
                              size={14}
                              aria-hidden="true"
                              className="transition-transform duration-200 group-hover/tier:translate-x-1"
                            />
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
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
