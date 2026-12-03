"use client";

import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/lib/constants";

// Calm quotes on the light theme. No stars, no avatars, no carousel: the
// only ornament is a single typographic quote mark per card, decorative and
// in the hairline tone rather than an accent.
//
// The grid follows the number of quotes, so the section stays balanced as
// quotes are added or removed:
//   1  -> one centred column, set larger because it carries the section
//   2  -> side by side from md up
//   3+ -> two up at md, three up at lg, which wraps without an orphan
function gridClass(count: number): string {
  if (count === 1) {
    return "mx-auto max-w-[820px]";
  }
  if (count === 2) {
    return "grid gap-5 md:grid-cols-2";
  }
  return "grid gap-5 md:grid-cols-2 lg:grid-cols-3";
}

export function Testimonial() {
  const count = testimonials.length;

  if (count === 0) {
    return null;
  }

  const isSingle = count === 1;

  return (
    <section className="bg-surface py-[clamp(64px,9vw,104px)]">
      <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">
        <Reveal>
          <div className="mb-[clamp(40px,5vw,64px)] max-w-[640px]">
            <span className="section-label">What clients say</span>
          </div>
        </Reveal>

        <div className={gridClass(count)}>
          {testimonials.map((item, i) => (
            <Reveal key={`${item.attribution}-${i}`} delay={i * 0.08} className="h-full">
              <figure className="flex h-full flex-col rounded-2xl border border-line bg-white p-8">
                <span
                  aria-hidden="true"
                  className="block font-display text-[clamp(2.5rem,4vw,3.5rem)] font-bold leading-[0.6] text-line-strong"
                >
                  &ldquo;
                </span>

                <blockquote
                  className={`mt-4 mb-8 font-medium leading-[1.6] tracking-tight text-ink ${
                    isSingle
                      ? "text-[clamp(1.15rem,2.2vw,1.5rem)]"
                      : "text-[clamp(1rem,1.5vw,1.15rem)]"
                  }`}
                >
                  {item.quote}
                </blockquote>

                {/* mt-auto keeps the attributions aligned along the bottom
                    when quotes differ in length. */}
                <figcaption className="mt-auto flex flex-col gap-1 border-t border-line-strong pt-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="text-[1rem] font-semibold text-ink">
                    {item.attribution}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-secondary">
                    {item.context}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
