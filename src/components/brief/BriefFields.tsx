"use client";

import { Check } from "lucide-react";
import type { BriefQuestion } from "@/content/brief";

// Field renderers for the project brief.
//
// Choice and multi questions use real radio and checkbox inputs, visually
// hidden with sr-only rather than removed, so native group behaviour still
// works: arrow keys move within a radio group, space toggles a checkbox, and
// screen readers announce the role and checked state.
//
// Focus styling comes from peer-focus-visible on the card, which is a direct
// sibling of the input and so is reachable by the peer combinator. Checked
// styling is driven from React state instead, because the tick marker sits
// inside the card rather than beside the input, and the peer combinator only
// reaches siblings.

const CARD_BASE =
  "flex h-full items-start gap-3 rounded-xl border bg-white p-4 text-left transition-colors duration-200 peer-hover:border-line-strong peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-primary sm:p-5";

const INPUT_BASE =
  "w-full rounded-lg border border-line-field bg-white px-4 py-3.5 text-sm text-ink placeholder-ink-secondary outline-none transition-colors focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/25";

function cardClass(checked: boolean): string {
  return `${CARD_BASE} ${
    checked ? "border-brand-primary bg-surface" : "border-line"
  }`;
}

function Marker({
  shape,
  checked,
}: {
  shape: "round" | "square";
  checked: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors duration-200 ${
        shape === "round" ? "rounded-full" : "rounded"
      } ${
        checked
          ? "border-brand-primary bg-brand-primary"
          : "border-line-strong bg-white"
      }`}
    >
      {checked && <Check size={12} className="text-white" />}
    </span>
  );
}

function OptionLabel({ text }: { text: string }) {
  return (
    <span className="text-[0.9375rem] leading-snug text-ink">{text}</span>
  );
}

type FieldProps = {
  question: BriefQuestion;
  value: string | string[];
  error?: string;
  // Advisory text under the field. Informational, never blocking.
  note?: string;
  onChange: (value: string | string[]) => void;
};

function FieldNote({ note }: { note?: string }) {
  if (!note) {
    return null;
  }
  return (
    <p className="mt-4 rounded-lg border border-line bg-surface px-4 py-3 text-[0.875rem] leading-relaxed text-ink-secondary">
      {note}
    </p>
  );
}

export function BriefField({
  question,
  value,
  error,
  note,
  onChange,
}: FieldProps) {
  const errorId = `${question.id}-error`;
  const hintId = `${question.id}-hint`;
  const describedBy =
    [question.hint ? hintId : null, error ? errorId : null]
      .filter(Boolean)
      .join(" ") || undefined;

  // ---- Single choice ----
  if (question.type === "choice") {
    const selected = typeof value === "string" ? value : "";

    // No aria-invalid on the individual radios: ARIA puts the invalid state
    // on the group, not on each option. The fieldset's aria-describedby
    // carries the error message instead.
    return (
      <fieldset aria-describedby={describedBy}>
        <Legend question={question} />
        <Hint question={question} id={hintId} />

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {question.options?.map((option) => {
            const checked = selected === option;
            return (
              <label key={option} className="relative block cursor-pointer">
                <input
                  type="radio"
                  name={question.id}
                  value={option}
                  checked={checked}
                  onChange={() => onChange(option)}
                  className="peer sr-only"
                />
                <span className={cardClass(checked)}>
                  <Marker shape="round" checked={checked} />
                  <OptionLabel text={option} />
                </span>
              </label>
            );
          })}
        </div>

        <FieldError error={error} id={errorId} />
        <FieldNote note={note} />
      </fieldset>
    );
  }

  // ---- Multiple choice ----
  if (question.type === "multi") {
    const selected = Array.isArray(value) ? value : [];

    const toggle = (option: string) =>
      onChange(
        selected.includes(option)
          ? selected.filter((item) => item !== option)
          : [...selected, option]
      );

    return (
      <fieldset aria-describedby={describedBy}>
        <Legend question={question} />
        <Hint question={question} id={hintId} />

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {question.options?.map((option) => {
            const checked = selected.includes(option);
            return (
              <label key={option} className="relative block cursor-pointer">
                <input
                  type="checkbox"
                  name={question.id}
                  value={option}
                  checked={checked}
                  onChange={() => toggle(option)}
                  className="peer sr-only"
                />
                <span className={cardClass(checked)}>
                  <Marker shape="square" checked={checked} />
                  <OptionLabel text={option} />
                </span>
              </label>
            );
          })}
        </div>

        <FieldError error={error} id={errorId} />
        <FieldNote note={note} />
      </fieldset>
    );
  }

  // ---- Consent checkbox ----
  if (question.type === "consent") {
    const checked = value === "Yes";

    return (
      <div>
        <label className="relative block cursor-pointer">
          <input
            type="checkbox"
            name={question.id}
            checked={checked}
            onChange={() => onChange(checked ? "" : "Yes")}
            className="peer sr-only"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
          />
          <span className={cardClass(checked)}>
            <Marker shape="square" checked={checked} />
            <span className="text-[0.9375rem] leading-relaxed text-ink">
              {question.consentText}
            </span>
          </span>
        </label>

        <FieldError error={error} id={errorId} />
      </div>
    );
  }

  // ---- Free text ----
  const text = typeof value === "string" ? value : "";

  return (
    <div>
      <label
        htmlFor={question.id}
        className="block text-[1.0625rem] font-semibold leading-snug tracking-tight text-ink"
      >
        {question.label}
        {!question.required && (
          <span className="font-normal text-ink-secondary"> (optional)</span>
        )}
      </label>

      <Hint question={question} id={hintId} />

      {question.type === "textarea" ? (
        <textarea
          id={question.id}
          name={question.id}
          rows={5}
          value={text}
          placeholder={question.placeholder}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`mt-4 ${INPUT_BASE} resize-none`}
        />
      ) : (
        <input
          id={question.id}
          name={question.id}
          type={question.inputType ?? "text"}
          value={text}
          placeholder={question.placeholder}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`mt-4 ${INPUT_BASE}`}
        />
      )}

      <FieldError error={error} id={errorId} />
      <FieldNote note={note} />
    </div>
  );
}

function Legend({ question }: { question: BriefQuestion }) {
  return (
    <legend className="text-[1.0625rem] font-semibold leading-snug tracking-tight text-ink">
      {question.label}
      {!question.required && (
        <span className="font-normal text-ink-secondary"> (optional)</span>
      )}
    </legend>
  );
}

function Hint({ question, id }: { question: BriefQuestion; id: string }) {
  if (!question.hint) {
    return null;
  }
  return (
    <p
      id={id}
      className="mt-2 text-[0.875rem] leading-relaxed text-ink-secondary"
    >
      {question.hint}
    </p>
  );
}

function FieldError({ error, id }: { error?: string; id: string }) {
  if (!error) {
    return null;
  }
  return (
    <p id={id} className="mt-3 text-[0.875rem] font-medium text-red-700">
      {error}
    </p>
  );
}
