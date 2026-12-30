export const siteConfig = {
  name: "Nkosi Hut",
  legalName: "Nkosi Hut (Pty) Ltd",
  registration: "2023/656746/07",
  url: "https://nkosihut.co.za",
  email: "hello@nkosihut.co.za",
  description:
    "Johannesburg technology partner for small businesses: security checks, AI and automation, website and tech care, and new websites and apps built properly.",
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

// The homepage service bands.
//
// Each group leads with one flagship service, which keeps the full circuit
// card, and carries its supporting services as rows on the brand rail. That
// is what stops eleven services reading as a grid of identical cards.
//
// circuit names the graphic in ServiceCircuits.tsx. href points at the page
// that answers the card, with #pricing where the service is a tier on a page
// rather than a page of its own. No numbers anywhere: the cards are not a
// sequence and never were.

export type ServiceEntry = {
  title: string;
  description: string;
  price: string;
  href: string;
};

export type ServiceGroup = {
  id: string;
  title: string;
  promise: string;
  flagship: ServiceEntry & { circuit: string };
  also: ServiceEntry[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "protect",
    title: "Protect your business",
    promise:
      "Find and fix the gaps that put your business, your customers and their information at risk.",
    flagship: {
      circuit: "security",
      title: "Security reviews",
      description:
        "We check your website or app for the common ways people get in, then give you a written report and a fix list.",
      price: "From R2,500",
      href: "/services/security-review",
    },
    also: [
      {
        title: "Business security check-up",
        description:
          "We check the basics that stop most attacks: email accounts and passwords, the extra login code you get on your phone, backups, staff laptops and phones, and your website.",
        price: "R3,500",
        href: "/services/security-review#pricing",
      },
      {
        title: "AI-built app rescue",
        description:
          "Built your app with an AI tool? We find what is unsafe, fix it, add testing, and get it ready for real customers. Follows an app security review.",
        price: "Custom quote",
        href: "/services/security-review#pricing",
      },
      {
        title: "POPIA readiness",
        description:
          "POPIA is the law about how businesses handle people's personal information. We help you find where that information lives, lock it down, and plan for what to do if something goes wrong.",
        price: "From R6,500",
        href: "/services/popia-readiness",
      },
    ],
  },
  {
    id: "automate",
    title: "Save time with AI and automation",
    promise:
      "Let software handle the repetitive work, so your team can focus on customers.",
    flagship: {
      circuit: "automation",
      title: "AI and automation",
      description:
        "We look at how your business runs day to day, then build software that takes the repetitive jobs over: answering common questions on WhatsApp, turning enquiries into quotes, sending invoice reminders, sorting incoming email.",
      price: "Starts with a R2,500 audit",
      href: "/services/ai-automation",
    },
    also: [
      {
        title: "AI workflow audit",
        description:
          "Before anything is built, we review how your business runs, using a short questionnaire and examples you send us, then show you which tasks are worth automating.",
        price: "R2,500, credited toward a build",
        href: "/services/ai-automation#pricing",
      },
      {
        title: "AI training for your team",
        description:
          "A half-day workshop for your staff, with a simple written policy on using AI tools safely with customer information.",
        price: "R5,000",
        href: "/services/ai-automation#pricing",
      },
    ],
  },
  {
    id: "care",
    title: "Keep everything running",
    promise:
      "We look after your website, email and accounts, so you can focus on running your business.",
    flagship: {
      circuit: "care",
      title: "Website and tech care",
      description:
        "We manage your business email and accounts, keep logins secure, check your backups and monitor your website. Support is remote, and we respond to support requests within one business day.",
      price: "From R1,500 a month for up to 5 people",
      href: "/services/managed-care",
    },
    also: [
      {
        title: "Website care plans",
        description:
          "Updates, backups, uptime monitoring and a set amount of edits each month.",
        price: "From R450 a month",
        href: "/services/managed-care#pricing",
      },
    ],
  },
  {
    id: "build",
    title: "Build something new",
    promise:
      "When you need a new website, app or brand, we build it properly and test it before launch.",
    flagship: {
      circuit: "web",
      title: "Websites and web apps",
      description:
        "Business websites, booking platforms and internal systems. Fast on phones, easy for you to update, and set up for Google.",
      price: "Websites from R6,500. Web apps and booking systems: custom quote",
      href: "/services/websites",
    },
    also: [
      {
        title: "Mobile apps",
        description:
          "iOS and Android apps from one build, taken from first idea to the App Store and Play Store.",
        price: "Custom quote",
        href: "/services/mobile-apps",
      },
      {
        title: "Design",
        description:
          "Logos, brand packs, and the look of your website or app.",
        price: "From R1,200",
        href: "/services/design",
      },
    ],
  },
];

// The quieter row under the bands, for companies that already have
// developers. Deliberately not a band: these are not what most visitors
// are here for, and pretending otherwise would bury the four above.
export const softwareTeamServices = [
  {
    circuit: "test",
    title: "Testing and QA",
    description:
      "Automated tests and regression suites for software your team already runs.",
    href: "/services/testing-qa",
  },
  {
    circuit: "cloud",
    title: "DevOps and cloud",
    description:
      "Build pipelines, hosting and monitoring for teams that ship their own code.",
    href: "/services/devops-cloud",
  },
] as const;

export const servicesNotSureLine =
  "Not sure what you need? Tell us what is slowing your business down and we will point you to the right place.";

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
//
// Grouped the same way the services are, because a visitor who has just read
// the bands should find the prices in the same order. "as const" matters:
// packages.ts derives a literal union from the tier names, so renaming one
// without updating its package is a compile error rather than a silent gap.
export const pricingGroups = [
  {
    id: "protect",
    title: "Protect your business",
    tiers: [
      {
        name: "Website audit",
        price: "from R2,500",
        line: "Speed, broken links, accessibility, mobile and security checks, with a written report.",
        href: "/start?service=security-review&package=website-audit",
      },
      {
        name: "Business security check-up",
        price: "R3,500",
        line: "The basics that stop most attacks, across your accounts, devices and website.",
        href: "/start?service=security-review&package=business-security-checkup",
      },
      {
        name: "App security review",
        price: "from R4,500",
        line: "For web apps with logins, payments or customer information in a database.",
        href: "/start?service=security-review&package=app-security-review",
      },
      {
        name: "AI-built app rescue",
        price: "Custom quote",
        line: "Follows an app security review. Fixes what the review found, adds testing, and gets the app ready for customers.",
        href: "/start?service=security-review",
      },
      {
        name: "POPIA readiness",
        price: "from R6,500",
        line: "Where personal information lives, the gaps closed, and a plan if something goes wrong. The final price depends on the size of your business and how much personal information you hold.",
        href: "/start?service=popia-readiness&package=popia-readiness",
      },
    ],
  },
  {
    id: "automate",
    title: "Save time with AI and automation",
    tiers: [
      {
        name: "AI workflow audit",
        price: "R2,500",
        line: "A written list of the tasks worth automating. Credited toward a build if you go ahead.",
        href: "/start?service=ai-automation&package=ai-workflow-audit",
      },
      {
        name: "Automation build",
        price: "Custom quote",
        line: "Plus from R650 a month to run and look after it. Every build starts with the R2,500 workflow audit.",
        href: "/start?service=ai-automation",
      },
      {
        name: "AI training for your team",
        price: "R5,000",
        line: "A half-day workshop, with a written policy on using AI tools safely.",
        href: "/start?service=ai-automation&package=ai-workshop",
      },
    ],
  },
  {
    id: "care",
    title: "Keep everything running",
    tiers: [
      {
        name: "Website care",
        price: "R450 a month",
        line: "Updates, backups, uptime monitoring and 1 hour of edits each month.",
        href: "/start?service=managed-care",
      },
      {
        name: "Website care Plus",
        price: "R950 a month",
        line: "3 hours of edits, a monthly report and priority support.",
        href: "/start?service=managed-care",
      },
      {
        name: "Business tech care",
        price: "from R1,500 a month",
        line: "Up to 5 people. Email, accounts, logins, backups and website monitoring.",
        href: "/start?service=managed-care&package=business-care",
      },
    ],
  },
  {
    id: "build",
    title: "Build something new",
    tiers: [
      {
        name: "Starter website",
        price: "from R6,500",
        line: "Up to 5 pages, custom designed, tested and launched for you.",
        href: "/start?service=websites&package=starter-website",
      },
      {
        name: "Business website",
        price: "from R12,500",
        line: "Up to 10 pages, with content you can edit yourself.",
        href: "/start?service=websites&package=business-website",
      },
      {
        name: "Web apps and mobile apps",
        price: "Custom quote",
        line: "Booking systems, internal systems, and apps for iPhone and Android.",
        href: "/start",
      },
      {
        name: "Logo and brand",
        price: "from R1,200",
        line: "Logo concepts, revisions and final files. Brand starter pack from R3,500.",
        href: "/start?service=design&package=logo-essentials",
      },
    ],
  },
] as const;

// Quiet line under the pricing cards, then the billing note below it.
export const pricingNote =
  "Every price here is a starting price. The real number comes from your written brief, and it is fixed before any work starts.";

export const pricingFinePrint =
  "Domain registration and third party services are billed at cost and registered in your name.";

// Procurement line under the billing note, for corporate and public-sector
// buyers whose payment terms are set by their own process rather than ours.
export const pricingProcurementNote =
  "Corporate and public-sector clients: payment terms follow your procurement process.";
