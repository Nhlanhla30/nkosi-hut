"use client";

import { Check } from "lucide-react";

// Small illustrative cards, one per delivery stage.
//
// These are drawings of what a stage produces, built from markup rather than
// screenshots. Everything in them is generic on purpose: no client names, no
// uptime figures, no counts of past projects. The only number is "4 passed",
// which counts the four lines shown directly above it.

function Row({ label }: { label: string }) {
  return (
    <li className="flex items-start gap-2.5">
      <Check
        size={15}
        aria-hidden="true"
        className="mt-0.5 shrink-0 text-brand-primary"
      />
      <span className="text-[0.875rem] leading-snug text-ink-secondary">
        {label}
      </span>
    </li>
  );
}

function TickList({ items, footer }: { items: string[]; footer?: string }) {
  return (
    <div>
      <ul className="flex flex-col gap-2.5">
        {items.map((item) => (
          <Row key={item} label={item} />
        ))}
      </ul>
      {footer && (
        <p className="mt-4 border-t border-line pt-3 font-mono text-[0.75rem] uppercase tracking-[0.18em] text-brand-primary">
          {footer}
        </p>
      )}
    </div>
  );
}

function PlanArtifact() {
  return (
    <TickList
      items={["Project brief received", "Fixed quote sent", "Deposit paid"]}
    />
  );
}

function BuildArtifact() {
  return (
    <div>
      <div className="flex items-center gap-2.5">
        <Check
          size={15}
          aria-hidden="true"
          className="shrink-0 text-brand-primary"
        />
        <span className="text-[0.875rem] font-semibold text-ink">
          Preview link ready
        </span>
      </div>
      <div className="mt-4 rounded-lg border border-line bg-surface px-3.5 py-2.5 font-mono text-[0.8125rem] text-ink-secondary">
        preview.yourproject.co.za
      </div>
      <span className="mt-4 inline-block rounded-full border border-line bg-surface px-3 py-1 font-mono text-[0.7rem] text-brand-primary">
        Review changes
      </span>
    </div>
  );
}

function TestArtifact() {
  return (
    <TickList
      items={[
        "Homepage loads",
        "Contact form submits",
        "Mobile menu works",
        "No console errors",
      ]}
      footer="4 passed"
    />
  );
}

function DeployArtifact() {
  return (
    <TickList
      items={[
        "Lint",
        "Type check",
        "Build",
        "Tests",
        "Deploy to production",
      ]}
      footer="Live"
    />
  );
}

function MonitorArtifact() {
  return (
    <div>
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 shrink-0 rounded-full border-2 border-brand-primary bg-brand-lime"
        />
        <span className="text-[0.875rem] font-semibold text-ink">
          Status: online
        </span>
      </div>
      <ul className="mt-4 flex flex-col gap-2.5">
        {["Checked every few minutes", "Alerts on downtime"].map((item) => (
          <li
            key={item}
            className="text-[0.875rem] leading-snug text-ink-secondary"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Keyed by the stage titles in processSteps.
const ARTIFACTS: Record<string, () => React.JSX.Element> = {
  Plan: PlanArtifact,
  Build: BuildArtifact,
  Test: TestArtifact,
  Deploy: DeployArtifact,
  Monitor: MonitorArtifact,
};

export function ShipArtifact({ stage }: { stage: string }) {
  const Artifact = ARTIFACTS[stage];
  if (!Artifact) {
    return null;
  }

  return (
    <div className="rounded-xl border border-line bg-white p-5">
      <p className="mb-4 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-ink-secondary">
        Example
      </p>
      <Artifact />
    </div>
  );
}
