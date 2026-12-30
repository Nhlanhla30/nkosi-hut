import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { DeliveryRail } from "@/components/sections/DeliveryRail";
import {
  getServicePage,
  servicePages,
  type ServicePage,
} from "@/content/services";
import {
  siteConfig,
  projects,
  testimonials,
  ORGANIZATION_ID,
} from "@/lib/constants";

type RouteParams = { slug: string };

// Statically generates one page per entry in the content file.
export function generateStaticParams(): RouteParams[] {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);

  if (!page) {
    return {};
  }

  const canonical = `/services/${page.slug}`;

  return {
    // absolute, because metaTitle already carries the "| Nkosi Hut" suffix
    // and the root layout would otherwise apply its template on top of it.
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "en_ZA",
      url: `${siteConfig.url}${canonical}`,
      siteName: siteConfig.name,
      title: page.metaTitle,
      description: page.metaDescription,
      // opengraph-image.tsx in this route supplies a per-service image.
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
    },
  };
}

// Service, FAQPage and BreadcrumbList in one graph. The FAQ entries are built
// from the same array the page renders, so the markup cannot drift from what
// a visitor actually sees. No review or rating markup anywhere.
function buildJsonLd(page: ServicePage) {
  const url = `${siteConfig.url}/services/${page.slug}`;

  const areaServed = [
    { "@type": "City", name: "Johannesburg" },
    { "@type": "AdministrativeArea", name: "Gauteng" },
    { "@type": "Country", name: "South Africa" },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.navLabel,
        serviceType: page.navLabel,
        description: page.metaDescription,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumbs`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${siteConfig.url}/#services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: page.navLabel,
            item: url,
          },
        ],
      },
    ],
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { slug } = await params;
  const page = getServicePage(slug);

  if (!page) {
    notFound();
  }

  // Project and quote copy is resolved from the existing arrays rather than
  // duplicated here, so Selected Work stays the single source for both.
  const project = page.workProjectTitle
    ? projects.find((p) => p.title === page.workProjectTitle)
    : undefined;
  const quote = page.workQuoteAttribution
    ? testimonials.find((t) => t.attribution === page.workQuoteAttribution)
    : undefined;

  const related = page.related
    .map((relatedSlug) => getServicePage(relatedSlug))
    .filter((item): item is ServicePage => Boolean(item));

  const quoteHref = `/start?service=${page.slug}`;

  // Both of these sections are optional, and an empty one would render as a
  // heading over nothing, which the design rules rule out.
  const ownAutomations = page.ownAutomations ?? [];
  const showWork = Boolean(project || page.workFallback);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(page)) }}
      />

      {/* ---- Hero ---- */}
      <section className="pt-32 pb-[clamp(48px,6vw,80px)]">
        <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">
          <Reveal>
            <div className="max-w-[720px]">
              <span className="section-label">Services</span>
              <h1 className="mt-5 text-[clamp(2.4rem,5vw,3.5rem)] font-bold leading-tight tracking-tight text-ink">
                {page.heading}
              </h1>
              <p className="mt-6 text-[1.0625rem] leading-relaxed text-ink-secondary">
                {page.intro}
              </p>

              {/* The box every service page opens with. Three questions a
                  visitor actually has, answered before anything else. */}
              <div
                data-plain-english
                className="mt-9 rounded-2xl border border-line bg-surface p-[clamp(20px,3vw,32px)]"
              >
                <h2 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-secondary">
                  In plain English
                </h2>
                <dl className="mt-6 flex flex-col gap-5">
                  {[
                    { term: "Who it is for", detail: page.plainEnglish.who },
                    { term: "What you get", detail: page.plainEnglish.get },
                    {
                      term: "What it costs to start",
                      detail: page.plainEnglish.from,
                    },
                  ].map((row) => (
                    <div key={row.term}>
                      <dt className="text-[0.875rem] font-semibold text-ink">
                        {row.term}
                      </dt>
                      <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-secondary">
                        {row.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
                {page.plainEnglish.note && (
                  <p className="mt-6 border-t border-line-strong pt-5 text-[0.875rem] leading-relaxed text-ink-secondary">
                    {page.plainEnglish.note}
                  </p>
                )}
              </div>

              <Link
                href={quoteHref}
                className="group mt-9 inline-flex items-center gap-2 rounded-lg bg-brand-primary px-7 py-3.5 text-[0.95rem] font-semibold text-white transition-colors duration-200 hover:bg-brand-primary-dark"
              >
                Request a quote
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- What you get ---- */}
      <section className="bg-surface py-[clamp(64px,9vw,104px)]">
        <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">
          <Reveal>
            <div className="mb-[clamp(40px,5vw,64px)] max-w-[640px]">
              <span className="section-label">What you get</span>
              <h2 className="mt-5 text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-tight tracking-tight text-ink">
                {page.deliverablesHeading}
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-2">
            {page.deliverables.map((item, i) => (
              <Reveal key={item} delay={i * 0.05} className="h-full">
                <div className="flex h-full items-start gap-3 rounded-2xl border border-line bg-white p-6">
                  <Check
                    size={18}
                    className="mt-0.5 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span className="text-[0.9375rem] leading-relaxed text-ink">
                    {item}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- How we deliver it ---- */}
      <section id="delivery" className="py-[clamp(64px,9vw,104px)]">
        <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">
          <Reveal>
            <div className="mb-[clamp(40px,5vw,64px)] max-w-[640px]">
              <span className="section-label">How we deliver it</span>
              <h2 className="mt-5 text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-tight tracking-tight text-ink">
                The same five stages, every time
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <DeliveryRail
              stages={page.stages.map((stage) => ({
                title: stage.title,
                description: stage.line,
              }))}
            />
          </Reveal>

        </div>
      </section>

      {/* ---- Relevant work ---- */}
      {showWork && (
      <section className="bg-surface py-[clamp(64px,9vw,104px)]">
        <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">
          <Reveal>
            <div className="mb-[clamp(40px,5vw,64px)] max-w-[640px]">
              <span className="section-label">
                {project
                  ? "Relevant work"
                  : page.workFallback?.eyebrow ?? "Relevant work"}
              </span>
            </div>
          </Reveal>

          <Reveal>
            <div className="mx-auto max-w-[820px] rounded-2xl border border-line bg-white p-[clamp(28px,4vw,48px)]">
              {project ? (
                <>
                  <span className="inline-block rounded-full border border-line bg-surface px-3.5 py-1 font-mono text-[0.68rem] uppercase tracking-widest text-brand-primary">
                    {project.role}
                  </span>
                  <h3 className="mt-5 text-[clamp(1.5rem,2.6vw,2rem)] font-bold leading-tight tracking-tight text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-[1rem] leading-relaxed text-ink-secondary">
                    {project.description}
                  </p>
                </>
              ) : (
                page.workFallback && (
                  <>
                    <h3 className="text-[clamp(1.5rem,2.6vw,2rem)] font-bold leading-tight tracking-tight text-ink">
                      {page.workFallback.heading}
                    </h3>
                    <p className="mt-4 text-[1rem] leading-relaxed text-ink-secondary">
                      {page.workFallback.body}
                    </p>
                  </>
                )
              )}

              {quote && (
                <figure className="mt-8 border-t border-line-strong pt-7">
                  <blockquote className="text-[1rem] font-medium leading-[1.65] text-ink">
                    {quote.quote}
                  </blockquote>
                  <figcaption className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <span className="text-[0.9375rem] font-semibold text-ink">
                      {quote.attribution}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-secondary">
                      {quote.context}
                    </span>
                  </figcaption>
                </figure>
              )}

              <Link
                href="/#work"
                className="group mt-8 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand-primary"
              >
                See more of our work
                <ArrowRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
      )}

      {/* ---- How we use it ourselves ---- */}
      {ownAutomations.length > 0 && (
        <section className="bg-surface py-[clamp(64px,9vw,104px)]">
          <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">
            <Reveal>
              <div className="mb-[clamp(40px,5vw,64px)] max-w-[640px]">
                <span className="section-label">How we use it ourselves</span>
                <h2 className="mt-5 text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-tight tracking-tight text-ink">
                  The automations we run inside Nkosi Hut
                </h2>
              </div>
            </Reveal>

            <div className="grid gap-5 md:grid-cols-2">
              {ownAutomations.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.06} className="h-full">
                  <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-8">
                    <h3 className="text-[1.0625rem] font-semibold leading-snug tracking-tight text-ink">
                      {item.title}
                    </h3>
                    <dl className="mt-6 flex flex-1 flex-col gap-5">
                      {[
                        { term: "The problem", detail: item.problem },
                        { term: "What it does", detail: item.whatItDoes },
                        { term: "The result", detail: item.result },
                      ].map((row) => (
                        <div key={row.term}>
                          <dt className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ink-secondary">
                            {row.term}
                          </dt>
                          <dd className="mt-2 text-[0.9375rem] leading-relaxed text-ink-secondary">
                            {row.detail}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---- Pricing ---- */}
      <section id="pricing" className="scroll-mt-28 py-[clamp(64px,9vw,104px)]">
        <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">
          <Reveal>
            <div className="mb-[clamp(40px,5vw,64px)] max-w-[640px]">
              <span className="section-label">Pricing</span>
              <h2 className="mt-5 text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-tight tracking-tight text-ink">
                Starting prices
              </h2>
              <p className="mt-5 text-[1rem] leading-relaxed text-ink-secondary">
                Every project gets a fixed quote from your written brief before
                work starts. A 50% deposit begins the work and the balance is
                due at launch.
              </p>
            </div>
          </Reveal>

          <div className={`grid gap-5 ${pricingGridClass(page.pricing.length)}`}>
            {page.pricing.map((tier, i) => (
              <Reveal key={tier.label} delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-8">
                  <h3 className="text-[1.05rem] font-semibold leading-snug tracking-tight text-ink">
                    {tier.label}
                  </h3>
                  <p className="mt-3 text-[clamp(1.5rem,2.4vw,1.85rem)] font-bold leading-none tracking-tight text-ink">
                    {tier.price}
                  </p>
                  {tier.note && (
                    <p className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-ink-secondary">
                      {tier.note}
                    </p>
                  )}

                  {/* Priced tiers open the brief already set to that package.
                      aria-label names the tier, because several of these
                      buttons share the same visible wording on one page. */}
                  {tier.packageId && (
                    <Link
                      href={`/start?service=${tier.packageService ?? page.slug}&package=${tier.packageId}`}
                      aria-label={`Request a quote for ${tier.label}`}
                      className="mt-7 inline-flex w-full items-center justify-center rounded-lg border border-brand-primary bg-white px-6 py-3 text-[0.9375rem] font-semibold text-brand-primary transition-colors duration-200 hover:bg-surface"
                    >
                      Request a quote
                    </Link>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-10 border-t border-line pt-7">
              {page.pricingNote && (
                <p className="mb-2.5 text-[0.9375rem] leading-relaxed text-ink">
                  {page.pricingNote}
                </p>
              )}
              <p className="text-[0.9375rem] leading-relaxed text-ink-secondary">
                Domain registration and third party services are billed at cost
                and registered in your name.
              </p>
              <Link
                href="/#pricing"
                className="group mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand-primary"
              >
                See all pricing
                <ArrowRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- FAQ ---- */}
      <section className="bg-surface py-[clamp(64px,9vw,104px)]">
        <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">
          <Reveal>
            <div className="mb-[clamp(40px,5vw,64px)] max-w-[640px]">
              <span className="section-label">Questions</span>
              <h2 className="mt-5 text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold leading-tight tracking-tight text-ink">
                Common questions
              </h2>
            </div>
          </Reveal>

          <div className="mx-auto max-w-[820px]">
            {page.faqs.map((faq, i) => (
              <Reveal key={faq.question} delay={i * 0.05}>
                <div
                  className={`py-7 ${
                    i < page.faqs.length - 1 ? "border-b border-line-strong" : ""
                  }`}
                >
                  <h3 className="text-[1.0625rem] font-semibold leading-snug tracking-tight text-ink">
                    {faq.question}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-secondary">
                    {faq.answer}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Related services ---- */}
      <section className="py-[clamp(64px,9vw,104px)]">
        <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">
          <Reveal>
            <div className="mb-[clamp(40px,5vw,64px)] max-w-[640px]">
              <span className="section-label">Related services</span>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2">
            {related.map((item, i) => (
              <Reveal key={item.slug} delay={i * 0.08} className="h-full">
                <Link
                  href={`/services/${item.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_14px_36px_rgba(16,32,26,0.08)]"
                >
                  <h3 className="text-[1.2rem] font-semibold leading-snug tracking-tight text-ink">
                    {item.navLabel}
                  </h3>
                  <p className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-ink-secondary">
                    {item.intro.split(". ")[0]}.
                  </p>
                  <span className="mt-7 inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-brand-primary">
                    Learn more
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- For your technical team ---- */}
      {/* The one place on the site where technical language is allowed, and
          concepts only: naming tooling here would fail the smoke test that
          keeps product names out of visitor-facing copy. */}
      <section className="pb-[clamp(64px,9vw,104px)]">
        <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">
          <Reveal>
            <div className="mx-auto max-w-[820px] border-t border-line pt-10">
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-secondary">
                For your technical team
              </h2>
              <ul className="mt-5 flex flex-col gap-2.5">
                {page.technicalNotes.map((note) => (
                  <li
                    key={note}
                    className="text-[0.9375rem] leading-relaxed text-ink-secondary"
                  >
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        eyebrow="Ready to start"
        headingLines={["Tell us what you need", "and we will quote it."]}
        body="Send us a written brief and we will come back with a fixed quote. A 50% deposit begins the work and the balance is due at launch."
        ctaLabel="Request a quote"
        ctaHref={quoteHref}
      />
    </>
  );
}

// Four tiers would leave an orphan on a 3-column grid, so the column count
// follows the number of tiers instead of being fixed.
function pricingGridClass(count: number): string {
  if (count === 4) {
    return "sm:grid-cols-2 lg:grid-cols-4";
  }
  return "md:grid-cols-2 lg:grid-cols-3";
}
