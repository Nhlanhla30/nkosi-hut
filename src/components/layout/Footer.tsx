import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { siteConfig, tools, credentials, whatsappLink } from "@/lib/constants";
import { servicePages } from "@/content/services";

// Every entry points somewhere real.
const footerLinks = {
  // Built from the content file so a new service page appears here on its own.
  services: servicePages.map((page) => ({
    label: page.navLabel,
    href: `/services/${page.slug}`,
  })),
  company: [
    { label: "About", href: "/about" },
    { label: "Our work", href: "/#work" },
    { label: "How we ship", href: "/#process" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Contact", href: "/contact" },
  ],
  // WhatsApp and LinkedIn each drop out of the column when their entry
  // in siteConfig is empty.
  connect: [
    { label: siteConfig.email, href: `mailto:${siteConfig.email}`, external: true },
    ...(siteConfig.whatsappNumber
      ? [
          {
            label: `WhatsApp: ${siteConfig.whatsappDisplay}`,
            href: whatsappLink(),
            external: true,
          },
        ]
      : []),
    ...(siteConfig.links.linkedin
      ? [
          {
            label: "LinkedIn",
            href: siteConfig.links.linkedin,
            external: true,
          },
        ]
      : []),
    { label: "GitHub", href: siteConfig.links.github, external: true },
  ],
};

const headingClass =
  "mb-5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-white/60";
const linkClass =
  "text-sm text-white/75 transition-colors hover:text-brand-lime";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink pt-16 pb-8 text-white">
      <div className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,80px)]">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">

          {/* Brand */}
          <div>
            <Logo size="md" tone="onDark" />
            <p className="mt-5 max-w-[300px] text-sm leading-relaxed text-white/75">
              Software studio in Johannesburg building, testing and shipping
              web and mobile products.
            </p>
            <p className="mt-5 text-xs leading-relaxed text-white/60">
              {siteConfig.legalName}. Reg. No. {siteConfig.registration}
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className={headingClass}>Services</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className={headingClass}>Company</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className={headingClass}>Connect</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.connect.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={`${linkClass} break-words`}
                    {...(link.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tooling and credentials */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-white/60">
              Tools we work with
            </span>
            {tools.map((tool) => (
              <span key={tool} className="text-sm text-white/75">
                {tool}
              </span>
            ))}
          </div>
          <p className="text-sm text-white/75">{credentials.join(", ")}</p>
        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <Link href="/privacy" className="transition-colors hover:text-brand-lime">
            Privacy policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
