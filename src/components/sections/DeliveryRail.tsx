import { cn } from "@/lib/utils";

// The vertical rail shared by the delivery pipeline on the homepage, the
// service pages and, in geometry, the mobile menu: a 1px line with a node per
// stage sitting on it. No numerals anywhere.
//
// Deliberately not a client component. The service page version is static, so
// it stays on the server; Process.tsx imports the pieces into its own client
// tree for the interactive version.

export const FEEDBACK_LINE =
  "Feedback from monitoring shapes the next release";

// Node geometry matches the mobile menu: a 12px node at left-0 centres on a
// rail at left-[5.5px]. Callers position it vertically against their own
// first line of text.
export function RailNode({
  filled,
  className,
}: {
  filled: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute left-0 h-3 w-3 -translate-y-1/2 rounded-full border-2 transition-colors duration-300",
        filled
          ? "border-brand-primary bg-brand-lime"
          : "border-line-strong bg-white",
        className
      )}
    />
  );
}

export function RailLine() {
  return (
    <span
      aria-hidden="true"
      className="absolute bottom-0 left-[5.5px] top-0 w-px bg-line"
    />
  );
}

export type RailStage = { title: string; description: string };

export function DeliveryRail({ stages }: { stages: readonly RailStage[] }) {
  // The feedback loop is about monitoring, so the line only belongs on a
  // pipeline that ends in monitoring. A security review ends with a report
  // instead, and claiming otherwise would describe work we do not do there.
  const endsWithMonitoring = stages[stages.length - 1]?.title === "Monitor";

  return (
    <div className="max-w-[720px]">
      <ol className="relative">
        <RailLine />

        {stages.map((stage) => (
          <li key={stage.title} className="relative pb-9 pl-9 last:pb-0">
            <RailNode filled className="top-[13px]" />
            <h3 className="text-[1.15rem] font-semibold leading-snug tracking-tight text-ink">
              {stage.title}
            </h3>
            <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-secondary">
              {stage.description}
            </p>
          </li>
        ))}
      </ol>

      {endsWithMonitoring && (
        <p className="mt-7 border-t border-line pt-6 text-[0.875rem] leading-relaxed text-ink-secondary">
          {FEEDBACK_LINE}
        </p>
      )}
    </div>
  );
}
