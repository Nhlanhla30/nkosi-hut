"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  Check,
  CheckCircle,
  Send,
} from "lucide-react";
import { BriefField } from "@/components/brief/BriefFields";
import {
  buildSteps,
  BRIEF_STORAGE_KEY,
  CONSENT_ID,
  CONSENT_TEXT,
  isValidUrl,
  normaliseUrl,
  SERVICE_SLUG_TO_TYPE,
  URL_ERROR,
  type BriefQuestion,
  type BriefStep,
} from "@/content/brief";
import {
  getPackage,
  packageForSecurityKind,
  SECURITY_KIND_ID,
  type BriefPackage,
} from "@/content/packages";
import { FORMSPREE_ENDPOINT, siteConfig, whatsappLink } from "@/lib/constants";

type Answers = Record<string, string | string[]>;
type Status = "idle" | "submitting" | "success" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isAnswered(value: string | string[] | undefined): boolean {
  if (Array.isArray(value)) {
    return value.length > 0;
  }
  return typeof value === "string" && value.trim().length > 0;
}

// A question with an unmet showWhen is not rendered, and so is neither
// validated nor submitted.
function matchesCondition(
  answers: Answers,
  condition: NonNullable<BriefQuestion["showWhen"]>
): boolean {
  const raw = answers[condition.id];
  const value = typeof raw === "string" ? raw : "";
  return Array.isArray(condition.equals)
    ? condition.equals.includes(value)
    : value === condition.equals;
}

function visibleQuestions(step: BriefStep, answers: Answers): BriefQuestion[] {
  return step.questions.filter(
    (q) => !q.showWhen || matchesCondition(answers, q.showWhen)
  );
}

// Starter is scoped at five pages and without shop or booking features, so a
// brief that reaches past either is flagged before it becomes a surprise in
// the quote. The note is informational: nothing is blocked.
const STARTER_STRETCH_FEATURES = [
  "Bookings",
  "Online payments",
  "Online store",
];

function starterNote(
  questionId: string,
  answers: Answers,
  pkg: BriefPackage | undefined
): string | undefined {
  if (pkg?.id !== "starter-website") {
    return undefined;
  }

  if (questionId === "websiteFeatures") {
    const chosen = Array.isArray(answers.websiteFeatures)
      ? answers.websiteFeatures
      : [];
    if (chosen.some((item) => STARTER_STRETCH_FEATURES.includes(item))) {
      return "These features may move your project beyond the Starter package. We will confirm the final price in your quote.";
    }
  }

  if (
    questionId === "pageCount" &&
    typeof answers.pageCount === "string" &&
    answers.pageCount !== "" &&
    answers.pageCount !== "1 to 5"
  ) {
    return "More than 5 pages may move your project beyond the Starter package. We will confirm the final price in your quote.";
  }

  return undefined;
}

function displayValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) {
    return value.join(", ");
  }
  return typeof value === "string" ? value : "";
}

export function ProjectBrief() {
  const reduceMotion = useReducedMotion();

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [restored, setRestored] = useState(false);
  const [packageId, setPackageId] = useState<string | null>(null);
  // Formspree discards a submission whose _gotcha field is filled, and a real
  // person never sees this input to fill it.
  const [gotcha, setGotcha] = useState("");

  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasMoved = useRef(false);

  const activePackage = getPackage(packageId);

  // A package fixes the starting price, so the budget step is dropped and the
  // total the progress bar counts against shrinks with it.
  const steps = buildSteps(
    displayValue(answers.projectType),
    Boolean(activePackage)
  );
  const totalSteps = steps.length;
  // Clamped rather than corrected in an effect: the step list can shorten
  // mid-flow when a package is chosen on the security branch.
  const safeStep = Math.min(step, totalSteps - 1);
  const current = steps[safeStep];
  const questions = visibleQuestions(current, answers);
  const isReview = current.id === "review";

  // ---- Restore a saved draft, then fall back to the ?service= parameter ----
  // Both run after mount rather than during render: reading localStorage or
  // the URL while rendering would not match the prerendered HTML.
  useEffect(() => {
    let saved: {
      step?: number;
      answers?: Answers;
      packageId?: string | null;
    } | null = null;
    try {
      const raw = window.localStorage.getItem(BRIEF_STORAGE_KEY);
      saved = raw ? JSON.parse(raw) : null;
    } catch {
      saved = null;
    }

    if (saved && saved.answers && Object.keys(saved.answers).length > 0) {
      setAnswers(saved.answers);
      if (saved.packageId && getPackage(saved.packageId)) {
        setPackageId(saved.packageId);
      }
      if (typeof saved.step === "number") {
        setStep(Math.max(saved.step, 0));
      }
      setRestored(true);
      return;
    }

    // No draft, so an incoming link can choose the starting type, and a
    // package can fill in the answers it already implies.
    const params = new URLSearchParams(window.location.search);
    const chosen = getPackage(params.get("package"));
    const slug = params.get("service") ?? chosen?.serviceSlug;
    const preselected = slug ? SERVICE_SLUG_TO_TYPE[slug] : undefined;

    const seeded: Answers = {};
    if (preselected) {
      seeded.projectType = preselected;
    }
    if (chosen) {
      setPackageId(chosen.id);
      // Presets are ordinary answers, so every one stays editable.
      Object.assign(seeded, chosen.presets);
    }
    if (Object.keys(seeded).length > 0) {
      setAnswers(seeded);
    }
  }, []);

  // ---- Persist on every change ----
  useEffect(() => {
    if (Object.keys(answers).length === 0) {
      return;
    }
    try {
      window.localStorage.setItem(
        BRIEF_STORAGE_KEY,
        JSON.stringify({ step: safeStep, answers, packageId })
      );
    } catch {
      // Private mode or blocked storage: the brief still works, it just will
      // not survive a refresh.
    }
  }, [safeStep, answers, packageId]);

  // ---- Move focus to the step heading when the step changes ----
  useEffect(() => {
    if (!hasMoved.current) {
      hasMoved.current = true;
      return;
    }
    headingRef.current?.focus();
  }, [safeStep]);

  const setAnswer = (id: string, value: string | string[]) => {
    setAnswers((prev) => {
      const next = { ...prev, [id]: value };

      // Changing the project type invalidates the branch answers, which would
      // otherwise be submitted alongside a branch they do not belong to.
      if (id === "projectType" && prev.projectType !== value) {
        const stale = buildSteps(displayValue(prev.projectType))[1];
        stale.questions.forEach((q) => delete next[q.id]);
      }
      return next;
    });

    // Picking a priced review on the security branch is the same choice as
    // arriving with that package, so it sets one. "Not sure" clears it.
    if (id === SECURITY_KIND_ID) {
      const matched = packageForSecurityKind(displayValue(value));
      setPackageId(matched ? matched.id : null);
    }

    // Switching away from the branch a package belongs to drops the package.
    if (id === "projectType") {
      setPackageId((currentId) => {
        const pkg = getPackage(currentId);
        if (!pkg) {
          return currentId;
        }
        const stillFits =
          SERVICE_SLUG_TO_TYPE[pkg.serviceSlug] === displayValue(value);
        return stillFits ? currentId : null;
      });
    }
    setErrors((prev) => {
      if (!prev[id]) {
        return prev;
      }
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const validate = (): Record<string, string> => {
    const found: Record<string, string> = {};

    if (isReview) {
      if (answers[CONSENT_ID] !== "Yes") {
        found[CONSENT_ID] = "Please agree before sending your brief.";
      }
      return found;
    }

    questions.forEach((q) => {
      const value = answers[q.id];

      if (q.required && !isAnswered(value)) {
        found[q.id] =
          q.type === "choice"
            ? "Please choose an option."
            : q.type === "consent"
              ? "Please confirm this to continue."
              : "Please fill this in.";
        return;
      }
      if (
        q.inputType === "email" &&
        typeof value === "string" &&
        value.trim() &&
        !EMAIL_PATTERN.test(value.trim())
      ) {
        found[q.id] = "Please enter a valid email address.";
      }

      if (
        q.inputType === "url" &&
        typeof value === "string" &&
        value.trim() &&
        !isValidUrl(value)
      ) {
        found[q.id] = URL_ERROR;
      }
    });

    return found;
  };

  const goTo = (target: number) => {
    setErrors({});
    setStep(Math.min(Math.max(target, 0), totalSteps - 1));
  };

  // Drops the package and returns to the start. Answers it preset are left
  // alone, since they are valid answers in their own right, but the security
  // branch choice goes with it: that answer is the package.
  const clearPackage = () => {
    setPackageId(null);
    setAnswers((prev) => {
      if (!(SECURITY_KIND_ID in prev)) {
        return prev;
      }
      const next = { ...prev };
      delete next[SECURITY_KIND_ID];
      return next;
    });
    goTo(0);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const found = validate();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }

    // Write the scheme back once the address is known to be valid, so the
    // review step and the submission both carry a clickable link.
    const normalised: Answers = {};
    questions.forEach((q) => {
      const value = answers[q.id];
      if (q.inputType === "url" && typeof value === "string" && value.trim()) {
        normalised[q.id] = normaliseUrl(value);
      }
    });
    if (Object.keys(normalised).length > 0) {
      setAnswers((prev) => ({ ...prev, ...normalised }));
    }

    if (!isReview) {
      goTo(safeStep + 1);
      return;
    }

    // Honeypot filled means a bot: report success and send nothing.
    if (gotcha) {
      setStatus("success");
      return;
    }

    setStatus("submitting");

    const projectType = displayValue(answers.projectType);
    const who =
      displayValue(answers.businessName) || displayValue(answers.fullName);
    // A package names the work more precisely than the branch does.
    const subjectTopic = activePackage ? activePackage.name : projectType;

    // Flat, labelled fields. Only questions that were shown for this branch
    // are included, so the email carries no empty or irrelevant rows.
    const payload: Record<string, string> = {
      _subject: `New project brief: ${subjectTopic} from ${who}`,
      _gotcha: gotcha,
    };

    // With a package there is no budget step, so the package stands in its
    // place as the price the visitor started from.
    if (activePackage) {
      payload["Package"] = activePackage.label;
    }

    steps.slice(0, totalSteps - 1).forEach((s) => {
      visibleQuestions(s, answers).forEach((q) => {
        const value = displayValue(answers[q.id]);
        if (value) {
          payload[q.label] = value;
        }
      });
    });

    payload["Consent"] = `Agreed: ${CONSENT_TEXT}`;

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setStatus("success");
        try {
          window.localStorage.removeItem(BRIEF_STORAGE_KEY);
        } catch {
          // Nothing to clean up if storage was never available.
        }
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  // ---- Success ----
  if (status === "success") {
    return (
      <div className="rounded-2xl border border-line bg-surface px-8 py-16 text-center">
        <CheckCircle size={48} className="mx-auto mb-5 text-brand-primary" />
        <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-bold tracking-tight text-ink">
          Thanks, your brief is in.
        </h2>
        <p className="mx-auto mt-4 max-w-[46ch] text-[1rem] leading-relaxed text-ink-secondary">
          We will review it and come back to you with a fixed quote or any
          follow-up questions.
        </p>
        {siteConfig.whatsappNumber && (
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-lg border border-brand-primary bg-white px-7 py-3.5 text-[0.95rem] font-semibold text-brand-primary transition-colors duration-200 hover:bg-surface"
          >
            Message us on WhatsApp
          </a>
        )}
      </div>
    );
  }

  const progress = ((safeStep + 1) / totalSteps) * 100;
  const transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.28, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <div>
      {/* ---- Chosen package ---- */}
      {activePackage && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-xl border border-line bg-surface px-5 py-4">
          <p className="text-[0.9375rem] leading-snug text-ink">
            <span className="text-ink-secondary">You picked: </span>
            <span className="font-semibold">{activePackage.label}</span>
          </p>
          <button
            type="button"
            onClick={clearPackage}
            className="text-[0.875rem] font-semibold text-brand-primary"
          >
            Change
          </button>
        </div>
      )}

      {/* ---- Progress ---- */}
      <div className="mb-10">
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand-primary">
            Step {safeStep + 1} of {totalSteps}
          </span>
          <span className="text-[0.8125rem] text-ink-secondary">
            {current.title}
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={totalSteps}
          aria-valuenow={safeStep + 1}
          aria-valuetext={`Step ${safeStep + 1} of ${totalSteps}: ${current.title}`}
          className="h-1.5 w-full overflow-hidden rounded-full bg-line"
        >
          <motion.div
            className="h-full rounded-full bg-brand-primary"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={transition}
          />
        </div>
      </div>

      {/* Step changes are announced without moving the reader out of place. */}
      <p aria-live="polite" className="sr-only">
        Step {safeStep + 1} of {totalSteps}: {current.title}
      </p>

      {restored && safeStep === 0 && (
        <p className="mb-8 rounded-lg border border-line bg-surface px-4 py-3 text-[0.875rem] leading-relaxed text-ink-secondary">
          We brought back the answers you had already filled in.
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Honeypot. Hidden from sight and from assistive technology, and
            skipped by the keyboard, so only an automated filler reaches it. */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="_gotcha">Leave this field empty</label>
          <input
            id="_gotcha"
            name="_gotcha"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={gotcha}
            onChange={(e) => setGotcha(e.target.value)}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={transition}
          >
            <h2
              ref={headingRef}
              tabIndex={-1}
              className="text-[clamp(1.5rem,3vw,2rem)] font-bold leading-tight tracking-tight text-ink outline-none"
            >
              {current.title}
            </h2>
            {current.intro && (
              <p className="mt-3 text-[1rem] leading-relaxed text-ink-secondary">
                {current.intro}
              </p>
            )}

            {isReview ? (
              <ReviewStep
                steps={steps}
                answers={answers}
                errors={errors}
                activePackage={activePackage}
                onEdit={goTo}
                onConsent={(value) => setAnswer(CONSENT_ID, value)}
              />
            ) : (
              <div className="mt-8 flex flex-col gap-9">
                {questions.map((question) => (
                  <BriefField
                    key={question.id}
                    question={question}
                    value={answers[question.id] ?? (question.type === "multi" ? [] : "")}
                    error={errors[question.id]}
                    note={starterNote(question.id, answers, activePackage)}
                    onChange={(value) => setAnswer(question.id, value)}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {status === "error" && (
          <div className="mt-8 flex items-start gap-2 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <span>
              Something went wrong sending your brief. Please try again, or
              email us at {siteConfig.email}.
            </span>
          </div>
        )}

        {/* ---- Navigation ---- */}
        <div className="mt-10 flex flex-col-reverse gap-3 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => goTo(safeStep - 1)}
            disabled={safeStep === 0}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-line-strong bg-white px-6 py-3.5 text-[0.95rem] font-semibold text-ink transition-colors duration-200 hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft size={16} />
            Back
          </button>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-brand-primary px-8 py-3.5 text-[0.95rem] font-semibold text-white transition-colors duration-200 hover:bg-brand-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting" ? (
              <>
                <svg
                  className="h-4 w-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Sending...
              </>
            ) : isReview ? (
              <>
                Send my brief
                <Send
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </>
            ) : (
              <>
                Next
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Review step
// ---------------------------------------------------------------------------

function ReviewStep({
  steps,
  answers,
  errors,
  activePackage,
  onEdit,
  onConsent,
}: {
  steps: BriefStep[];
  answers: Answers;
  errors: Record<string, string>;
  activePackage: BriefPackage | undefined;
  onEdit: (step: number) => void;
  onConsent: (value: string) => void;
}) {
  const consented = answers[CONSENT_ID] === "Yes";

  return (
    <div className="mt-8">
      <dl className="flex flex-col gap-5">
        {steps.slice(0, steps.length - 1).map((s, index) => {
          const rows = visibleQuestions(s, answers)
            .map((q) => ({ label: q.label, value: displayValue(answers[q.id]) }))
            .filter((row) => row.value);

          // The package stands in for the budget answer, so it is shown with
          // the first group rather than hidden in the banner alone.
          if (index === 0 && activePackage) {
            rows.unshift({ label: "Package", value: activePackage.label });
          }

          if (rows.length === 0) {
            return null;
          }

          return (
            <div
              key={s.id}
              className="rounded-2xl border border-line bg-white p-6 sm:p-7"
            >
              <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-line pb-3">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-secondary">
                  {s.title}
                </h3>
                <button
                  type="button"
                  onClick={() => onEdit(index)}
                  className="text-[0.875rem] font-semibold text-brand-primary"
                >
                  Edit
                  <span className="sr-only"> {s.title}</span>
                </button>
              </div>

              <div className="flex flex-col gap-3.5">
                {rows.map((row) => (
                  <div key={row.label}>
                    <dt className="text-[0.8125rem] leading-snug text-ink-secondary">
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-[0.9375rem] leading-relaxed text-ink">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </dl>

      {/* ---- Consent ---- */}
      <div className="mt-8">
        <label className="relative block cursor-pointer">
          <input
            type="checkbox"
            name={CONSENT_ID}
            checked={consented}
            onChange={() => onConsent(consented ? "" : "Yes")}
            className="peer sr-only"
            aria-invalid={errors[CONSENT_ID] ? true : undefined}
            aria-describedby={
              errors[CONSENT_ID] ? `${CONSENT_ID}-error` : undefined
            }
          />
          <span
            className={`flex items-start gap-3 rounded-xl border bg-white p-4 transition-colors duration-200 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-primary sm:p-5 ${
              consented ? "border-brand-primary bg-surface" : "border-line"
            }`}
          >
            <span
              aria-hidden="true"
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors duration-200 ${
                consented
                  ? "border-brand-primary bg-brand-primary"
                  : "border-line-strong bg-white"
              }`}
            >
              {consented && <Check size={12} className="text-white" />}
            </span>
            <span className="text-[0.9375rem] leading-relaxed text-ink">
              {CONSENT_TEXT}{" "}
              <Link
                href="/privacy"
                className="font-semibold text-brand-primary underline underline-offset-2"
              >
                privacy policy
              </Link>
              .
            </span>
          </span>
        </label>

        {errors[CONSENT_ID] && (
          <p
            id={`${CONSENT_ID}-error`}
            className="mt-3 text-[0.875rem] font-medium text-red-700"
          >
            {errors[CONSENT_ID]}
          </p>
        )}
      </div>
    </div>
  );
}
