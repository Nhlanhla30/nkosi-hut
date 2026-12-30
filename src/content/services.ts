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

// The box at the top of every service page. Three short answers in the order
// a non-technical visitor asks them, plus the honest limit on what the
// service is, where one applies.
export type PlainEnglish = {
  who: string;
  get: string;
  from: string;
  note?: string;
};

// Automations we run inside Nkosi Hut. Written as problem, what it does and
// result, in the client's words rather than ours. No numbers unless they are
// measured: "the result" is what changed, not a percentage.
export type OwnAutomation = {
  title: string;
  problem: string;
  whatItDoes: string;
  result: string;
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
  // Rendered directly under the intro, before anything else on the page.
  plainEnglish: PlainEnglish;
  // The only place on the site where technical terms are allowed. Concepts
  // and standards, never product or vendor names: a visitor-facing page that
  // names tooling is what the smoke test guards against.
  technicalNotes: string[];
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
  // Automations we actually run ourselves. The section is omitted entirely
  // while this is empty: a heading over nothing would be worse than silence,
  // and inventing an entry to fill it would break the honesty rules.
  ownAutomations?: OwnAutomation[];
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
      "Custom, mobile first websites and web apps built on a modern web framework for South African businesses. Fixed quote before work starts. From R6,500.",
    intro:
      "We design and build websites and web apps for South African businesses, from a five page starter site to a booking or management system. Every site is custom designed, built mobile first, and set up so you can keep it up to date yourself.",
    plainEnglish: {
      who: "Any business that needs a website customers can find, trust and use on a phone.",
      get: "A custom designed site, built for phones first, with the pages and forms you need, content you can edit yourself, and your search setup done.",
      from: "Starter site from R6,500. Business site from R12,500.",
    },
    technicalNotes: [
      "Server rendered pages with static generation where the content suits it",
      "Automated smoke tests and a CI/CD pipeline on every build",
      "Structured data, sitemap and canonical URLs set per page",
      "Security headers and a content security policy",
    ],
    deliverablesHeading: "Included in every website build",
    deliverables: [
      "Custom design, built mobile first rather than shrunk down from a desktop layout",
      "Built on a modern web framework, so pages load fast and are ready for search engines",
      "Content you can edit yourself through a simple content management system",
      "SEO setup covering titles, descriptions, sitemap and structured data",
      "Contact form and WhatsApp link wired up and tested",
      "Google Business Profile setup on starter sites",
      "Automated checks and CI/CD deployment on every build",
    ],
    stages: [
      {
        title: "Plan",
        line: "We agree the page list, features and a fixed price from your written brief.",
      },
      {
        title: "Build",
        line: "Design and development in short cycles, with a preview link at every stage.",
      },
      {
        title: "Test",
        line: "Automated tests cover the pages and forms that matter before launch.",
      },
      {
        title: "Deploy",
        line: "The site goes live through a CI/CD pipeline, not a manual upload.",
      },
      {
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
          "Yes. Business websites come with a content management system, so you can edit text and images yourself without touching code. We set it up and show you how it works.",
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
    related: ["design", "security-review"],
  },

  {
    slug: "mobile-apps",
    navLabel: "Mobile apps",
    heading: "Mobile app development in Johannesburg",
    metaTitle: "Mobile App Development in Johannesburg | Nkosi Hut",
    metaDescription:
      "iOS and Android apps built from a single codebase for South African businesses, from first prototype to App Store and Play Store release.",
    intro:
      "We build iOS and Android apps from a single codebase, so one piece of work serves both platforms. Nkosi Hut takes an app from first prototype through to App Store and Play Store release.",
    plainEnglish: {
      who: "Businesses that need an app their customers or staff install on a phone.",
      get: "One build that serves iPhone and Android, designed screen by screen with you, and submitted to both stores for you.",
      from: "Custom quote, fixed from your written brief.",
    },
    technicalNotes: [
      "One shared codebase targeting both platforms",
      "Accounts, data and push notifications on a managed backend",
      "Automated tests run on every build, on both platforms",
      "Store submission, signing and release handled for you",
    ],
    deliverablesHeading: "Included in every app build",
    deliverables: [
      "One codebase serving both iOS and Android",
      "Screen by screen design agreed before development starts",
      "A secure backend for accounts, data and notifications",
      "Builds you can install and try on your own device during development",
      "App Store and Play Store submission handled for you",
      "Store listing assets, including icon, screenshots and description",
      "Automated tests on every build",
    ],
    stages: [
      {
        title: "Plan",
        line: "We agree the screens, features and a fixed price from your written brief.",
      },
      {
        title: "Build",
        line: "One codebase for both platforms, with installable builds as we go.",
      },
      {
        title: "Test",
        line: "Automated tests run on every build, on both iOS and Android.",
      },
      {
        title: "Deploy",
        line: "We handle submission to the App Store and the Play Store.",
      },
      {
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
          "No. We build both from a single codebase, so features and fixes land on both platforms from the same work.",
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
      "Test automation, regression suites and website audits from Nkosi Hut in Johannesburg. Led by an ISTQB certified tester. Audits from R2,500.",
    intro:
      "Nkosi Hut writes automated tests that catch problems before your customers do. We test everything we build, and we can add test coverage to software you already have.",
    plainEnglish: {
      who: "Companies with their own developers, or anyone with software they cannot afford to break.",
      get: "Automated tests covering the journeys that matter to your business, a suite that re-runs on every change, and a written report you can act on.",
      from: "Website audit from R2,500. Test automation projects on custom quote.",
    },
    technicalNotes: [
      "End to end suites, regression suites and smoke tests",
      "Tests wired into your CI/CD pipeline so they gate every deployment",
      "Accessibility and performance checks included in the audit",
      "Testing led by an ISTQB certified tester",
    ],
    deliverablesHeading: "Included in every testing engagement",
    deliverables: [
      "Automated end to end tests covering the journeys your customers use",
      "A regression suite that re-runs on every change",
      "Test coverage added to software you already have",
      "Tests wired into your CI/CD pipeline so they run on every deployment",
      "Website audit covering speed, broken links, accessibility, mobile and security",
      "A written report you can act on, not just a pass or a fail",
      "Testing led by an ISTQB certified tester",
    ],
    stages: [
      {
        title: "Plan",
        line: "We agree what needs covering and a fixed price from your written brief.",
      },
      {
        title: "Build",
        line: "Test cases are written against the journeys that matter to your business.",
      },
      {
        title: "Test",
        line: "The suite runs against your software and every failure is reported in writing.",
      },
      {
        title: "Deploy",
        line: "Tests are wired into your pipeline so they run before anything goes live.",
      },
      {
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
          "We write automated tests with industry standard test automation tooling and wire them into CI/CD pipelines, so the suite runs on every change rather than only when someone remembers to run it.",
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
      "CI/CD pipelines, cloud hosting, uptime monitoring and hosting migrations from Nkosi Hut in Johannesburg, for teams that ship their own code.",
    intro:
      "Nkosi Hut sets up the pipelines and hosting that get your software live safely and keep it there. That covers CI/CD pipelines, hosting on reliable cloud infrastructure, and monitoring that tells us when something is wrong.",
    plainEnglish: {
      who: "Teams that write their own code and need it to ship safely and stay online.",
      get: "Build pipelines, hosting set up in your own accounts, uptime monitoring, and hosting migrations handled for you.",
      from: "Custom quote. Looking for someone to look after your website instead? That is on the care page, from R450 a month.",
    },
    technicalNotes: [
      "CI/CD pipelines that run your tests before anything reaches production",
      "Infrastructure as code, so the setup is repeatable and reviewable",
      "Containerised builds for parity between local and production",
      "Uptime monitoring and alerting",
    ],
    deliverablesHeading: "Included in every DevOps engagement",
    deliverables: [
      "CI/CD pipelines, so every update ships the same way every time",
      "Hosting set up on reliable cloud infrastructure",
      "Infrastructure as code, so your setup is repeatable and documented",
      "Containerised builds, so they behave the same everywhere",
      "Uptime monitoring, so an outage is noticed rather than reported to you",
      "Hosting migrations, including domain, SSL and automatic deployments",
      "Optional care plan covering updates, backups and edits",
    ],
    stages: [
      {
        title: "Plan",
        line: "We agree the hosting, pipeline and a fixed price from your written brief.",
      },
      {
        title: "Build",
        line: "Infrastructure is written as code, not clicked together by hand.",
      },
      {
        title: "Test",
        line: "The pipeline runs your tests first, so a broken change never reaches production.",
      },
      {
        title: "Deploy",
        line: "Every update ships through an automated pipeline. No manual uploads, no surprises.",
      },
      {
        title: "Monitor",
        line: "Uptime monitoring and an optional care plan keep the site online and current.",
      },
    ],
    workProjectTitle: "FJS Holding",
    workQuoteAttribution: "FJS Holding",
    pricing: [
      {
        label: "Pipeline and cloud setup",
        price: "Custom quote",
        note: "Fixed from your written brief",
      },
      {
        label: "Hosting migration",
        price: "Custom quote",
        note: "Domain, SSL and automatic deployments handled for you",
      },
    ],
    pricingNote:
      "Looking for someone to look after a website rather than build the pipeline for it? That is on the website and tech care page, from R450 a month.",
    faqs: [
      {
        question: "Do you also look after the site afterwards?",
        answer:
          "Yes, on a care plan. Website care is R450 a month and covers hosting management, updates, backups, uptime monitoring and 1 hour of edits. Business tech care, from R1,500 a month, adds your business email, staff accounts and logins. Both live on the website and tech care page.",
      },
      {
        question: "Can you move our existing site to new hosting?",
        answer:
          "Yes. We handle the move end to end, including the domain, the SSL certificate and setting up automatic deployments. This is exactly the work we did for FJS Holding.",
      },
      {
        question: "Where will our site be hosted?",
        answer:
          "On established cloud hosting, chosen to suit what the project needs. The hosting accounts are registered in your name and billed at cost.",
      },
      {
        question: "What is CI/CD and why does it matter?",
        answer:
          "It means every update goes live through an automated pipeline instead of someone uploading files by hand. Your tests run first, so a broken change does not reach your customers.",
      },
      {
        question: "Do we have to take a care plan?",
        answer:
          "No. Care plans are optional. If your team would rather manage hosting yourselves, everything stays in your accounts and your name.",
      },
    ],
    related: ["testing-qa", "managed-care"],
  },

  {
    slug: "design",
    navLabel: "Design",
    heading: "Logo and brand design in Johannesburg",
    metaTitle: "Logo and Brand Design in Johannesburg | Nkosi Hut",
    metaDescription:
      "Logos, brand identity packs and UI design from Nkosi Hut in Johannesburg. Logos from R1,800 and a brand starter pack from R3,500.",
    intro:
      "Nkosi Hut designs logos, brand identities and interfaces for South African businesses. We plan the direction with you first, then work through revisions until the detail is right.",
    plainEnglish: {
      who: "Businesses that need a logo, a full brand, or the look of a website or app.",
      get: "Concepts to choose a direction from, revisions until the detail is right, and final files in every format you need for print and screen.",
      from: "Logo essentials from R1,200. Brand starter pack from R3,500.",
    },
    technicalNotes: [
      "Source files handed over alongside the exported assets",
      "Type scale, colour values and spacing documented",
      "Interface designs supplied screen by screen, ready to build from",
    ],
    deliverablesHeading: "Included in every design project",
    deliverables: [
      "Up to three logo concepts to choose a direction from",
      "Two rounds of revisions on the concept you pick, with extra concepts or revisions quoted separately",
      "Final logo supplied in all the file formats you need",
      "Colour palette and font choices documented",
      "Business card and social media assets in the brand starter pack",
      "Interface design for websites and apps, screen by screen",
    ],
    stages: [
      {
        title: "Plan",
        line: "We agree the direction and a fixed price from your written brief.",
      },
      {
        title: "Build",
        line: "Three concepts, then revisions on the one you choose.",
      },
      {
        title: "Test",
        line: "The design is checked at the sizes it will really be used at.",
      },
      {
        title: "Deploy",
        line: "Final files handed over in every format you need for print and screen.",
      },
      {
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
          "Yes. We design website and app interfaces, usually alongside a build.",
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
      "Security reviews for South African websites and apps, including AI-built ones. We find the gaps that let people in, and tell you how to close them. From R2,500.",
    intro:
      "We check your website or app for the common ways people get in, then tell you what we found in plain language and what it would take to fix. This is worth doing if your site was built quickly with an AI tool, or has been left without updates for a while.",
    plainEnglish: {
      who: "Any business with a website, an online system, or an app built quickly with an AI tool.",
      get: "Your site or app checked for the common ways people get in, a written report ranked by what matters most, and a fix list. Fixes are quoted separately.",
      from: "Website audit from R2,500. Business security check-up R3,500. App security review from R4,500. An app rescue is quoted on what the review finds.",
      note: "A review reduces common risks. It is not a guarantee, and it is not a full penetration test. We only test systems you own or are authorised to have tested, under written permission.",
    },
    technicalNotes: [
      "OWASP aligned review of the common web application risks",
      "Dependency scanning for packages with known vulnerabilities",
      "Secrets and API key exposure checked across the code and the browser bundle",
      "Authentication, session and access rule review, including MFA coverage",
      "Security headers, HTTPS setup and rate limiting checked",
    ],
    deliverablesHeading: "Included in every security review",
    deliverables: [
      "Your logins checked, including the extra code you get on your phone, called MFA",
      "Passwords and keys that have been left exposed, found before someone else finds them",
      "Database and file access rules reviewed, so strangers cannot read what they should not",
      "Out of date parts of your site with known weaknesses identified",
      "Spam and abuse protection checked on your forms",
      "Backups checked, including whether you could actually restore from them",
      "A written report, ranked by what matters most, in language you can act on",
      "Fixes quoted separately, so you decide how far to go",
    ],
    stages: [
      {
        title: "Scope and permission",
        line: "Written authorisation and an agreed scope before any testing starts.",
      },
      {
        title: "Scan",
        line: "Automated checks across your site, its parts and the way it is set up.",
      },
      {
        title: "Review",
        line: "We go through logins, access rules and exposed passwords by hand.",
      },
      {
        title: "Fix",
        line: "We fix what is in scope, or hand your developer clear instructions.",
      },
      {
        title: "Report",
        line: "A plain language report of what was found and what was fixed.",
      },
    ],
    workProjectTitle: null,
    workFallback: {
      eyebrow: "How we work on this",
      heading: "Security checks are part of how we test",
      body: "Our testing is led by an ISTQB certified tester, and security checks sit inside the same testing practice as the automated suites we write for every build. We only test systems you own or are authorised to have tested, under written permission and an agreed scope.",
    },
    pricing: [
      {
        label: "Website audit",
        packageId: "website-audit",
        price: "from R2,500",
        note: "Security checks alongside speed, broken links, accessibility and mobile. For sites without logins or databases.",
      },
      {
        label: "Business security check-up",
        packageId: "business-security-checkup",
        price: "R3,500",
        note: "The basics that stop most attacks: email accounts and passwords, the extra login code, backups, staff laptops and phones, and your website.",
      },
      {
        label: "App security review",
        packageId: "app-security-review",
        price: "from R4,500",
        note: "For web apps with logins, payments or customer information in a database.",
      },
      {
        // No package: the scope of a rescue is whatever the review turns up,
        // so this routes through the brief and keeps its budget step.
        label: "AI-built app rescue",
        price: "Custom quote",
        note: "Comes after an app security review from R4,500. We fix what is unsafe, add testing, and get the app ready for real customers.",
      },
    ],
    pricingNote:
      "Fixes are quoted separately, after the review, so you see what needs doing before deciding. Keeping things patched afterwards is what the care plans are for.",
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
        question: "What is the business security check-up?",
        answer:
          "It is for businesses that want the basics covered rather than a deep look at one app. We check your email accounts and passwords, the extra login code on your phone, your backups, your staff laptops and phones, and your website. You get a written report and a simple fix list. It is R3,500.",
      },
      {
        question: "I built my app with an AI tool. Is that a problem?",
        answer:
          "Not in itself, but these apps often go live with keys on display, databases anyone can read and logins that do not really check anything. We find what is unsafe, and the app rescue fixes it, adds testing and gets the app ready for real customers. The rescue follows an app security review from R4,500, and it is quoted on what that review finds.",
      },
      {
        question: "Can you fix the issues you find?",
        answer:
          "Yes. Fixes are quoted separately after the review, so you see what needs doing and what it costs before deciding how far to go.",
      },
    ],
    related: ["testing-qa", "devops-cloud"],
  },

  {
    slug: "popia-readiness",
    navLabel: "POPIA readiness",
    heading: "POPIA readiness in Johannesburg",
    metaTitle: "POPIA Readiness for Small Businesses | Nkosi Hut",
    metaDescription:
      "We help South African businesses find where personal information lives, lock it down, and plan for a breach. The technical side of POPIA. From R6,500.",
    intro:
      "POPIA is the South African law about how businesses handle people's personal information. We handle the technical side: finding where that information lives in your business, locking it down, and putting a plan in place for what to do if something goes wrong.",
    plainEnglish: {
      who: "Any South African business that keeps customer or staff personal information, on a computer or on paper.",
      get: "A map of where personal information lives in your business, the technical gaps closed, a written plan for what to do if information is lost or stolen, and a checklist of what is left for your attorney to sign off.",
      from: "From R6,500. The final price depends on the size of your business and how much personal information you hold.",
      note: "We handle the technical side. Legal documents should be reviewed by an attorney, and we are happy to work alongside yours.",
    },
    technicalNotes: [
      "Data flow mapping and a record of processing activities",
      "Access control review and MFA coverage on every system holding personal information",
      "Encryption in transit and at rest, with retention and deletion rules agreed",
      "An incident response runbook for a suspected breach",
      "Dependency scanning and security headers on anything public facing",
    ],
    deliverablesHeading: "Included in every POPIA readiness engagement",
    deliverables: [
      "A map of where personal information lives: which systems hold it, who can see it, and why",
      "Access tightened, so staff can only reach the information their job needs",
      "The extra login code, called MFA, switched on across the accounts that matter",
      "Backups checked, and rules agreed for how long information is kept before it is deleted",
      "A written plan for what to do if information is lost or stolen, and who has to be told",
      "A checklist of what is left for your attorney to review and sign off",
      "A plain language report you can hand to your team",
    ],
    stages: [
      {
        title: "Scope",
        line: "We agree what is in scope and a fixed price from your written brief.",
      },
      {
        title: "Map",
        line: "We work through where personal information enters, sits and leaves your business.",
      },
      {
        title: "Tighten",
        line: "We close the technical gaps: who can reach what, logins, backups and retention.",
      },
      {
        title: "Plan",
        line: "We write the breach plan and the checklist for your attorney.",
      },
      {
        title: "Report",
        line: "A plain language report of what changed and what is left to do.",
      },
    ],
    workProjectTitle: null,
    workFallback: {
      eyebrow: "How we work on this",
      heading: "Security and POPIA sit in the same practice",
      body: "POPIA readiness uses the same review practice as our security work, which is led by an ISTQB certified tester. We only test systems you own or are authorised to have tested, under written permission and an agreed scope. We do not give legal advice, and we will say so plainly whenever a question belongs with your attorney.",
    },
    pricing: [
      {
        label: "POPIA readiness",
        packageId: "popia-readiness",
        price: "from R6,500",
        note: "Where personal information lives, the technical gaps closed, and a written plan for what to do if something goes wrong. The final price depends on the size of your business and how much personal information you hold.",
      },
      {
        label: "Business security check-up",
        packageId: "business-security-checkup",
        packageService: "security-review",
        price: "R3,500",
        note: "The basics that stop most attacks. Often the right first step before the full POPIA work.",
      },
      {
        label: "Business tech care",
        packageId: "business-care",
        packageService: "managed-care",
        price: "from R1,500 a month",
        note: "Keeps access, backups and updates in order after the work is done.",
      },
    ],
    pricingNote:
      "We handle the technical side of POPIA. Legal documents, including your privacy policy and your contracts, should be reviewed by an attorney. We are happy to work alongside yours.",
    faqs: [
      {
        question: "Will this make my business POPIA compliant?",
        answer:
          "No supplier can make you compliant on its own. Compliance is your business's ongoing responsibility, not something that can be handed to you. We handle the technical safeguards and the practical steps: where personal information lives, who can reach it, how it is protected, and what to do if something goes wrong. Legal documents should be reviewed by an attorney, and we are happy to work alongside yours.",
      },
      {
        question: "What counts as personal information?",
        answer:
          "Names, contact details, addresses, ID numbers, payment details, and anything else that identifies a person. It counts whether it sits in a system, in a spreadsheet, or in a filing cabinet.",
      },
      {
        question: "We are a small business. Does POPIA still apply to us?",
        answer:
          "Yes. The law applies to any business that handles personal information, whatever its size. What is reasonable for a five person business is different from what is reasonable for a bank, which is why we start by looking at what you actually hold.",
      },
      {
        question: "Do you give legal advice?",
        answer:
          "No. We are not attorneys, and we do not draft or approve legal documents. We handle the technical and practical side, and we give your attorney a clear picture of what is in place so their work is quicker.",
      },
      {
        question: "What does it cost?",
        answer:
          "POPIA readiness starts at R6,500. You get a fixed quote from your written brief before any work starts. A 50% deposit begins the work and the balance is due on completion.",
      },
    ],
    related: ["security-review", "managed-care"],
  },

  {
    slug: "ai-automation",
    navLabel: "AI and automation",
    heading: "AI and automation for small businesses in Johannesburg",
    metaTitle: "AI and Business Automation in Johannesburg | Nkosi Hut",
    metaDescription:
      "We find the repetitive work in your business and build software that takes it over. Workflow audit R2,500, credited toward a build if you go ahead.",
    intro:
      "Most small businesses lose hours every week to the same handful of tasks. We look at how your business runs day to day, show you which of those tasks software could take over, then build it and look after it.",
    plainEnglish: {
      who: "Small businesses where the same tasks get done by hand every day.",
      get: "A clear list of the tasks software could take over, then the automations built, connected to the tools you already use, and looked after once they are running.",
      from: "An audit is R2,500, credited toward a build if you go ahead.",
      note: "What an automation saves depends on your business, so we show you the tasks it takes over rather than quoting a figure.",
    },
    technicalNotes: [
      "Workflow automation connected over documented APIs and webhooks",
      "Retrieval over your own documents, with sources carried through to the output",
      "Prompt and output logging, with human review on anything customer facing",
      "An acceptable use policy covering customer information in AI tools",
    ],
    deliverablesHeading: "Included in every automation project",
    deliverables: [
      "A written list of the tasks worth automating, in the order we would do them",
      "The automation built and connected to the tools you already use",
      "Answers drawn from your own documents and prices, rather than guessed",
      "A person checks anything a customer sees, until you are satisfied it is right",
      "Clear limits on what the automation is allowed to do on its own",
      "A simple written policy on using AI tools safely with customer information",
      "Running costs explained up front, before anything is built",
    ],
    stages: [
      {
        title: "Review",
        line: "We review how your business runs, using a short questionnaire and examples you send us.",
      },
      {
        title: "Plan",
        line: "We agree which tasks to automate first, and a fixed price for building them.",
      },
      {
        title: "Build",
        line: "The automation is built and connected to the tools you already use.",
      },
      {
        title: "Test",
        line: "We run it against real examples from your business and correct what it gets wrong.",
      },
      {
        title: "Monitor",
        line: "We watch how it performs once it is live, and adjust it as your business changes.",
      },
    ],
    workProjectTitle: null,
    // Empty on purpose. The first entry goes in once we have built the
    // automation, not before.
    ownAutomations: [],
    pricing: [
      {
        label: "AI workflow audit",
        packageId: "ai-workflow-audit",
        price: "R2,500",
        note: "We review how your business runs and give you a written list of the tasks worth automating. Credited toward a build if you go ahead.",
      },
      {
        label: "Automation build",
        price: "Custom quote",
        note: "Plus from R650 a month to run and look after. Every build starts with the R2,500 workflow audit, and the price is fixed from what that audit finds.",
      },
      {
        label: "AI training for your team",
        packageId: "ai-workshop",
        price: "R5,000",
        note: "A half-day workshop for your staff, with a written policy on using AI tools safely with customer information.",
      },
    ],
    pricingNote:
      "What an automation saves depends on your business, so we show you which tasks it takes over rather than quoting a figure. Third party running costs are billed at cost and registered in your name.",
    faqs: [
      {
        question: "How much time will this save us?",
        answer:
          "It depends on your business. The audit shows exactly which tasks the automation takes over and how often they come up, so you can weigh that against your own numbers.",
      },
      {
        question: "What is the workflow audit?",
        answer:
          "We review how your business runs, using a short questionnaire and examples you send us. You get a written list of the tasks worth automating, in the order we would do them. It is R2,500, and it is credited toward a build if you go ahead.",
      },
      {
        question: "Is our customer information safe in an AI tool?",
        answer:
          "That depends on the tool and how it is set up, which is why we agree the rules before anything is built. We set limits on what information the automation can reach, and the workshop includes a written policy your staff can follow.",
      },
      {
        question: "What does it cost to run?",
        answer:
          "Builds are quoted on scope, plus from R650 a month to run and look after. Every build starts with the R2,500 workflow audit, which tells us what we are quoting on and is credited toward the build. Third party running costs are billed at cost and registered in your name.",
      },
      {
        question: "Can the automation answer customers on its own?",
        answer:
          "It can, but we do not start there. A person checks anything a customer sees until you are satisfied it is getting it right, and you decide when to let it answer on its own.",
      },
    ],
    related: ["managed-care", "websites"],
  },

  {
    slug: "managed-care",
    navLabel: "Website and tech care",
    heading: "Website and business tech care in Johannesburg",
    metaTitle: "Website and Business Tech Care in Johannesburg | Nkosi Hut",
    metaDescription:
      "We look after your website, business email and staff accounts. Updates, backups, secure logins and monitoring. Website care from R450 a month.",
    intro:
      "Most small businesses have a website, business email and a handful of staff accounts, and nobody whose job it is to look after them. We take that on: updates, backups, secure logins and monitoring, with one place to send a problem.",
    plainEnglish: {
      who: "Businesses with a website, business email and a handful of staff accounts, and nobody whose job it is to look after them.",
      get: "Your website kept updated and monitored, your business email and accounts managed, logins kept secure, backups checked, and a person to contact when something stops working.",
      from: "Website care from R450 a month. Business tech care from R1,500 a month for up to 5 people.",
      note: "Support is remote. We respond to support requests within one business day.",
    },
    technicalNotes: [
      "Patch and dependency updates on a schedule, with a record of what changed",
      "Identity and access management, including MFA enforcement",
      "Backup verification by periodic restore tests, not just a green tick",
      "Uptime monitoring and alerting, with notes kept on every incident",
    ],
    deliverablesHeading: "Included in every care plan",
    deliverables: [
      "Your website kept updated, backed up and monitored",
      "Business email and staff accounts managed, including people joining and leaving",
      "The extra login code, called MFA, switched on and kept on",
      "Backups checked by restoring them, rather than assumed to be working",
      "Security updates applied on a schedule, not when something breaks",
      "A set amount of website edits each month",
      "One place to send a problem, with a reply within one business day",
    ],
    stages: [
      {
        title: "Review",
        line: "We look at what you have: website, email, accounts, devices and backups.",
      },
      {
        title: "Secure",
        line: "We tighten logins and switch on the extra login code across your accounts.",
      },
      {
        title: "Maintain",
        line: "Updates and backups run to a schedule, and we test that backups restore.",
      },
      {
        title: "Watch",
        line: "Your website is monitored, so an outage is noticed rather than reported to you.",
      },
      {
        title: "Support",
        line: "You send us a problem and we reply within one business day. Support is remote.",
      },
    ],
    workProjectTitle: "FJS Holding",
    workQuoteAttribution: "FJS Holding",
    pricing: [
      {
        label: "Website care",
        price: "R450 a month",
        note: "Hosting management, updates, backups, uptime monitoring and 1 hour of edits.",
      },
      {
        label: "Website care Plus",
        price: "R950 a month",
        note: "3 hours of edits, a monthly report and priority support.",
      },
      {
        label: "Business tech care",
        packageId: "business-care",
        price: "from R1,500 a month",
        note: "Up to 5 people. Email and accounts managed, logins kept secure, backups checked and your website monitored.",
      },
    ],
    pricingNote:
      "Business tech care covers up to 5 people. More people are quoted on the same basis. Email licences and other third party services are billed at cost and registered in your name.",
    faqs: [
      {
        question: "What is the difference between website care and business tech care?",
        answer:
          "Website care looks after your website: updates, backups, uptime monitoring and a set amount of edits each month, from R450. Business tech care covers the rest of your technology as well, including business email, staff accounts and logins, from R1,500 a month for up to 5 people.",
      },
      {
        question: "Do you come to our offices?",
        answer:
          "No. Support is remote. We respond to support requests within one business day.",
      },
      {
        question: "What happens when a staff member joins or leaves?",
        answer:
          "We set up or close their account, move their email where it needs to go, and remove their access. Tell us and we handle it.",
      },
      {
        question: "Do we have to have built our website with you?",
        answer:
          "No. We look after websites we did not build. We review what is there first and tell you if anything needs fixing before the plan starts.",
      },
      {
        question: "Can we cancel?",
        answer:
          "Yes. Care plans run month to month. Your hosting, domain and service accounts are registered in your name, so nothing is locked to us.",
      },
    ],
    related: ["security-review", "ai-automation"],
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((page) => page.slug === slug);
}

export const serviceSlugs = servicePages.map((page) => page.slug);
