// Packages that the brief at /start can be opened with, via ?package=<id>.
//
// Every price here is read from the pricing data the rest of the site already
// renders, rather than retyped, so a package can never quote a figure the
// pricing sections do not. A package that points at a tier which has been
// renamed or removed throws at module load, which fails the build: that is
// deliberate, because a silently dropped package is worse than a loud stop.

import { pricing } from "@/lib/constants";
import { getServicePage } from "@/content/services";

export type BriefPackage = {
  id: string;
  // Tier name on its own. Used in the email subject.
  name: string;
  // Name and price together. This is what the visitor sees.
  label: string;
  serviceSlug: string;
  // Answers filled in when the package is chosen. Still editable afterwards.
  presets: Record<string, string>;
};

type Tier = { name: string; price: string };

// The homepage pricing array is "as const", so its tier names are a literal
// union. Typing the lookup against it turns a renamed tier into a compile
// error from tsc, naming the file and the string, instead of a crash during
// the build's page-data pass.
type HomepageTierName = (typeof pricing)[number]["name"];

function homepageTier(name: HomepageTierName): Tier {
  const tier = pricing.find((item) => item.name === name);
  if (!tier) {
    throw new Error(
      `Brief package references a homepage pricing tier that no longer exists: ${name}`
    );
  }
  return { name: tier.name, price: tier.price };
}

// Service page pricing is not "as const", so its labels are plain strings and
// the same compile-time guard is not available. This throws instead. Next
// reports a thrown error here indirectly, so the message is also written to
// the console, where it does survive.
function serviceTier(slug: string, label: string): Tier {
  const tier = getServicePage(slug)?.pricing.find(
    (item) => item.label === label
  );
  if (!tier) {
    const message = `Brief package references a ${slug} pricing tier that no longer exists: "${label}". Update src/content/packages.ts or restore the tier in src/content/services.ts.`;
    console.error(message);
    throw new Error(message);
  }
  return { name: tier.label, price: tier.price };
}

const DEFINITIONS: {
  id: string;
  serviceSlug: string;
  tier: () => Tier;
  presets: Record<string, string>;
}[] = [
  {
    id: "starter-website",
    serviceSlug: "websites",
    tier: () => homepageTier("Starter website"),
    presets: { pageCount: "1 to 5" },
  },
  {
    id: "business-website",
    serviceSlug: "websites",
    tier: () => homepageTier("Business website"),
    presets: { pageCount: "6 to 10" },
  },
  {
    id: "logo-essentials",
    serviceSlug: "design",
    tier: () => serviceTier("design", "Logo essentials"),
    presets: { brandNeed: "Logo essentials" },
  },
  {
    id: "logo-design",
    serviceSlug: "design",
    tier: () => serviceTier("design", "Logo design"),
    presets: { brandNeed: "Logo design with 3 concepts" },
  },
  {
    id: "brand-pack",
    serviceSlug: "design",
    tier: () => serviceTier("design", "Brand starter pack"),
    presets: { brandNeed: "Brand starter pack" },
  },
  {
    id: "website-audit",
    serviceSlug: "security-review",
    tier: () => serviceTier("security-review", "Website audit"),
    presets: {},
  },
  {
    id: "app-security-review",
    serviceSlug: "security-review",
    tier: () => serviceTier("security-review", "App security review"),
    presets: {},
  },
];

export const SECURITY_SERVICE_SLUG = "security-review";

// Answer id on the security branch whose options are the security package
// labels, so choosing one there is the same as arriving with that package.
export const SECURITY_KIND_ID = "securityReviewKind";

export const SECURITY_KIND_UNSURE = "Not sure";

export const briefPackages: BriefPackage[] = DEFINITIONS.map((def) => {
  const tier = def.tier();
  const label = `${tier.name}, ${tier.price}`;
  const presets = { ...def.presets };

  // A security package and the first question on that branch are the same
  // choice, so each implies the other.
  if (def.serviceSlug === SECURITY_SERVICE_SLUG) {
    presets[SECURITY_KIND_ID] = label;
  }

  return {
    id: def.id,
    name: tier.name,
    label,
    serviceSlug: def.serviceSlug,
    presets,
  };
});

export function getPackage(
  id: string | null | undefined
): BriefPackage | undefined {
  return id ? briefPackages.find((item) => item.id === id) : undefined;
}

const securityPackages = briefPackages.filter(
  (item) => item.serviceSlug === SECURITY_SERVICE_SLUG
);

// Options for the "Which review do you need?" question, in price order, with
// an unpriced escape hatch at the end.
export const SECURITY_KIND_OPTIONS: string[] = [
  ...securityPackages.map((item) => item.label),
  SECURITY_KIND_UNSURE,
];

// The option that should also reveal the logins, payments and personal
// information question.
export const SECURITY_KIND_APP_REVIEW =
  getPackage("app-security-review")?.label ?? "";

export function packageForSecurityKind(
  value: string
): BriefPackage | undefined {
  return securityPackages.find((item) => item.label === value);
}
