"use client";

import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

// The one deliberate high-contrast moment on the site: a solid deep green
// block, no gradient. White on #176331 is 7.33:1.
export function CTA() {
  return (
    <section id="cta" className="pb-[clamp(48px,6vw,72px)]">
      <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">
        <Reveal>
          <div className="rounded-3xl bg-brand-primary p-[clamp(56px,8vw,100px)] text-center">
            <span className="block font-mono text-xs uppercase tracking-[0.2em] text-white/75">
              Ready to start
            </span>
            <h2 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight tracking-tight text-white">
              Let&apos;s build something
              <br />
              extraordinary together.
            </h2>
            <p className="mx-auto mt-5 max-w-[46ch] text-[1rem] leading-relaxed text-white/85">
              Whether you need a website, a mobile app or a full delivery
              pipeline behind it, we are ready when you are.
            </p>
            <Link
              href="/contact"
              className="group mt-10 inline-flex items-center gap-2 rounded-lg bg-white px-8 py-3.5 text-[0.95rem] font-semibold text-brand-primary transition-colors duration-200 hover:bg-surface"
            >
              Get in touch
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
