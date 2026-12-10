export const siteConfig = {
  name: "Nkosi Hut",
  legalName: "Nkosi Hut (Pty) Ltd",
  registration: "2023/656746/07",
  url: "https://nkosihut.co.za",
  email: "hello@nkosihut.co.za",
  description:
    "Johannesburg software studio building websites, web apps and mobile apps for South African businesses, with automated testing and CI/CD on every build.",
  // Digits only, international format, no plus and no spaces: this is the
  // shape wa.me expects. Leave it empty to drop WhatsApp from the whole site.
  whatsappNumber: "27659906572",
  // Local format, for display to South African visitors.
  whatsappDisplay: "065 990 6572",
  links: {
    github: "https://github.com/Nhlanhla30",
    // Company LinkedIn page. Left empty on purpose: the personal profile was
    // removed from the site, and every place that reads this skips LinkedIn
    // while it is blank. Set it to a company page URL to bring it back.
    linkedin: "",
  },
};

// Stable @id for the ProfessionalService entity in the root layout. Service
// schemas on the service pages reference it instead of repeating the studio.
export const ORGANIZATION_ID = `${siteConfig.url}/#organization`;

// Form delivery endpoint, shared by the contact form and the project brief
// at /start. One constant so a Formspree change is a single edit.
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/xeelgdpb";

// Prefilled text for every WhatsApp entry point.
export const whatsappMessage =
  "Hi Nkosi Hut, I would like to discuss a project.";

// Builds a wa.me deep link with the message URL-encoded. Callers that can
// render nothing should check siteConfig.whatsappNumber first.
export function whatsappLink(message: string = whatsappMessage): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

// Every href starts with "/" so next/link routes to the homepage first and
// then lets the browser scroll to the hash, which is what makes the anchor
// links work from /about and /contact as well as from the homepage itself.
// The process section stays on the page and in the footer, just not here.
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/about" },
] as const;

// number drives the circuit graphic lookup in Services.tsx, and slug points
// each card at its page under /services. The slugs must match the entries in
// src/content/services.ts, which is where those pages get their content.
export const services = [
  {
    number: "01",
    slug: "websites",
    title: "Websites and web apps",
    description:
      "Business websites, booking platforms and internal systems built on modern frameworks. Fast on phones, set up for Google, and easy for you to update.",
    tags: ["Fast on mobile", "Easy to update", "Online payments", "SEO-ready"],
  },
  {
    number: "02",
    slug: "mobile-apps",
    title: "Mobile apps",
    description:
      "iOS and Android apps from a single codebase, taken from first prototype all the way to App Store and Play Store release.",
    tags: [
      "iOS and Android",
      "One codebase",
      "Secure backend",
      "App Store release",
    ],
  },
  {
    number: "03",
    slug: "testing-qa",
    title: "Testing and QA",
    description:
      "Automated tests that catch problems before your customers do. We test everything we build, and we can add test coverage to software you already have.",
    tags: [
      "Automated testing",
      "Regression testing",
      "Test coverage",
      "ISTQB certified",
    ],
  },
  {
    number: "04",
    slug: "devops-cloud",
    title: "DevOps and cloud",
    description:
      "CI/CD pipelines, cloud hosting and monitoring, so every update ships safely and your site stays online.",
    tags: [
      "CI/CD pipelines",
      "Cloud hosting",
      "Monitoring",
      "Infrastructure as code",
    ],
  },
  {
    number: "05",
    slug: "design",
    title: "Design",
    description:
      "Logos, brand identities and interfaces that make your business look as good as it works.",
    tags: ["Logos", "UI design", "Branding", "Brand identity"],
  },
  {
    number: "06",
    slug: "security-review",
    title: "Security reviews",
    description:
      "Find and fix the security gaps that AI-built and older sites often ship with: exposed keys, open databases and unprotected logins.",
    tags: ["OWASP", "Secrets scanning", "Dependency audits", "POPIA"],
  },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Plan",
    description:
      "We agree scope, features and a fixed price before any code is written.",
  },
  {
    number: "02",
    title: "Build",
    description:
      "Design and development in short cycles, with a preview link you can check at every stage.",
  },
  {
    number: "03",
    title: "Test",
    description:
      "Automated tests run on every change, so bugs are caught before launch, not after.",
  },
  {
    number: "04",
    title: "Deploy",
    description:
      "Every update goes live through a CI/CD pipeline. No manual uploads, no surprises.",
  },
  {
    number: "05",
    title: "Monitor",
    description:
      "Uptime monitoring and an optional care plan keep your site fast, secure and online.",
  },
] as const;

export const projects = [
  {
    number: "01",
    role: "Web app build",
    title: "Stencil",
    description:
      "A booking platform for tattoo studios. Clients book appointments and pay deposits online, with funds held securely for the artist until the session.",
  },
  {
    number: "02",
    role: "Web and mobile app build",
    title: "LJ Trading",
    description:
      "A project management system for an electrical and HVAC contracting company: a live web admin portal with role-based access for managing projects, staff and records, plus a companion Android app for teams in the field.",
  },
  {
    number: "03",
    role: "Deployment and hosting",
    title: "FJS Holding",
    description:
      "Handled deployment, DNS, SSL and hosting for this engineering firm's site, delivering a fast, secure, production-ready launch.",
  },
] as const;

// Append new clients here; the marquee derives its track length automatically.
// darkBadge marks a logo drawn for dark backgrounds: the marquee puts it on a
// solid ink card instead of bare white. Omit it for logos that read on white.
export const clients = [
  {
    name: "LJ Trading & Projects",
    logoSrc: "/images/clients/lj-trading-logo.png",
    alt: "LJ Trading and Projects logo",
    // Wordmark is white with a thin outline, invisible on the white page.
    darkBadge: true,
  },
  {
    name: "FJS Holding",
    logoSrc: "/images/clients/fjs-holding-logo.png",
    alt: "FJS Holding logo",
  },
  {
    name: "ReaLogix",
    logoSrc: "/images/clients/realogix-logo.png",
    alt: "ReaLogix logo",
  },
] as const;

// Certifications, rendered in the about page block and the footer line.
// ISTQB certifies individuals rather than companies, so entries here name
// the certification, and the prose around it says our testing is led by a
// certified tester rather than claiming the company holds it.
export const credentials = ["ISTQB Certified"] as const;

// Client quotes. The testimonial section renders nothing when this is empty,
// so a quote can be pulled by deleting its entry. Typed rather than "as const"
// so that emptiness stays a runtime question and the guard keeps its meaning.
export type Testimonial = {
  quote: string;
  attribution: string;
  context: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Nkosi Hut moved our website to new hosting and took care of the domain, SSL and deployment from start to finish. Updates now go live automatically when we push changes, and the site is monitored so we know it stays up. Quick, clear and professional throughout.",
    attribution: "FJS Holding",
    context: "Deployment and hosting",
  },
  {
    quote:
      "Nkosi Hut took the time to understand what ReaLogix stands for before designing anything. We planned the direction together, worked through the revisions until every detail was right, and the final logo captures exactly what we mean by growing on the move.",
    attribution: "ReaLogix",
    context: "Logo design",
  },
];

// Starting prices. Every figure a client sees on the homepage lives here, so
// a price change is a one-line edit and never a component change.
export const pricing = [
  {
    name: "Starter website",
    price: "from R6,500",
    features: [
      "Up to 5 pages",
      "Custom design, built mobile first",
      "Contact form and WhatsApp link",
      "Basic SEO and Google Business Profile setup",
      "Automated checks and CI/CD deployment",
    ],
    ctaLabel: "Start a project",
    ctaHref: "/start?service=websites&package=starter-website",
  },
  {
    name: "Business website",
    price: "from R12,500",
    features: [
      "Up to 10 pages",
      "Content you can edit yourself",
      "Blog and analytics",
      "Full on-page SEO",
      "Automated checks and CI/CD deployment",
    ],
    ctaLabel: "Start a project",
    ctaHref: "/start?service=websites&package=business-website",
  },
  {
    name: "Apps and systems",
    price: "Custom quote",
    features: [
      "Web apps, booking and management systems",
      "iOS and Android mobile apps",
      "Fixed quote once you complete our project brief",
    ],
    ctaLabel: "Request a quote",
    ctaHref: "/start",
  },
] as const;

// Quiet line under the pricing cards, then the billing note below it.
export const pricingNote =
  "Logos from R1,200. Care plans from R450 a month. Website audits from R2,500. App security reviews from R4,500.";

export const pricingFinePrint =
  "Domain registration and third party services are billed at cost and registered in your name.";

// Procurement line under the billing note, for corporate and public-sector
// buyers whose payment terms are set by their own process rather than ours.
export const pricingProcurementNote =
  "Corporate and public-sector clients: payment terms follow your procurement process.";
