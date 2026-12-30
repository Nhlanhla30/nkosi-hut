"use client";

import Link from "next/link";
import {
  ArrowRight,
  FileText,
  FlaskConical,
  GitBranch,
  KeyRound,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { siteConfig, credentials } from "@/lib/constants";
import { serviceGroups } from "@/lib/constants";

// Principles describe how the studio actually works, and each one is
// something a client can hold us to on their own project. No invented
// statistics, client counts, years in business or turnaround times.
const principles = [
  {
    icon: FileText,
    title: "A fixed quote from a written brief",
    description:
      "You send a written brief and we come back with a fixed price before any work starts. A 50% deposit begins the work and the balance is due at launch, so there is no open ended bill at the end.",
  },
  {
    icon: FlaskConical,
    title: "Automated testing on every build",
    description:
      "Quality engineering is the work this studio is built around, not a stage bolted on at the end. Automated tests ship with what we build, and we can add test coverage to software you already have.",
  },
  {
    icon: GitBranch,
    title: "Deployment through CI/CD",
    description:
      "Every update goes live through a pipeline that runs the tests first. No manual uploads, no files dragged onto a server, and no change reaching your customers without being checked.",
  },
  {
    icon: KeyRound,
    title: "Your domains, code and accounts stay yours",
    description:
      "Domains, hosting and third party services are registered in your name and billed at cost. The code we write for you is yours, so you are never locked in to keep working with us.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-32 pb-[clamp(48px,6vw,72px)]">

      {/* ---- Page hero ---- */}
      <section className="mb-[clamp(64px,9vw,104px)]">
        <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">
          <Reveal>
            <div className="max-w-[720px]">
              <span className="section-label">About Nkosi Hut</span>
              <h1 className="mt-5 text-[clamp(2.4rem,5vw,3.5rem)] font-bold leading-tight tracking-tight text-ink">
                A Johannesburg technology partner for small businesses
              </h1>
              <p className="mt-6 text-[1.0625rem] leading-relaxed text-ink-secondary">
                Most small businesses run on technology nobody is really
                looking after. The website has not been updated in a year, the
                logins are shared, the backups have never been tested, and the
                same jobs get done by hand every week. We take that on.
              </p>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-secondary">
                Nkosi Hut secures, automates and looks after the technology
                your business runs on, and builds new websites and apps when
                you need them. Quality engineering is built into how we work
                rather than added at the end, which is the difference between
                software that looks finished and software that keeps working.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- How we work ---- */}
      <section className="mb-[clamp(64px,9vw,104px)]">
        <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">
          <Reveal>
            <div className="mb-[clamp(40px,5vw,64px)] max-w-[640px]">
              <span className="section-label">How we work</span>
              <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)] font-bold leading-tight tracking-tight text-ink">
                Four things you can hold us to
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {principles.map((principle, i) => (
              <Reveal key={principle.title} delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-8 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[0_10px_28px_rgba(16,32,26,0.07)]">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-surface">
                    <principle.icon size={22} className="text-brand-primary" />
                  </div>
                  <h3 className="mb-2.5 text-[1.05rem] font-semibold leading-snug text-ink">
                    {principle.title}
                  </h3>
                  <p className="text-[0.9375rem] leading-relaxed text-ink-secondary">
                    {principle.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- What we do. The live services, nothing beyond them. ---- */}
      <section className="mb-[clamp(64px,9vw,104px)]">
        <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">
          <Reveal>
            <div className="mb-[clamp(40px,5vw,64px)] max-w-[640px]">
              <span className="section-label">What we do</span>
              <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)] font-bold leading-tight tracking-tight text-ink">
                Four ways we look after your technology
              </h2>
              <p className="mt-5 text-[1rem] leading-relaxed text-ink-secondary">
                Protecting what you have, saving you time, keeping it all
                running, and building new things when you need them.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {serviceGroups.map((group, i) => (
              <Reveal key={group.id} delay={i * 0.06} className="h-full">
                <Link
                  href={group.flagship.href}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_14px_36px_rgba(16,32,26,0.08)]"
                >
                  <h3 className="text-[1.05rem] font-semibold leading-snug tracking-tight text-ink">
                    {group.title}
                  </h3>
                  <p className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-ink-secondary">
                    {group.promise}
                  </p>
                  <span className="mt-7 inline-flex items-center gap-1.5 self-start text-[0.875rem] font-semibold text-brand-primary">
                    Learn more
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Credentials ---- */}
      <section className="mb-[clamp(64px,9vw,104px)]">
        <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">
          <Reveal>
            <div className="rounded-2xl border border-line bg-surface p-[clamp(32px,5vw,56px)]">
              <span className="section-label">Credentials</span>

              <dl className="mt-8 grid gap-8 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.2em] text-ink-secondary">
                    Certifications
                  </dt>
                  {/* Driven off the credentials array, so another
                      certification is one entry away from appearing here. */}
                  <dd className="mt-2.5 flex flex-col gap-1.5">
                    {credentials.map((credential) => (
                      <span
                        key={credential}
                        className="text-[1rem] font-semibold leading-snug text-ink"
                      >
                        {credential}
                      </span>
                    ))}
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.2em] text-ink-secondary">
                    Registered company
                  </dt>
                  <dd className="mt-2.5 text-[1rem] font-semibold leading-snug text-ink">
                    {siteConfig.legalName}
                    <span className="mt-1 block text-[0.9375rem] font-normal text-ink-secondary">
                      Reg. No. {siteConfig.registration}
                    </span>
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-xs uppercase tracking-[0.2em] text-ink-secondary">
                    Based in
                  </dt>
                  <dd className="mt-2.5 text-[1rem] font-semibold leading-snug text-ink">
                    Johannesburg
                    <span className="mt-1 block text-[0.9375rem] font-normal text-ink-secondary">
                      Serving Gauteng and South Africa
                    </span>
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The banner supplies its own shell, so no extra padding here. */}
      <CtaBanner
        eyebrow="Start a project"
        headingLines={["Ready to build something", "that keeps working?"]}
        body="Tell us where your business is headed and how we can help you get there. Every project starts with a written brief and a fixed quote."
        ctaLabel="Send us your brief"
        ctaHref="/start"
        className=""
      />

    </div>
  );
}
