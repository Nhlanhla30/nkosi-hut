import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy Policy",
  description:
    "How Nkosi Hut collects, uses and protects personal information submitted through this website, written in plain language with POPIA in mind.",
});

// Set by hand rather than from the build date: a deploy that changes nothing
// in this policy should not claim the policy was updated.
const LAST_UPDATED = "December 2026";

// Plain language, and factual. No security guarantees and no certifications
// beyond what the business actually holds.
const sections = [
  {
    heading: "Who we are",
    paragraphs: [
      `${siteConfig.legalName}, registration number ${siteConfig.registration}, is a software studio based in Johannesburg, Gauteng, South Africa. We are responsible for the personal information collected through this website. You can reach us at ${siteConfig.email}.`,
    ],
  },
  {
    heading: "What we collect",
    paragraphs: [
      "We collect the details you choose to send us through the contact form and the project brief. Depending on which you use, that can include your name, your business name, your email address, your phone or WhatsApp number, how you heard about us, and whatever you tell us about your project, your budget and your timeline.",
      "We use Vercel Web Analytics to understand how this site is used. It is cookie-free and collects aggregated, anonymous visit data: which pages were viewed, which site you arrived from, your country and your device type. It does not identify you, build a profile of you, or track you across other websites. We do not use advertising cookies or cross-site tracking anywhere on this site.",
      "We do not ask for identity numbers, bank details or card details anywhere on this site, and you should not send them to us through these forms.",
    ],
  },
  {
    heading: "Why we collect it",
    paragraphs: [
      "We use what you send us to reply to your enquiry, to ask any follow-up questions, and to prepare a quote. If you become a client, we use your contact details to carry out the work and to invoice you.",
      "We do not use your details for marketing unless you ask us to, and we do not add you to a mailing list from a contact form or a project brief.",
    ],
  },
  {
    heading: "Who processes it",
    paragraphs: [
      "Formspree delivers our form submissions to us by email. Your form answers pass through and are stored on their systems so that we can receive them.",
      "Vercel hosts this website and provides the Web Analytics described above. Standard server logs, which can include IP addresses, are generated as part of that hosting.",
      "Both are service providers acting on our behalf. We do not share your personal information with anyone else unless you ask us to, or unless we are required to by law.",
    ],
  },
  {
    heading: "Where it is processed",
    paragraphs: [
      "Formspree and Vercel operate internationally, so your information may be processed outside South Africa. We use them because they are established providers with published privacy and security practices, and we limit what we send them to what is needed to answer your enquiry.",
    ],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
      "We keep enquiries and project briefs for as long as we may still need them to follow up or to prepare a quote, and for up to two years after our last contact with you. If you become a client, we keep project and billing records for as long as South African law requires us to.",
      "You can ask us to delete your information sooner, and we will unless we are required to keep it.",
    ],
  },
  {
    heading: "We do not sell your personal information",
    paragraphs: [
      "We do not sell, rent or trade personal information to anyone, for any purpose.",
    ],
  },
  {
    heading: "Your rights",
    paragraphs: [
      "Under the Protection of Personal Information Act, you can ask us what personal information we hold about you, ask us to correct it if it is wrong, and ask us to delete it. You can also object to how we use it, and withdraw consent you have given.",
      `To make any of those requests, email us at ${siteConfig.email} and tell us what you would like done. We will respond to you and act on it where the law requires us to. If you are not satisfied with how we have handled your request, you can complain to the Information Regulator of South Africa.`,
    ],
  },
  {
    heading: "Keeping it secure",
    paragraphs: [
      "This site is served over HTTPS, and we limit access to form submissions to the people who need it to answer you. No website can promise that information is completely safe in transit or in storage, and we do not make that promise here.",
    ],
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "If we change how we handle personal information, we will update this page and change the date below.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <section className="pt-32 pb-[clamp(64px,9vw,96px)]">
      <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">

        <div className="max-w-[760px]">
          <span className="section-label">Legal</span>
          <h1 className="mt-5 text-[clamp(2.4rem,5vw,3.5rem)] font-bold leading-tight tracking-tight text-ink">
            Privacy policy
          </h1>
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-secondary">
            This explains what we collect through this website, why we collect
            it, who else handles it and what you can ask us to do about it. It
            is written in plain language, with the Protection of Personal
            Information Act in mind.
          </p>

          <div className="mt-[clamp(40px,5vw,56px)] flex flex-col gap-10">
            {sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-[1.25rem] font-bold leading-snug tracking-tight text-ink">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="mt-4 text-[1rem] leading-relaxed text-ink-secondary"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-[clamp(40px,5vw,56px)] border-t border-line pt-7">
            <p className="text-[0.9375rem] leading-relaxed text-ink-secondary">
              Last updated: {LAST_UPDATED}
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-block text-[0.9375rem] font-semibold text-brand-primary"
            >
              Questions about this policy? Get in touch
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
