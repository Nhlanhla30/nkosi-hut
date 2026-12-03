"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/lib/constants";
import {
  WebCircuit,
  MobileCircuit,
  TestCircuit,
  CloudCircuit,
  DesignCircuit,
  SecurityCircuit,
} from "@/components/sections/ServiceCircuits";

const circuitMap = {
  "01": WebCircuit,
  "02": MobileCircuit,
  "03": TestCircuit,
  "04": CloudCircuit,
  "05": DesignCircuit,
  "06": SecurityCircuit,
};

export function Services() {
  return (
    <section id="services" className="bg-surface py-[clamp(64px,9vw,104px)]">
      <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">

        {/* -- Section header -- */}
        <Reveal>
          <div className="mb-[clamp(40px,5vw,64px)] max-w-[640px]">
            <span className="section-label">What we do</span>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)] font-bold leading-tight tracking-tight text-ink">
              Everything your software needs, from design to deployment
            </h2>
            <p className="mt-5 text-[1rem] leading-relaxed text-ink-secondary">
              We design, build, test and ship digital products for South
              African businesses, and we keep them running after launch.
            </p>
          </div>
        </Reveal>

        {/* -- Cards grid -- */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Circuit = circuitMap[service.number as keyof typeof circuitMap];

            return (
              <Reveal key={service.number} delay={i * 0.06} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_14px_36px_rgba(16,32,26,0.08)]">
                  {/* Circuit graphic. Capped so the wide two-column cards at
                      the tablet breakpoint do not scale the artwork up out of
                      proportion. */}
                  <div className="px-6 pt-8 pb-6">
                    <div className="mx-auto w-full max-w-[400px]">
                      <Circuit />
                    </div>
                  </div>

                  {/* Separator */}
                  <div className="mx-8 h-px bg-line" />

                  {/* Text content */}
                  <div className="relative z-10 flex flex-1 flex-col px-8 pt-6 pb-9">
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-ink-secondary">
                      {service.number}
                    </span>

                    <h3 className="mt-3 text-[1.2rem] font-semibold leading-snug tracking-tight text-ink">
                      {service.title}
                    </h3>

                    <p className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-ink-secondary">
                      {service.description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-1.5">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-[0.7rem] text-brand-primary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Stretched link: the after pseudo-element covers the
                        whole card, so the card is the click target while the
                        accessible name stays short and names the service. */}
                    <Link
                      href={`/services/${service.slug}`}
                      aria-label={`${service.title}: learn more`}
                      className="mt-7 inline-flex items-center gap-1.5 self-start text-[0.875rem] font-semibold text-brand-primary after:absolute after:inset-0 after:content-['']"
                    >
                      Learn more
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
