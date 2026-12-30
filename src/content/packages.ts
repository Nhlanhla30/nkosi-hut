// Packages that the brief at /start can be opened with, via ?package=<id>.
//
// Every price here is read from the pricing data the rest of the site already
// renders, rather than retyped, so a package can never quote a figure the
// pricing sections do not. A package that points at a tier which has been
// renamed or removed throws at module load, which fails the build: that is
// deliberate, because a silently dropped package is worse than a loud stop.

import { pricingGroups } from "@/lib/constants";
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

// The homepage pricing data is "as const", so its tier names are a literal
// union across every group. Typing the lookup against it turns a renamed tier
// into a compile error from tsc, naming the file and the string, instead of a
// crash during the build's page-data pass.
type HomepageTierName =
  (typeof pricingGroups)[number]["tiers"][number]["name"];

// Built with a loop rather than flatMap: pricingGroups is a readonly tuple of
// differently shaped groups, and mapping over that union of tuple types is
// what tsc cannot resolve.
const homepageTiers: Tier[] = [];
for (const group of pricingGroups) {
  for (const item of group.tiers) {
    homepageTiers.push({ name: item.name, price: item.price });
  }
}

function homepageTier(name: HomepageTierName): Tier {
  const tier = homepageTiers.find((item) => item.name === name);
  if (!tier) {
    throw new Error(
      `Brief package references a homepage pricing tier that no longer exists: ${name}`
    );
  }
  return tier;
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
  {
    id: "business-security-checkup",
    serviceSlug: "security-review",
    tier: () => serviceTier("security-review", "Business security check-up"),
    presets: {},
  },
  {
    id: "popia-readiness",
    serviceSlug: "popia-readiness",
    tier: () => serviceTier("popia-readiness", "POPIA readiness"),
    presets: {},
  },
  {
    id: "ai-workflow-audit",
    serviceSlug: "ai-automation",
    tier: () => serviceTier("ai-automation", "AI workflow audit"),
    presets: {},
  },
  {
    id: "ai-workshop",
    serviceSlug: "ai-automation",
    tier: () => serviceTier("ai-automation", "AI training for your team"),
    presets: {},
  },
  {
    id: "business-care",
    serviceSlug: "managed-care",
    tier: () => serviceTier("managed-care", "Business tech care"),
    presets: {},
  },
];

export const briefPackages: BriefPackage[] = DEFINITIONS.map((def) => {
  const tier = def.tier();

  return {
    id: def.id,
    name: tier.name,
    label: `${tier.name}, ${tier.price}`,
    serviceSlug: def.serviceSlug,
    presets: { ...def.presets },
  };
});

export function getPackage(
  id: string | null | undefined
): BriefPackage | undefined {
  return id ? briefPackages.find((item) => item.id === id) : undefined;
}
