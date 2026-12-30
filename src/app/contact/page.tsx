"use client";

import { useState, useEffect, FormEvent } from "react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import {
  siteConfig,
  serviceGroups,
  softwareTeamServices,
  whatsappLink,
  FORMSPREE_ENDPOINT,
} from "@/lib/constants";
import { servicePages } from "@/content/services";
import {
  Send,
  CheckCircle,
  AlertCircle,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";

// Grouped the same way the homepage is, so a visitor who arrives from the
// services section finds the list in the order they just read. Values are the
// labels themselves, so the Formspree submission reads as plain English.
const OTHER_OPTION = "Something else";

const serviceOptionGroups = [
  ...serviceGroups.map((group) => ({
    label: group.title,
    options: [
      group.flagship.title,
      ...group.also.map((entry) => entry.title),
    ],
  })),
  {
    label: "For software teams",
    options: softwareTeamServices.map((service) => service.title),
  },
];

// Maps the ?service=<slug> parameter that the service pages link with onto
// the matching dropdown label.
function labelForSlug(slug: string | null): string {
  if (!slug) {
    return "";
  }
  const match = servicePages.find((page) => page.slug === slug);
  return match ? match.navLabel : "";
}

type FormStatus = "idle" | "submitting" | "success" | "error";

// Shared class string for all text inputs and the textarea.
// border-line-field (#7b887f) rather than the lighter page hairline so the
// control boundary clears WCAG 1.4.11 at 3.70:1 on white.
const inputClass =
  "w-full rounded-lg border border-line-field bg-white px-4 py-3.5 text-sm text-ink placeholder-ink-secondary outline-none transition-colors focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/25";

export default function ContactPage() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  // Preselect the service when arriving from a service page's "Request a
  // quote" button. Read here rather than through useSearchParams, which would
  // require a Suspense boundary and drop the form out of the prerendered HTML
  // for what is only a convenience.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    const label = labelForSlug(slug);
    if (label) {
      setFormData((prev) => ({ ...prev, service: label }));
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          service: "",
          message: "",
        });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="min-h-screen pt-32 pb-[clamp(64px,9vw,96px)]">
      <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">

        {/* ---- Header ---- */}
        <Reveal>
          <div className="mb-[clamp(40px,5vw,64px)] max-w-[600px]">
            <span className="section-label">Get in Touch</span>
            <h1 className="mt-5 text-[clamp(2.4rem,5vw,3.5rem)] font-bold leading-tight tracking-tight text-ink">
              Let&apos;s talk about your project
            </h1>
            <p className="mt-5 text-[1rem] leading-relaxed text-ink-secondary">
              Tell us about your business and what you need. We reply to every
              enquiry by email or WhatsApp.
            </p>
            <p className="mt-4 text-[1rem] leading-relaxed text-ink-secondary">
              Need a quote?{" "}
              <Link
                href="/start"
                className="font-semibold text-brand-primary underline underline-offset-2"
              >
                Fill in our project brief
              </Link>
              .
            </p>
          </div>
        </Reveal>

        <div className="grid gap-16 lg:grid-cols-[1fr_360px]">

          {/* ---- Form ---- */}
          <Reveal>
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-line bg-surface px-8 py-20 text-center">
                <CheckCircle size={48} className="mb-4 text-brand-primary" />
                <h2 className="mb-2 text-2xl font-bold text-ink">
                  Message Sent Successfully
                </h2>
                <p className="mb-8 max-w-md text-[0.9375rem] leading-relaxed text-ink-secondary">
                  Thank you for reaching out. We reply to every enquiry by
                  email or WhatsApp.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="rounded-lg border border-brand-primary bg-white px-6 py-2.5 text-sm font-medium text-brand-primary transition-colors hover:bg-surface"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">

                {/* Name + Email */}
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2.5 block text-sm font-medium text-ink"
                    >
                      Full Name <span className="text-brand-primary">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder=""
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2.5 block text-sm font-medium text-ink"
                    >
                      Email Address{" "}
                      <span className="text-brand-primary">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@yourcompany.co.za"
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Phone + Company */}
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2.5 block text-sm font-medium text-ink"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+27 XX XXX XXXX"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="company"
                      className="mb-2.5 block text-sm font-medium text-ink"
                    >
                      Company / Business Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder=""
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Service */}
                <div>
                  <label
                    htmlFor="service"
                    className="mb-2.5 block text-sm font-medium text-ink"
                  >
                    Service You&apos;re Interested In{" "}
                    <span className="text-brand-primary">*</span>
                  </label>
                  {/* Wrapper provides the custom dropdown arrow */}
                  <div className="relative">
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full appearance-none rounded-lg border border-line-field bg-white py-3.5 pl-4 pr-10 text-sm text-ink outline-none transition-colors focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/25"
                    >
                      <option value="" disabled>
                        Select a service...
                      </option>
                      {serviceOptionGroups.map((group) => (
                        <optgroup key={group.label} label={group.label}>
                          {group.options.map((service) => (
                            <option key={service} value={service}>
                              {service}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                      <option value={OTHER_OPTION}>{OTHER_OPTION}</option>
                    </select>
                    {/* Custom chevron */}
                    <div className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-ink-secondary">
                      <svg
                        width="10"
                        height="6"
                        viewBox="0 0 10 6"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M1 1l4 4 4-4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2.5 block text-sm font-medium text-ink"
                  >
                    Project Description{" "}
                    <span className="text-brand-primary">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project, goals, and timeline..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Error banner */}
                {status === "error" && (
                  <div className="flex items-center gap-2 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
                    <AlertCircle size={16} />
                    Something went wrong. Please try again or email us directly.
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="group inline-flex items-center gap-2 rounded-lg bg-brand-primary px-8 py-3.5 text-[0.95rem] font-semibold text-white transition-colors duration-200 hover:bg-brand-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "submitting" ? (
                    <>
                      <svg
                        className="h-4 w-4 animate-spin"
                        viewBox="0 0 24 24"
                        fill="none"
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
                  ) : (
                    <>
                      Send Message
                      <Send
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>
              </form>
            )}
          </Reveal>

          {/* ---- Sidebar ---- */}
          <Reveal delay={0.2}>
            <div className="space-y-5">

              {/* Email */}
              <div className="rounded-2xl border border-line bg-white p-6 transition-colors duration-200 hover:border-line-strong">
                <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-lg bg-surface">
                  <Mail size={18} className="text-brand-primary" />
                </div>
                <h3 className="mb-1.5 text-sm font-semibold text-ink">Email Us</h3>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-sm text-ink-secondary transition-colors hover:text-brand-primary"
                >
                  {siteConfig.email}
                </a>
              </div>

              {/* WhatsApp. Hidden when no number is configured. */}
              {siteConfig.whatsappNumber && (
                <div className="rounded-2xl border border-line bg-white p-6 transition-colors duration-200 hover:border-line-strong">
                  <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-lg bg-surface">
                    <MessageCircle size={18} className="text-brand-primary" />
                  </div>
                  <h3 className="mb-1.5 text-sm font-semibold text-ink">
                    WhatsApp
                  </h3>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ink-secondary transition-colors hover:text-brand-primary"
                  >
                    {siteConfig.whatsappDisplay}
                  </a>
                </div>
              )}

              {/* Location */}
              <div className="rounded-2xl border border-line bg-white p-6 transition-colors duration-200 hover:border-line-strong">
                <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-lg bg-surface">
                  <MapPin size={18} className="text-brand-primary" />
                </div>
                <h3 className="mb-1.5 text-sm font-semibold text-ink">Location</h3>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  Johannesburg, Gauteng
                  <br />
                  South Africa
                </p>
              </div>

              {/* Project brief pointer */}
              <div className="rounded-2xl border border-line bg-surface p-6">
                <p className="text-sm font-medium text-brand-primary">
                  Looking for a quote?
                </p>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-secondary">
                  Our project brief asks the questions we need answered to put
                  a fixed price together.
                </p>
                <Link
                  href="/start"
                  className="mt-4 inline-block text-sm font-semibold text-brand-primary"
                >
                  Start a project brief
                </Link>
              </div>

            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
