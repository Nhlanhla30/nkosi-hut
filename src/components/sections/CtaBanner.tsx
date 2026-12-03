"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

// The one deliberate high-contrast moment on the site: a solid deep green
// block, no gradient. White on #176331 is 7.33:1.
//
// Shared by the homepage, the about page and every service page so the
// closing CTA stays identical wherever it appears.
type CtaBannerProps = {
  eyebrow: string;
  // Rendered as separate lines so each caller controls its own line breaks.
  headingLines: string[];
  body: string;
  ctaLabel: string;
  ctaHref: string;
  id?: string;
  className?: string;
};

export function CtaBanner({
  eyebrow,
  headingLines,
  body,
  ctaLabel,
  ctaHref,
  id,
  className = "pb-[clamp(48px,6vw,72px)]",
}: CtaBannerProps) {
  return (
    <section id={id} className={className}>
      <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">
        <Reveal>
          <div className="rounded-3xl bg-brand-primary p-[clamp(56px,8vw,100px)] text-center">
            <span className="block font-mono text-xs uppercase tracking-[0.2em] text-white/75">
              {eyebrow}
            </span>

            <h2 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight tracking-tight text-white">
              {headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>

            <p className="mx-auto mt-5 max-w-[46ch] text-[1rem] leading-relaxed text-white/85">
              {body}
            </p>

            <Link
              href={ctaHref}
              className="group mt-10 inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3.5 text-[0.95rem] font-semibold text-brand-primary transition-colors duration-200 hover:bg-surface"
            >
              {ctaLabel}
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
