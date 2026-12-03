// The project brief at /start, as data.
//
// Every question the wizard asks lives here, so the flow is changed by
// editing this file rather than the component. Question labels double as the
// field labels in the submission, which is what keeps the email readable.
//
// Honesty rules: nothing here promises a turnaround time, a guarantee or a
// result. The brief gathers what is needed to prepare a fixed quote.

import {
  SECURITY_KIND_APP_REVIEW,
  SECURITY_KIND_ID,
  SECURITY_KIND_OPTIONS,
  SECURITY_KIND_UNSURE,
} from "@/content/packages";

export type BriefQuestion = {
  // Key in the answers object. Also the localStorage shape, so renaming one
  // invalidates saved drafts, which is handled by the version key below.
  id: string;
  label: string;
  type: "choice" | "multi" | "text" | "textarea" | "consent";
  options?: readonly string[];
  required?: boolean;
  // Shown under the label, for format hints and to mark optional questions.
  hint?: string;
  placeholder?: string;
  inputType?: "text" | "email" | "tel" | "url";
  // Checkbox wording for a consent question.
  consentText?: string;
  // Only rendered when another answer in the same step matches. A list
  // matches if the answer is any one of its values.
  showWhen?: { id: string; equals: string | string[] };
};

export type BriefStep = {
  id: string;
  title: string;
  // Shown under the step title.
  intro?: string;
  questions: BriefQuestion[];
};

// Bumped when question ids change, so an old saved draft is discarded rather
// than restored into a flow it no longer fits.
export const BRIEF_STORAGE_KEY = "nkosi-hut-brief-v2";

// ---------------------------------------------------------------------------
// Step 1: what the project is
// ---------------------------------------------------------------------------

export const briefTypes = [
  "Website",
  "Web app or business system",
  "Mobile app",
  "Testing and QA",
  "DevOps and cloud",
  "Logo or branding",
  "Security review",
  "Not sure yet",
] as const;

export type BriefType = (typeof briefTypes)[number];

export const TYPE_QUESTION: BriefQuestion = {
  id: "projectType",
  label: "What do you need?",
  type: "choice",
  options: briefTypes,
  required: true,
};

// Maps the ?service=<slug> parameter from the service pages onto a starting
// choice. "websites" covers two options here, so it lands on the simpler one.
export const SERVICE_SLUG_TO_TYPE: Record<string, BriefType> = {
  websites: "Website",
  "mobile-apps": "Mobile app",
  "testing-qa": "Testing and QA",
  "devops-cloud": "DevOps and cloud",
  design: "Logo or branding",
  "security-review": "Security review",
};

// ---------------------------------------------------------------------------
// Step 2: the branch for the chosen type
// ---------------------------------------------------------------------------

export const BRANCH_QUESTIONS: Record<BriefType, BriefQuestion[]> = {
  Website: [
    {
      id: "websiteKind",
      label: "Is this a new site or a redesign?",
      type: "choice",
      options: ["New site", "Redesign"],
      required: true,
    },
    {
      id: "currentUrl",
      label: "What is the current website address?",
      type: "text",
      inputType: "url",
      placeholder: "https://",
      required: true,
      showWhen: { id: "websiteKind", equals: "Redesign" },
    },
    {
      id: "pageCount",
      label: "Roughly how many pages do you need?",
      type: "choice",
      options: ["1 to 5", "6 to 10", "More than 10"],
      required: true,
    },
    {
      id: "websiteFeatures",
      label: "Which features do you need?",
      type: "multi",
      hint: "Choose as many as apply.",
      options: [
        "Contact form",
        "WhatsApp button",
        "Bookings",
        "Online payments",
        "Online store",
        "Blog",
        "Content I can edit myself",
      ],
    },
    {
      id: "contentReady",
      label: "Are your text and photos ready?",
      type: "choice",
      options: ["Yes", "Partly", "I need help with this"],
      required: true,
    },
    {
      id: "hasLogo",
      label: "Do you have a logo?",
      type: "choice",
      options: ["Yes", "No", "It needs updating"],
      required: true,
    },
    {
      id: "hasDomain",
      label: "Do you already own a domain name?",
      type: "choice",
      options: ["Yes", "No", "Not sure"],
      required: true,
    },
  ],

  "Web app or business system": [
    {
      id: "appPurpose",
      label: "What should it do?",
      type: "textarea",
      placeholder: "The main things people should be able to do in it.",
      required: true,
    },
    {
      id: "appUsers",
      label: "Who will use it?",
      type: "choice",
      options: ["Customers", "Staff", "Both"],
      required: true,
    },
    {
      id: "appFeatures",
      label: "Which features do you need?",
      type: "multi",
      hint: "Choose as many as apply.",
      options: [
        "Logins",
        "Payments",
        "Bookings",
        "Dashboards and reports",
        "Notifications",
        "Connecting to other software",
      ],
    },
    {
      id: "replacingSystem",
      label: "Is it replacing an existing system or spreadsheet?",
      type: "textarea",
      hint: "Optional. Tell us what you use today and what is not working.",
    },
  ],

  "Mobile app": [
    {
      id: "platforms",
      label: "Which platforms do you need?",
      type: "choice",
      options: ["iOS", "Android", "Both"],
      required: true,
    },
    {
      id: "mobilePurpose",
      label: "What should the app do?",
      type: "textarea",
      placeholder: "The main things people should be able to do in it.",
      required: true,
    },
    {
      id: "mobileFeatures",
      label: "Which features do you need?",
      type: "multi",
      hint: "Choose as many as apply.",
      options: [
        "Logins",
        "Payments",
        "Push notifications",
        "Works offline",
        "Admin dashboard",
      ],
    },
    {
      id: "similarApps",
      label: "Are there any similar apps you like?",
      type: "textarea",
      hint: "Optional. Names or links are both fine.",
    },
  ],

  "Testing and QA": [
    {
      id: "testTarget",
      label: "What is the link to the site or app?",
      type: "text",
      inputType: "url",
      placeholder: "https://",
      required: true,
    },
    {
      id: "testPriorities",
      label: "What matters most to test?",
      type: "textarea",
      placeholder:
        "The journeys that would hurt your business most if they broke.",
      required: true,
    },
    {
      id: "existingTests",
      label: "Do you have automated tests today?",
      type: "choice",
      options: ["Yes", "Some", "None", "Not sure"],
      required: true,
    },
    {
      id: "hasPipeline",
      label: "Is there a CI/CD pipeline?",
      type: "choice",
      options: ["Yes", "No", "Not sure"],
      required: true,
    },
  ],

  "DevOps and cloud": [
    {
      id: "currentHosting",
      label: "Where is it hosted today?",
      type: "textarea",
      hint: "Write 'Not sure' if you do not know. We can find out.",
      required: true,
    },
    {
      id: "devopsNeeds",
      label: "What do you need?",
      type: "multi",
      hint: "Choose as many as apply.",
      options: [
        "CI/CD pipeline",
        "Hosting migration",
        "Monitoring",
        "Infrastructure as code",
        "Ongoing care plan",
      ],
    },
  ],

  "Logo or branding": [
    {
      id: "brandBusinessName",
      label: "What is the business name?",
      type: "text",
      required: true,
    },
    {
      id: "brandNeed",
      label: "What do you need?",
      type: "choice",
      options: [
        "Logo essentials",
        "Logo design with 3 concepts",
        "Brand starter pack",
        "Not sure",
      ],
      required: true,
    },
    {
      id: "industry",
      label: "What industry are you in?",
      type: "text",
      required: true,
    },
    {
      id: "lookWords",
      label: "Which words describe the look you want?",
      type: "text",
      placeholder: "For example: bold, calm, modern",
      required: true,
    },
    {
      id: "brandExamples",
      label: "Are there examples you like?",
      type: "textarea",
      hint: "Optional. Links are welcome.",
    },
  ],

  "Security review": [
    {
      id: SECURITY_KIND_ID,
      label: "Which review do you need?",
      type: "choice",
      options: SECURITY_KIND_OPTIONS,
      required: true,
    },
    {
      id: "securityTarget",
      label: "What is the link to the site or app?",
      type: "text",
      inputType: "url",
      placeholder: "https://",
      required: true,
    },
    {
      id: "builtWith",
      label: "How was it built?",
      type: "choice",
      options: ["An AI tool", "A developer", "A website builder", "Not sure"],
      required: true,
    },
    {
      id: "sensitiveData",
      label: "Does it handle any of these?",
      type: "multi",
      hint: "Choose as many as apply.",
      options: ["Logins", "Payments", "Personal information"],
      // A website audit covers sites without logins or databases, so this
      // only applies to the app review and to visitors who are not sure yet.
      showWhen: {
        id: SECURITY_KIND_ID,
        equals: [SECURITY_KIND_APP_REVIEW, SECURITY_KIND_UNSURE],
      },
    },
    {
      id: "securityAuthorisation",
      label: "Authorisation",
      type: "consent",
      required: true,
      consentText:
        "I own this site or app, or I am authorised to request a security review of it.",
    },
  ],

  "Not sure yet": [
    {
      id: "businessDescription",
      label: "Tell us about your business and what you are trying to achieve",
      type: "textarea",
      placeholder:
        "Where you are now, and what you would like to be different.",
      required: true,
    },
  ],
};

// ---------------------------------------------------------------------------
// Steps 3 to 5
// ---------------------------------------------------------------------------

export const BUDGET_QUESTION: BriefQuestion = {
  id: "budget",
  label: "What budget range do you have in mind?",
  type: "choice",
  options: [
    "Under R5,000",
    "R5,000 to R10,000",
    "R10,000 to R25,000",
    "R25,000 to R50,000",
    "More than R50,000",
    "Not sure yet",
  ],
  required: true,
};

export const TIMELINE_QUESTION: BriefQuestion = {
  id: "timeline",
  label: "When would you like to start?",
  type: "choice",
  options: [
    "As soon as possible",
    "Within a month",
    "In 1 to 3 months",
    "Flexible",
  ],
  required: true,
};

export const ABOUT_QUESTIONS: BriefQuestion[] = [
  {
    id: "fullName",
    label: "Full name",
    type: "text",
    required: true,
  },
  {
    id: "businessName",
    label: "Business name",
    type: "text",
    hint: "Optional.",
  },
  {
    id: "email",
    label: "Email address",
    type: "text",
    inputType: "email",
    placeholder: "you@yourcompany.co.za",
    required: true,
  },
  {
    id: "phone",
    label: "WhatsApp or phone number",
    type: "text",
    inputType: "tel",
    placeholder: "0XX XXX XXXX",
    hint: "Optional. South African format.",
  },
  {
    id: "replyChannel",
    label: "How would you like us to reply?",
    type: "choice",
    options: ["Email", "WhatsApp"],
    required: true,
  },
  {
    id: "heardAbout",
    label: "How did you hear about us?",
    type: "choice",
    options: [
      "Google (search or Maps)",
      "Referral",
      "LinkedIn",
      "Social media",
      "Other",
    ],
    required: true,
  },
  {
    id: "heardAboutOther",
    label: "Where did you hear about us?",
    type: "text",
    required: true,
    showWhen: { id: "heardAbout", equals: "Other" },
  },
];

export const CONSENT_ID = "consent";

export const CONSENT_TEXT =
  "I agree that Nkosi Hut may use these details to respond to my enquiry and prepare a quote, as described in the privacy policy";

// ---------------------------------------------------------------------------
// Web address handling
// ---------------------------------------------------------------------------

// Accepts an address with or without a scheme, and requires a real hostname:
// at least one dot and a TLD of two or more letters. "abc", "abc." and
// "hello world" are all rejected; "mybusiness.co.za" is accepted.
const URL_PATTERN =
  /^(?:https?:\/\/)?(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(?::\d{2,5})?(?:[/?#]\S*)?$/i;

export function isValidUrl(value: string): boolean {
  return URL_PATTERN.test(value.trim());
}

// Adds the scheme a visitor is unlikely to type. Applied once a value has
// passed validation, so the review step and the submission both carry the
// address in a form that is safe to click.
export function normaliseUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return "";
  }
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export const URL_ERROR =
  "Enter a valid web address, for example mybusiness.co.za";

// ---------------------------------------------------------------------------
// Step assembly
// ---------------------------------------------------------------------------

// The step list depends on answers, so it is built per render rather than
// being a constant: the branch follows the type chosen in step 1, and the
// budget step is dropped when a package already fixes the starting price.
export function buildSteps(
  projectType: string,
  hasPackage = false
): BriefStep[] {
  const branch = BRANCH_QUESTIONS[projectType as BriefType] ?? [];

  const budgetStep: BriefStep[] = hasPackage
    ? []
    : [
        {
          id: "budget",
          title: "Budget",
          intro:
            "A range is enough. It tells us what to scope, and you get a fixed quote before any work starts.",
          questions: [BUDGET_QUESTION],
        },
      ];

  return [
    {
      id: "type",
      title: "What do you need?",
      intro: "Pick the closest match. You can add detail in a moment.",
      questions: [TYPE_QUESTION],
    },
    {
      id: "details",
      title: "About the project",
      intro: "These answers are what we quote from, so detail helps.",
      questions: branch,
    },
    ...budgetStep,
    {
      id: "timeline",
      title: "Timeline",
      questions: [TIMELINE_QUESTION],
    },
    {
      id: "about",
      title: "About you",
      questions: ABOUT_QUESTIONS,
    },
    {
      id: "review",
      title: "Review and submit",
      intro: "Check your answers before sending. You can edit any step.",
      questions: [],
    },
  ];
}
