// Content for the dedicated service pages under /services/[slug].
//
// This is the single source for those pages: the route builds its static
// params, metadata, visible copy and JSON-LD from here, so a page is added by
// adding an entry and nothing else.
//
// Honesty rules that this copy is written under, and that any edit must keep:
// no invented statistics, client counts, years in business, turnaround times
// or guarantees; only the four real projects already on the site, and only
// for what was actually done on them; quotes come from written briefs, never
// from calls or consultations; the studio is "Nkosi Hut" or "we", never a
// personal first name.

export type ServiceStage = {
  number: string;
  title: string;
  line: string;
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServicePrice = {
  label: string;
  price: string;
  note?: string;
  // Opens the brief at /start already set to this package. Priced tiers only:
  // a custom-quote tier has no package and so gets no button.
  packageId?: string;
  // Service slug for the package link, when the package belongs to a
  // different service than the page the tier is listed on. Defaults to the
  // page's own slug.
  packageService?: string;
};

export type ServicePage = {
  slug: string;
  // Short label used in nav, breadcrumbs and related links.
  navLabel: string;
  // H1. Names the service and the city.
  heading: string;
  metaTitle: string;
  // Kept under 160 characters for search result display.
  metaDescription: string;
  // Two sentences under the H1.
  intro: string;
  // Heading over the deliverables list. Explicit rather than derived from
  // navLabel, because lowercasing a label breaks "QA" and "DevOps".
  deliverablesHeading: string;
  deliverables: string[];
  stages: ServiceStage[];
  // Title of the matching entry in the projects array, resolved at render so
  // Selected Work stays the single source for project copy. null where no
  // project applies.
  workProjectTitle: string | null;
  // Attribution of the matching entry in the testimonials array, resolved the
  // same way. Only set where the quote is genuinely about this service.
  workQuoteAttribution?: string;
  // Shown in place of a project where none applies.
  workFallback?: {
    // Replaces the "Relevant work" eyebrow where no project applies.
    eyebrow: string;
    heading: string;
    body: string;
  };
  pricing: ServicePrice[];
  // Optional line above the standard billing note on the pricing block.
  pricingNote?: string;
  faqs: ServiceFaq[];
  // Two related slugs, linked at the foot of the page.
  related: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "websites",
    navLabel: "Websites and web apps",
    heading: "Website development in Johannesburg",
    metaTitle: "Website Development in Johannesburg | Nkosi Hut",
    metaDescription:
      "Custom, mobile first websites and web apps built on Next.js for South African businesses. Fixed quote before work starts. Starter sites from R6,500.",
    intro:
      "We design and build websites and web apps for South African businesses, from a five page starter site to a booking or management system. Every site is custom designed, built mobile first, and set up so you can keep it up to date yourself.",
    deliverablesHeading: "Included in every website build",
    deliverables: [
      "Custom design, built mobile first rather than shrunk down from a desktop layout",
      "Built on Next.js, so pages load fast and are ready for search engines",
      "Content you can edit yourself through Sanity CMS",
      "SEO setup covering titles, descriptions, sitemap and structured data",
      "Contact form and WhatsApp link wired up and tested",
      "Google Business Profile setup on starter sites",
      "Automated checks and CI/CD deployment on every build",
    ],
    stages: [
      {
        number: "01",
        title: "Plan",
        line: "We agree the page list, features and a fixed price from your written brief.",
      },
      {
        number: "02",
        title: "Build",
        line: "Design and development in short cycles, with a preview link at every stage.",
      },
      {
        number: "03",
        title: "Test",
        line: "Automated tests cover the pages and forms that matter before launch.",
      },
      {
        number: "04",
        title: "Deploy",
        line: "The site goes live through a CI/CD pipeline, not a manual upload.",
      },
      {
        number: "05",
        title: "Monitor",
        line: "Uptime monitoring, with an optional care plan for updates and backups.",
      },
    ],
    workProjectTitle: "Stencil",
    pricing: [
      {
        label: "Starter website",
        price: "from R6,500",
        note: "Up to 5 pages, with automated checks and CI/CD deployment",
      },
      {
        label: "Business website",
        price: "from R12,500",
        note: "Up to 10 pages, with content you can edit yourself",
      },
      {
        label: "Web apps and booking systems",
        price: "Custom quote",
        note: "Fixed from your written brief",
      },
    ],
    faqs: [
      {
        question: "How much does a website cost?",
        answer:
          "A starter website of up to 5 pages starts at R6,500, and a business website of up to 10 pages starts at R12,500. Web apps, booking and management systems are quoted individually. You get a fixed quote from your written brief before any work starts.",
      },
      {
        question: "Can I update the website myself?",
        answer:
          "Yes. Business websites are built with Sanity CMS, so you can edit text and images yourself without touching code. We set it up and show you how it works.",
      },
      {
        question: "Who owns the domain and the code?",
        answer:
          "You do. Domains and third party services are registered in your name and billed at cost, and the code we write for you is yours.",
      },
      {
        question: "How do payments work?",
        answer:
          "A fixed quote is agreed before work starts. A 50% deposit begins the work and the balance is due at launch.",
      },
      {
        question: "Do you work with businesses outside Johannesburg?",
        answer:
          "Yes. Nkosi Hut is based in Johannesburg and works with businesses across Gauteng and the rest of South Africa.",
      },
    ],
    related: ["design", "testing-qa"],
  },

  {
    slug: "mobile-apps",
    navLabel: "Mobile apps",
    heading: "Mobile app development in Johannesburg",
    metaTitle: "Mobile App Development in Johannesburg | Nkosi Hut",
    metaDescription:
      "iOS and Android apps built from one React Native codebase for South African businesses, from first prototype to App Store and Play Store release.",
    intro:
      "We build iOS and Android apps from a single React Native codebase, so one piece of work serves both platforms. Nkosi Hut takes an app from first prototype through to App Store and Play Store release.",
    deliverablesHeading: "Included in every app build",
    deliverables: [
      "One React Native and Expo codebase serving both iOS and Android",
      "Screen by screen design agreed before development starts",
      "Firebase backend for accounts, data and notifications",
      "Builds you can install and try on your own device during development",
      "App Store and Play Store submission handled for you",
      "Store listing assets, including icon, screenshots and description",
      "Automated tests on every build",
    ],
    stages: [
      {
        number: "01",
        title: "Plan",
        line: "We agree the screens, features and a fixed price from your written brief.",
      },
      {
        number: "02",
        title: "Build",
        line: "One codebase for both platforms, with installable builds as we go.",
      },
      {
        number: "03",
        title: "Test",
        line: "Automated tests run on every build, on both iOS and Android.",
      },
      {
        number: "04",
        title: "Deploy",
        line: "We handle submission to the App Store and the Play Store.",
      },
      {
        number: "05",
        title: "Monitor",
        line: "Crash and uptime monitoring after release, so problems surface early.",
      },
    ],
    workProjectTitle: "LJ Trading",
    pricing: [
      {
        label: "Mobile apps",
        price: "Custom quote",
        note: "Scope and price fixed from your written brief",
      },
    ],
    faqs: [
      {
        question: "How much does a mobile app cost?",
        answer:
          "Mobile apps are quoted individually, because the price follows the number of screens and the features behind them. You get a fixed quote from your written brief before any work starts.",
      },
      {
        question: "Do I need separate iOS and Android apps?",
        answer:
          "No. We build both from a single React Native codebase, so features and fixes land on both platforms from the same work.",
      },
      {
        question: "Can you publish the app to the App Store and Play Store?",
        answer:
          "Yes. We handle submission to both stores. The developer accounts are registered in your name, and their fees are billed at cost.",
      },
      {
        question: "Who owns the app and the store accounts?",
        answer:
          "You do. The code we write for you is yours, and the store and service accounts are registered in your name.",
      },
      {
        question: "How do payments work?",
        answer:
          "A fixed quote is agreed before work starts. A 50% deposit begins the work and the balance is due at launch.",
      },
    ],
    related: ["design", "testing-qa"],
  },

  {
    slug: "testing-qa",
    navLabel: "Testing and QA",
    heading: "Test automation and QA in Johannesburg",
    metaTitle: "Test Automation and QA in Johannesburg | Nkosi Hut",
    metaDescription:
      "Playwright test automation, regression suites and website audits from Nkosi Hut in Johannesburg. Led by an ISTQB certified tester. Audits from R2,500.",
    intro:
      "Nkosi Hut writes automated tests that catch problems before your customers do. We test everything we build, and we can add test coverage to software you already have.",
    deliverablesHeading: "Included in every testing engagement",
    deliverables: [
      "Automated end to end tests written with Playwright",
      "A regression suite that re-runs on every change",
      "Test coverage added to software you already have",
      "Tests wired into your CI/CD pipeline so they run on every deployment",
      "Website audit covering speed, broken links, accessibility, mobile and security",
      "A written report you can act on, not just a pass or a fail",
      "Testing led by an ISTQB certified tester",
    ],
    stages: [
      {
        number: "01",
        title: "Plan",
        line: "We agree what needs covering and a fixed price from your written brief.",
      },
      {
        number: "02",
        title: "Build",
        line: "Test cases are written against the journeys that matter to your business.",
      },
      {
        number: "03",
        title: "Test",
        line: "The suite runs against your software and every failure is reported in writing.",
      },
      {
        number: "04",
        title: "Deploy",
        line: "Tests are wired into your pipeline so they run before anything goes live.",
      },
      {
        number: "05",
        title: "Monitor",
        line: "The suite keeps running as your software changes, catching regressions early.",
      },
    ],
    workProjectTitle: null,
    workFallback: {
      eyebrow: "Our testing practice",
      heading: "Testing is part of every build",
      body: "Our testing is led by an ISTQB certified tester, and every website and app we build ships with automated tests and CI/CD deployment as standard rather than as an extra. The same suites we write for our own builds are what we add to software that already exists.",
    },
    pricing: [
      {
        label: "Website audit",
        // Same product as the tier on the security review page, so it opens
        // the same package. packageService points the link at that service,
        // because the package does not belong to this page.
        packageId: "website-audit",
        packageService: "security-review",
        price: "from R2,500",
        note: "Speed, broken links, accessibility, mobile and security checks, with a written report",
      },
      {
        label: "Test automation projects",
        price: "Custom quote",
        note: "Fixed from your written brief",
      },
    ],
    faqs: [
      {
        question: "What does a website audit include?",
        answer:
          "We run speed, broken links, accessibility, mobile and security checks, then send you a written report setting out what we found and what to do about it. Audits start at R2,500.",
      },
      {
        question: "Can you test software you did not build?",
        answer:
          "Yes. We can add automated test coverage to existing software, whoever built it, starting with the journeys that matter most to your business.",
      },
      {
        question: "What do you write the tests with?",
        answer:
          "We write automated tests with Playwright and wire them into CI/CD pipelines, so the suite runs on every change rather than only when someone remembers to run it.",
      },
      {
        question: "What testing qualifications do you have?",
        answer:
          "Our testing is led by an ISTQB certified tester. ISTQB is an internationally recognised software testing certification.",
      },
      {
        question: "Do the websites you build come with tests?",
        answer:
          "Yes. Every website and app we build ships with automated checks and CI/CD deployment as standard, from a starter site upwards, not as a paid extra.",
      },
    ],
    related: ["security-review", "devops-cloud"],
  },

  {
    slug: "devops-cloud",
    navLabel: "DevOps and cloud",
    heading: "DevOps and cloud hosting in Johannesburg",
    metaTitle: "DevOps and Cloud Hosting in Johannesburg | Nkosi Hut",
    metaDescription:
      "CI/CD pipelines, cloud hosting, uptime monitoring and hosting migrations from Nkosi Hut in Johannesburg. Care plans from R450 a month.",
    intro:
      "Nkosi Hut sets up the pipelines and hosting that get your software live safely and keep it there. That covers CI/CD with GitHub Actions, hosting on Vercel and AWS, and monitoring that tells us when something is wrong.",
    deliverablesHeading: "Included in every DevOps engagement",
    deliverables: [
      "CI/CD pipelines built with GitHub Actions",
      "Hosting set up on Vercel or AWS",
      "Infrastructure as code with Terraform",
      "Docker images so builds behave the same everywhere",
      "Uptime monitoring, so an outage is noticed rather than reported to you",
      "Hosting migrations, including domain, SSL and automatic deployments",
      "Optional care plan covering updates, backups and edits",
    ],
    stages: [
      {
        number: "01",
        title: "Plan",
        line: "We agree the hosting, pipeline and a fixed price from your written brief.",
      },
      {
        number: "02",
        title: "Build",
        line: "Infrastructure is written as code with Terraform, not clicked together by hand.",
      },
      {
        number: "03",
        title: "Test",
        line: "The pipeline runs your tests first, so a broken change never reaches production.",
      },
      {
        number: "04",
        title: "Deploy",
        line: "Every update ships through GitHub Actions. No manual uploads, no surprises.",
      },
      {
        number: "05",
        title: "Monitor",
        line: "Uptime monitoring and an optional care plan keep the site online and current.",
      },
    ],
    workProjectTitle: "FJS Holding",
    workQuoteAttribution: "FJS Holding",
    pricing: [
      {
        label: "Care plan",
        price: "R450 a month",
        note: "Hosting management, updates, backups, uptime monitoring and 1 hour of edits",
      },
      {
        label: "Care plan Plus",
        price: "R950 a month",
        note: "3 hours of edits, a monthly report and priority support",
      },
      {
        label: "Pipeline and cloud setup",
        price: "Custom quote",
        note: "Fixed from your written brief",
      },
    ],
    faqs: [
      {
        question: "What is included in a care plan?",
        answer:
          "The care plan is R450 a month and covers hosting management, updates, backups, uptime monitoring and 1 hour of edits. Care plan Plus is R950 a month and adds 3 hours of edits, a monthly report and priority support.",
      },
      {
        question: "Can you move our existing site to new hosting?",
        answer:
          "Yes. We handle the move end to end, including the domain, the SSL certificate and setting up automatic deployments. This is exactly the work we did for FJS Holding.",
      },
      {
        question: "Where will our site be hosted?",
        answer:
          "On Vercel or AWS, depending on what the project needs. The hosting accounts are registered in your name and billed at cost.",
      },
      {
        question: "What is CI/CD and why does it matter?",
        answer:
          "It means every update goes live through an automated pipeline instead of someone uploading files by hand. Your tests run first, so a broken change does not reach your customers.",
      },
      {
        question: "Do we have to take a care plan?",
        answer:
          "No. Care plans are optional. If you would rather manage hosting yourself, everything stays in your accounts and your name.",
      },
    ],
    related: ["security-review", "testing-qa"],
  },

  {
    slug: "design",
    navLabel: "Design",
    heading: "Logo and brand design in Johannesburg",
    metaTitle: "Logo and Brand Design in Johannesburg | Nkosi Hut",
    metaDescription:
      "Logos, brand identity packs and UI design in Figma from Nkosi Hut in Johannesburg. Logos from R1,800 and a brand starter pack from R3,500.",
    intro:
      "Nkosi Hut designs logos, brand identities and interfaces for South African businesses. We plan the direction with you first, then work through revisions until the detail is right.",
    deliverablesHeading: "Included in every design project",
    deliverables: [
      "Up to three logo concepts to choose a direction from",
      "Two rounds of revisions on the concept you pick, with extra concepts or revisions quoted separately",
      "Final logo supplied in all the file formats you need",
      "Colour palette and font choices documented",
      "Business card and social media assets in the brand starter pack",
      "Interface design in Figma for websites and apps",
    ],
    stages: [
      {
        number: "01",
        title: "Plan",
        line: "We agree the direction and a fixed price from your written brief.",
      },
      {
        number: "02",
        title: "Build",
        line: "Three concepts, then revisions on the one you choose.",
      },
      {
        number: "03",
        title: "Test",
        line: "The design is checked at the sizes it will really be used at.",
      },
      {
        number: "04",
        title: "Deploy",
        line: "Final files handed over in every format you need for print and screen.",
      },
      {
        number: "05",
        title: "Monitor",
        line: "The brand carries into any site or app we build for you afterwards.",
      },
    ],
    workProjectTitle: null,
    workQuoteAttribution: "ReaLogix",
    workFallback: {
      eyebrow: "Relevant work",
      heading: "ReaLogix",
      body: "We planned the direction with ReaLogix before designing anything, then worked through revisions until the detail was right.",
    },
    pricing: [
      {
        label: "Logo essentials",
        packageId: "logo-essentials",
        price: "from R1,200",
        note: "1 concept, 2 revisions and all file formats",
      },
      {
        label: "Logo design",
        packageId: "logo-design",
        price: "from R1,800",
        note: "3 concepts, 2 revisions and all file formats",
      },
      {
        label: "Brand starter pack",
        packageId: "brand-pack",
        price: "from R3,500",
        note: "Logo, colours, fonts, business card and social assets",
      },
      {
        label: "UI design",
        price: "Custom quote",
        note: "Fixed from your written brief",
      },
    ],
    pricingNote:
      "Extra concepts or revisions beyond what a tier includes are quoted separately.",
    faqs: [
      {
        question: "How many logo concepts do I get?",
        answer:
          "That depends on the tier. Logo essentials starts at R1,200 and gives you one concept with two rounds of revisions on it. Logo design starts at R1,800 and gives you three concepts to choose a direction from, also with two rounds of revisions. Extra concepts or revisions beyond that are quoted separately.",
      },
      {
        question: "What file formats do I receive?",
        answer:
          "All the formats you need for print and for screen, handed over once the logo is final.",
      },
      {
        question: "What is in the brand starter pack?",
        answer:
          "The logo, a colour palette, font choices, a business card design and social media assets. The pack starts at R3,500.",
      },
      {
        question: "Do you design interfaces as well as logos?",
        answer:
          "Yes. We design website and app interfaces in Figma, usually alongside a build.",
      },
      {
        question: "Who owns the final design?",
        answer:
          "You do. The final files are yours, in every format we supply them in.",
      },
    ],
    related: ["websites", "mobile-apps"],
  },
  {
    slug: "security-review",
    navLabel: "Security reviews",
    heading: "Website and app security reviews in Johannesburg",
    metaTitle: "Website and App Security Review in Johannesburg | Nkosi Hut",
    metaDescription:
      "Security reviews for South African websites and web apps, including AI-built sites. We check for exposed keys, open databases and weak logins. From R2,500.",
    intro:
      "Nkosi Hut reviews websites and web apps for the security gaps that are easy to ship and hard to notice, especially on sites built quickly with AI tools or left without updates for a while. You get the gaps found, a written report with findings ranked by severity, and fixes quoted separately for what you want addressed.",
    deliverablesHeading: "Included in every security review",
    deliverables: [
      "Security headers and HTTPS setup checked",
      "Exposed secrets and API keys found before someone else finds them",
      "Login, permissions and database access rules reviewed",
      "Outdated packages with known vulnerabilities identified",
      "Rate limiting and spam protection checked on your forms",
      "Backups and recovery checked",
      "A written report with findings ranked by severity",
      "Fixes for the issues found, quoted separately",
    ],
    stages: [
      {
        number: "01",
        title: "Scope and permission",
        line: "Written authorisation and an agreed scope before any testing starts.",
      },
      {
        number: "02",
        title: "Scan",
        line: "Automated checks, including dependency scanning and an OWASP ZAP baseline scan.",
      },
      {
        number: "03",
        title: "Review",
        line: "Manual review of logins, access rules and exposed secrets.",
      },
      {
        number: "04",
        title: "Fix",
        line: "We fix what is in scope, or hand your developer clear instructions.",
      },
      {
        number: "05",
        title: "Report",
        line: "A plain language report of what was found and what was fixed.",
      },
    ],
    workProjectTitle: null,
    workFallback: {
      eyebrow: "Our testing practice",
      heading: "Security checks are part of how we test",
      body: "Our testing is led by an ISTQB certified tester, and security checks sit inside the same testing practice as the automated suites we write for every build. We only test systems you own or are authorised to have tested, under written permission and an agreed scope.",
    },
    pricing: [
      {
        label: "Website audit",
        packageId: "website-audit",
        price: "from R2,500",
        note: "Includes security checks, alongside speed, broken links, accessibility and mobile. For sites without logins or databases.",
      },
      {
        label: "App security review",
        packageId: "app-security-review",
        price: "from R4,500",
        note: "For web apps with logins, payments or databases",
      },
      {
        label: "Care plan",
        price: "R450 a month",
        note: "Keeps things patched after the review",
      },
    ],
    pricingNote:
      "Fixes are quoted separately, after the review, so you see what needs doing before deciding.",
    faqs: [
      {
        question: "Is this a penetration test?",
        answer:
          "No. A security review checks for the common risks that websites and apps actually ship with, and reduces them. It is not a guarantee, and for regulated or high risk systems we recommend a certified penetration test as well.",
      },
      {
        question: "Do you review sites you did not build?",
        answer:
          "Yes, with the owner's written permission. We only test systems you own or are authorised to have tested, and the scope is agreed in writing before anything starts.",
      },
      {
        question: "What do you need from me?",
        answer:
          "Access to the site or app, access to the code or hosting where that is relevant, and written authorisation to carry out the review.",
      },
      {
        question: "Why does this matter under POPIA?",
        answer:
          "Businesses that handle personal information are required to take reasonable steps to keep it secure. A security review helps you find the gaps so that you can address them.",
      },
      {
        question: "Can you fix the issues you find?",
        answer:
          "Yes. Fixes are quoted separately after the review, so you see what needs doing and what it costs before deciding how far to go.",
      },
    ],
    related: ["testing-qa", "devops-cloud"],
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((page) => page.slug === slug);
}

export const serviceSlugs = servicePages.map((page) => page.slug);
