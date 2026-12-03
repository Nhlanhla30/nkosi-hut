"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { navLinks, siteConfig } from "@/lib/constants";
import { useMobileMenu } from "@/components/layout/MobileMenuProvider";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  // Shared so the floating WhatsApp button can hide while the menu is open.
  const { open: mobileOpen, setOpen: setMobileOpen } = useMobileMenu();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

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

  const mobileLinkClass = (href: string) =>
    cn(
      "text-2xl font-light tracking-wide transition-colors duration-300",
      isActive(href)
        ? "text-brand-primary"
        : "text-ink-secondary hover:text-ink"
    );

  return (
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

        {/* Mobile toggle: relative is required so z-[60] creates a stacking context above the z-50 overlay */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="relative z-[60] md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          <AnimatePresence mode="wait" initial={false}>
            {mobileOpen ? (
              <motion.span
                key="close"
                initial={{ opacity: 0, rotate: -45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 45 }}
                transition={{ duration: 0.18 }}
                className="block"
              >
                <X size={22} className="text-ink" />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ opacity: 0, rotate: 45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: -45 }}
                transition={{ duration: 0.18 }}
                className="block"
              >
                <Menu size={22} className="text-ink" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        {/* Mobile menu overlay */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-white md:hidden"
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.055, duration: 0.35 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={mobileLinkClass(link.href)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 + navLinks.length * 0.055, duration: 0.35 }}
              >
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-block rounded-md bg-brand-primary px-8 py-3 text-base font-semibold text-white transition-colors duration-200 hover:bg-brand-primary-dark"
                >
                  Get in Touch
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </nav>
  );
}
