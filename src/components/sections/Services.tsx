"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { RailLine, RailNode } from "@/components/sections/DeliveryRail";
import {
  serviceGroups,
  servicesNotSureLine,
  softwareTeamServices,
} from "@/lib/constants";
import {
  WebCircuit,
  TestCircuit,
  CloudCircuit,
  SecurityCircuit,
  AutomationCircuit,
  CareCircuit,
} from "@/components/sections/ServiceCircuits";

// Keyed by name rather than position: these are four groups, not a sequence,
// and a numeric key was the last thing holding "01" to "06" in the markup.
const circuitMap: Record<string, () => React.JSX.Element> = {
  web: WebCircuit,
  test: TestCircuit,
  cloud: CloudCircuit,
  security: SecurityCircuit,
  automation: AutomationCircuit,
  care: CareCircuit,
};

// One band per group. The flagship keeps the full circuit card; the rest of
// the group hangs off the brand rail beneath it, which is what stops eleven
// services reading as a grid of identical boxes.
function Band({
  group,
  index,
}: {
  group: (typeof serviceGroups)[number];
  index: number;
}) {
  const Circuit = circuitMap[group.flagship.circuit];

  return (
    <div className="grid gap-y-8 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-x-16">
      {/* -- Group heading and promise -- */}
      <Reveal>
        <div className="lg:sticky lg:top-28">
          <h3 className="text-[clamp(1.5rem,2.6vw,1.875rem)] font-bold leading-tight tracking-tight text-ink">
            {group.title}
          </h3>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-secondary">
            {group.promise}
          </p>
        </div>
      </Reveal>

      <div>
        {/* -- Flagship: the full card, circuit and all -- */}
        <Reveal delay={index === 0 ? 0 : 0.05}>
          <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_14px_36px_rgba(16,32,26,0.08)]">
            <div className="px-6 pt-8 pb-6">
              <div className="mx-auto w-full max-w-[400px]">
                <Circuit />
              </div>
            </div>

            <div className="mx-8 h-px bg-line" />

            <div className="relative z-10 flex flex-1 flex-col px-8 pt-7 pb-9">
              <h4 className="text-[1.2rem] font-semibold leading-snug tracking-tight text-ink">
                {group.flagship.title}
              </h4>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-secondary">
                {group.flagship.description}
              </p>
              <p className="mt-5 font-mono text-[0.8125rem] text-brand-primary">
                {group.flagship.price}
              </p>

              {/* Stretched link, so the whole card is the click target while
                  the accessible name still says which service it opens. */}
              <Link
                href={group.flagship.href}
                aria-label={`${group.flagship.title}: learn more`}
                className="mt-6 inline-flex items-center gap-1.5 self-start text-[0.875rem] font-semibold text-brand-primary after:absolute after:inset-0 after:content-['']"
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

        {/* -- The rest of the group, on the rail -- */}
        {group.also.length > 0 && (
          <Reveal delay={0.1}>
            <ul className="relative mt-8 pt-1">
              <RailLine />
              {group.also.map((entry) => (
                <li key={entry.title} className="relative pb-7 pl-9 last:pb-0">
                  <RailNode filled className="top-[11px]" />
                  <Link href={entry.href} className="group/row block">
                    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-[1.0625rem] font-semibold leading-snug tracking-tight text-ink">
                        {entry.title}
                      </span>
                      <span className="font-mono text-[0.75rem] text-brand-primary">
                        {entry.price}
                      </span>
                    </span>
                    <span className="mt-2 block max-w-[62ch] text-[0.9375rem] leading-relaxed text-ink-secondary">
                      {entry.description}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-brand-primary">
                      Learn more
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-200 group-hover/row:translate-x-1"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-surface py-[clamp(64px,9vw,104px)]">
      <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">

        {/* -- Section header -- */}
        <Reveal>
          <div className="mb-[clamp(40px,5vw,64px)] max-w-[640px]">
            <span className="section-label">What we do</span>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)] font-bold leading-tight tracking-tight text-ink">
              Four ways we look after your technology
            </h2>
            <p className="mt-5 text-[1rem] leading-relaxed text-ink-secondary">
              Most of our work is keeping businesses safe, saving them time,
              and making sure the technology they already rely on keeps
              working. We also build new websites and apps when you need them.
            </p>
          </div>
        </Reveal>

        {/* -- The four bands -- */}
        <div
          data-service-groups
          className="flex flex-col gap-[clamp(56px,8vw,88px)]"
        >
          {serviceGroups.map((group, i) => (
            <Band key={group.id} group={group} index={i} />
          ))}
        </div>

        {/* -- The quieter row, for companies that already have developers -- */}
        <Reveal>
          <div className="mt-[clamp(56px,8vw,88px)] border-t border-line pt-10">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-secondary">
              For software teams
            </h3>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-secondary">
              For companies that already have developers.
            </p>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {softwareTeamServices.map((service) => (
                <Link
                  key={service.title}
                  href={service.href}
                  className="group/team flex items-baseline justify-between gap-5 rounded-xl border border-line bg-white px-6 py-5 transition-colors duration-200 hover:border-line-strong"
                >
                  <span>
                    <span className="block text-[1rem] font-semibold leading-snug tracking-tight text-ink">
                      {service.title}
                    </span>
                    <span className="mt-1.5 block text-[0.875rem] leading-relaxed text-ink-secondary">
                      {service.description}
                    </span>
                  </span>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-brand-primary transition-transform duration-200 group-hover/team:translate-x-1"
                  />
                </Link>
              ))}
            </div>
          </div>
        </Reveal>

        {/* -- The way in for anyone who cannot place themselves above -- */}
        <Reveal>
          <div className="mt-12 border-t border-line pt-8">
            <p className="max-w-[62ch] text-[1rem] leading-relaxed text-ink">
              {servicesNotSureLine}
            </p>
            <Link
              href="/start"
              className="group/ask mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand-primary"
            >
              Tell us what you need
              <ArrowRight
                size={14}
                className="transition-transform duration-200 group-hover/ask:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
