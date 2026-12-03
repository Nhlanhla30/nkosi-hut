import type { Metadata } from "next";
import { ProjectBrief } from "@/components/brief/ProjectBrief";
import { pageMetadata } from "@/lib/metadata";

const DESCRIPTION =
  "Tell us what you need and we will come back with a fixed quote. A short project brief covering your project, budget, timeline and contact details.";

export const metadata: Metadata = pageMetadata({
  path: "/start",
  title: "Start a Project",
  description: DESCRIPTION,
  imageAlt: "Start a project with Nkosi Hut",
});

export default function StartPage() {
  return (
    <section className="pt-32 pb-[clamp(64px,9vw,96px)]">
      <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">

        <div className="mb-[clamp(40px,5vw,64px)] max-w-[640px]">
          <span className="section-label">Project brief</span>
          <h1 className="mt-5 text-[clamp(2.4rem,5vw,3.5rem)] font-bold leading-tight tracking-tight text-ink">
            Tell us what you need
          </h1>
          <p className="mt-5 text-[1rem] leading-relaxed text-ink-secondary">
            A few questions about your project, your budget and your timeline.
            We quote from written briefs, so the more detail you give, the more
            accurate the quote. Your answers are saved as you go.
          </p>
        </div>

        {/* The wizard owns its own width: narrower than the page shell, so a
            single question is never a very long line to read. */}
        <div className="max-w-[760px]">
          <ProjectBrief />
        </div>

      </div>
    </section>
  );
}
