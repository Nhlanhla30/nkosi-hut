"use client";

import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/lib/constants";

// One calm quote on the light theme. No stars, no avatars, no clip art:
// the only ornament is a single oversized typographic quote mark, which is
// decorative only and sits in the hairline tone rather than an accent.
export function Testimonial() {
  if (testimonials.length === 0) {
    return null;
  }

  const [featured] = testimonials;

  return (
    <section className="bg-surface py-[clamp(64px,9vw,104px)]">
      <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">
        <Reveal>
          <div className="mx-auto max-w-[820px]">
            <span className="section-label">What clients say</span>

            <figure className="mt-8">
              <span
                aria-hidden="true"
                className="block font-display text-[clamp(3rem,6vw,4.5rem)] font-bold leading-[0.6] text-line-strong"
              >
                &ldquo;
              </span>

              <blockquote className="mt-4 text-[clamp(1.15rem,2.4vw,1.6rem)] font-medium leading-[1.6] tracking-tight text-ink">
                {featured.quote}
              </blockquote>

              <figcaption className="mt-8 flex flex-col gap-1 border-t border-line-strong pt-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <span className="text-[1rem] font-semibold text-ink">
                  {featured.attribution}
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-secondary">
                  {featured.context}
                </span>
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
