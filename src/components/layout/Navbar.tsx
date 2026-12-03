"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { navLinks, siteConfig } from "@/lib/constants";
import { useMobileMenu } from "@/components/layout/MobileMenuProvider";
import { MenuToggle, MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  // Shared so the floating WhatsApp button can hide while the menu is open.
  const { open: mobileOpen, setOpen: setMobileOpen } = useMobileMenu();
  const pathname = usePathname();
  // Focus returns here when the menu closes.
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active only on exact page routes; anchor links (/#...) never receive active state
  const isActive = (href: string) => !href.includes("#") && pathname === href;

  // All navLinks start with "/" so Next.js Link handles them all correctly:
  // "/" and "/about" navigate to those pages; "/#services", "/#work" and
  // "/#pricing" navigate to the homepage then let the browser scroll to the
  // hash, including when the visitor is on /about or /contact.
  const desktopLinkClass = (href: string) =>
    cn(
      "text-[0.8125rem] font-light tracking-[0.05em] transition-colors duration-500",
      isActive(href)
        ? "text-brand-primary"
        : "text-ink-secondary hover:text-ink"
    );

  return (
    <>
      <nav
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-line transition-all duration-300",
        scrolled
          ? "bg-white/90 py-4 shadow-[0_1px_12px_rgba(16,32,26,0.07)] backdrop-blur-xl"
          : "bg-white py-6"
      )}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-[clamp(20px,5vw,80px)]">

        {/* Logo */}
        <Link href="/" aria-label={`${siteConfig.name} Home`}>
          <Logo size="md" />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-7 md:flex lg:gap-10">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={desktopLinkClass(link.href)}>
                {link.label}
              </Link>
            </li>
          ))}

          {/* Solid CTA */}
          <li>
            <Link
              href="/contact"
              className="inline-block rounded-md bg-brand-primary px-5 py-[0.45rem] text-[0.8125rem] font-semibold text-white transition-colors duration-200 hover:bg-brand-primary-dark"
            >
              Get in Touch
            </Link>
          </li>
        </ul>

        {/* Mobile toggle. The panel itself is a sibling of this nav, below. */}
        <MenuToggle
          open={false}
          onClick={() => setMobileOpen(true)}
          buttonRef={toggleRef}
          className="md:hidden"
        />

        </div>
      </nav>

      {/* Outside the nav on purpose: the nav carries backdrop-filter once
          scrolled, which would make this panel size to the nav instead of
          the viewport. */}
      <MobileMenu
        open={mobileOpen}
        scrolled={scrolled}
        onClose={() => setMobileOpen(false)}
        returnFocusRef={toggleRef}
      />
    </>
  );
}
