"use client";

import { Fragment, useEffect, useRef, useState, KeyboardEvent } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { ShipArtifact } from "@/components/sections/ShipArtifacts";
import {
  FEEDBACK_LINE,
  RailLine,
  RailNode,
} from "@/components/sections/DeliveryRail";
import { processSteps } from "@/lib/constants";
import { cn } from "@/lib/utils";

// Delivery shown as a pipeline rather than a numbered list, because the point
// is that it loops: monitoring feeds the next release. No stage numbers
// anywhere in this section.

const ADVANCE_MS = 3500;

// Half the fixed node column width, so the return loop's verticals land under
// the centre of the first and last node.
const LOOP_INSET = 66;

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(sectionRef, { amount: 0.3 });

  const [active, setActive] = useState(0);
  // Set once the visitor takes over. Auto-advance never resumes after that.
  const [taken, setTaken] = useState(false);
  const [hovered, setHovered] = useState(false);

  const autoplay = inView && !taken && !hovered && !reduce;

  useEffect(() => {
    if (!autoplay) {
      return;
    }
    const id = window.setInterval(
      () => setActive((index) => (index + 1) % processSteps.length),
      ADVANCE_MS
    );
    return () => window.clearInterval(id);
  }, [autoplay]);

  const select = (index: number) => {
    setTaken(true);
    setActive(index);
  };

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Automatic activation: arrow keys move focus and select in one step, which
  // is the expected behaviour for a tablist whose panels are already loaded.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = processSteps.length - 1;
    let next: number | null = null;

    if (event.key === "ArrowRight") next = active === last ? 0 : active + 1;
    if (event.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;

    if (next === null) {
      return;
    }
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  const step = processSteps[active];
  const onLastStage = active === processSteps.length - 1;

  const fade = {
    initial: reduce ? false : { opacity: 0, y: 6 },
    animate: { opacity: 1, y: 0 },
    exit: reduce ? { opacity: 1 } : { opacity: 0, y: -6 },
    transition: { duration: reduce ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] as const },
  };

  return (
    <section
      id="process"
      ref={sectionRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="py-[clamp(64px,9vw,104px)]"
    >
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

        {/* ---- Desktop: horizontal pipeline ---- */}
        <div className="hidden md:block">
          <div
            role="tablist"
            aria-label="Delivery stages"
            onKeyDown={onKeyDown}
            className="flex items-start"
          >
            {processSteps.map((item, index) => {
              const reached = index <= active;
              const current = index === active;

              return (
                <Fragment key={item.title}>
                  {index > 0 && (
                    // Trace. The brand line scales in over the idle one, so
                    // only a transform animates.
                    <div className="relative mt-[10px] h-px flex-1 overflow-hidden bg-line-strong">
                      <motion.span
                        className="absolute inset-0 origin-left bg-brand-primary"
                        initial={false}
                        animate={{ scaleX: reached ? 1 : 0 }}
                        transition={{ duration: reduce ? 0 : 0.45, ease: "easeOut" }}
                      />
                    </div>
                  )}

                  <button
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    role="tab"
                    id={`ship-tab-${index}`}
                    aria-selected={current}
                    aria-controls="ship-panel"
                    tabIndex={current ? 0 : -1}
                    data-stage={item.title}
                    onClick={() => select(index)}
                    onFocus={() => setTaken(true)}
                    className="flex w-[132px] shrink-0 flex-col items-center gap-3"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-[21px] w-[21px] rounded-full border-2 transition-colors duration-300",
                        reached
                          ? "border-brand-primary bg-brand-lime"
                          : "border-line-strong bg-white"
                      )}
                    />
                    <span
                      className={cn(
                        "text-[0.9375rem] font-semibold tracking-tight transition-colors duration-300",
                        current ? "text-brand-primary" : "text-ink-secondary"
                      )}
                    >
                      {item.title}
                    </span>
                  </button>
                </Fragment>
              );
            })}
          </div>

          {/* Return loop. Monitor feeds back into Plan, which is the whole
              reason this is a pipeline and not a list. */}
          <div className="relative mt-8 h-16" aria-hidden="true">
            <div
              style={{ left: LOOP_INSET, right: LOOP_INSET }}
              className={cn(
                "absolute top-0 h-full rounded-b-2xl border-b border-l border-r transition-colors duration-500",
                onLastStage ? "border-brand-primary" : "border-line-strong"
              )}
            />
            <div className="absolute inset-x-0 bottom-0 flex justify-center">
              <span className="translate-y-1/2 bg-white px-4 text-[0.8125rem] leading-none text-ink-secondary">
                {FEEDBACK_LINE}
              </span>
            </div>
          </div>

          {/* ---- Detail panel ---- */}
          <div
            id="ship-panel"
            data-ship-panel
            role="tabpanel"
            aria-labelledby={`ship-tab-${active}`}
            aria-live="polite"
            tabIndex={0}
            className="mt-14 min-h-[300px] rounded-2xl border border-line bg-surface p-[clamp(28px,4vw,48px)]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={step.title}
                {...fade}
                className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)]"
              >
                <div>
                  <h3 className="text-[clamp(1.5rem,2.6vw,2rem)] font-bold leading-tight tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-[46ch] text-[1rem] leading-relaxed text-ink-secondary">
                    {step.description}
                  </p>
                </div>
                <ShipArtifact stage={step.title} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ---- Mobile: vertical rail ---- */}
        <div className="md:hidden">
          <ul className="relative">
            <RailLine />

            {processSteps.map((item, index) => {
              const reached = index <= active;
              const current = index === active;

              return (
                <li key={item.title} className="relative pl-9">
                  <RailNode filled={reached} className="top-[22px]" />

                  <button
                    type="button"
                    aria-expanded={current}
                    aria-controls={`ship-stage-${index}`}
                    data-stage={item.title}
                    onClick={() => select(index)}
                    className="w-full py-3 text-left"
                  >
                    <span
                      className={cn(
                        "text-[1.25rem] font-semibold leading-snug tracking-tight transition-colors duration-300",
                        current ? "text-brand-primary" : "text-ink"
                      )}
                    >
                      {item.title}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {current && (
                      <motion.div
                        id={`ship-stage-${index}`}
                        data-ship-panel
                        initial={
                          reduce
                            ? { height: "auto", opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          reduce
                            ? { height: "auto", opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: reduce ? 0 : 0.28,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pt-1">
                          <p className="text-[0.9375rem] leading-relaxed text-ink-secondary">
                            {item.description}
                          </p>
                          <div className="mt-5">
                            <ShipArtifact stage={item.title} />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          {/* A return trace is too cramped at this width, so the loop is
              stated instead. */}
          <p className="mt-6 border-t border-line pt-5 text-[0.875rem] leading-relaxed text-ink-secondary">
            {FEEDBACK_LINE}
          </p>
        </div>

      </div>
    </section>
  );
}
