"use client";

import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/lib/constants";

// Border classes per step across the three layouts: 1 column on mobile,
// 2 at sm, 5 at lg. Mobile and sm separate rows with a bottom rule; the
// single lg row separates columns with a right rule instead. Step 05 spans
// both sm columns so the 2-column layout never ends on a half-empty row.
const stepBorders = [
  "border-b border-line sm:border-r lg:border-b-0",
  "border-b border-line lg:border-b-0 lg:border-r",
  "border-b border-line sm:border-r lg:border-b-0",
  "border-b border-line lg:border-b-0 lg:border-r",
  "sm:col-span-2 lg:col-span-1",
];

export function Process() {
  return (
    <section id="process" className="py-[clamp(64px,9vw,104px)]">
      <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">

        <Reveal>
          <div className="mb-[clamp(40px,5vw,64px)] max-w-[640px]">
            <span className="section-label">How we ship</span>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3rem)] font-bold leading-tight tracking-tight text-ink">
              A delivery process built around quality
            </h2>
            <p className="mt-5 text-[1rem] leading-relaxed text-ink-secondary">
              Every project follows the same five stages, so you always know
              what is happening and what comes next.
            </p>
          </div>
        </Reveal>

        {/* Top rule doubles as the journey line spanning all five steps */}
        <div className="border-t border-line">
          <div className="grid sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, i) => (
              <Reveal
                key={step.number}
                delay={i * 0.08}
                className={`h-full ${stepBorders[i]}`}
              >
                {/* Tighter horizontal padding at lg: five columns inside the
                    1200px shell leave about 208px each. */}
                <div className="group h-full px-8 pt-10 pb-12 transition-colors duration-300 hover:bg-surface lg:px-6">
                  <div className="mb-7 font-mono text-[clamp(2.25rem,3.5vw,3rem)] font-bold leading-none text-muted transition-colors duration-300 group-hover:text-brand-primary">
                    {step.number}
                  </div>
                  <h3 className="mb-3 text-[1.05rem] font-semibold leading-snug tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="text-[0.9375rem] leading-relaxed text-ink-secondary">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
