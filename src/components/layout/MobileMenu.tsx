"use client";

import { RefObject, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Mail, MessageCircle } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import {
  navLinks,
  serviceGroups,
  siteConfig,
  softwareTeamServices,
  whatsappLink,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

// The mobile menu is rendered as a sibling of the navbar, never inside it.
// The navbar gains backdrop-filter once scrolled, and a filter establishes a
// containing block for fixed descendants, which would size this panel to the
// navbar instead of the viewport.

const SERVICES_HREF = "/#services";

// Two lines that rotate into a cross. Transform and opacity only, and a
// 44x44 box so the tap target clears the minimum regardless of icon size.
export function MenuToggle({
  open,
  onClick,
  buttonRef,
  className,
}: {
  open: boolean;
  onClick: () => void;
  buttonRef?: RefObject<HTMLButtonElement>;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const motionClass = reduce ? "" : "transition-transform duration-300";

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      className={cn(
        "relative flex h-11 w-11 shrink-0 items-center justify-center",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn("absolute h-[1.5px] w-5 rounded-full bg-ink", motionClass)}
        style={{
          transform: open ? "rotate(45deg)" : "translateY(-3.5px)",
        }}
      />
      <span
        aria-hidden="true"
        className={cn("absolute h-[1.5px] w-5 rounded-full bg-ink", motionClass)}
        style={{
          transform: open ? "rotate(-45deg)" : "translateY(3.5px)",
        }}
      />
    </button>
  );
}

// A node sitting on the rail. The current route is filled lime inside a brand
// ring; everything else is a hollow hairline circle on white.
function RailNode({
  current,
  size = "lg",
}: {
  current: boolean;
  size?: "lg" | "sm";
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute top-1/2 -translate-y-1/2 rounded-full",
        size === "lg" ? "left-0 h-3 w-3" : "left-10 h-2 w-2",
        current
          ? "border-2 border-brand-primary bg-brand-lime"
          : "border border-line-strong bg-white"
      )}
    />
  );
}

export function MobileMenu({
  open,
  scrolled,
  onClose,
  returnFocusRef,
}: {
  open: boolean;
  scrolled: boolean;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLButtonElement>;
}) {
  const pathname = usePathname();
  const reduce = useReducedMotion();

  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const hasOpened = useRef(false);

  const [servicesOpen, setServicesOpen] = useState(false);

  const onServicePage = pathname.startsWith("/services/");

  // Anchor links never read as current: they point at a section of the
  // homepage, not a route. The services row is current on any service page.
  const isCurrent = (href: string) => {
    if (href === SERVICES_HREF) {
      return onServicePage;
    }
    if (href.includes("#")) {
      return false;
    }
    return pathname === href;
  };

  // Reopening starts from a predictable state: collapsed, unless the visitor
  // is on a service page, where the branch is where they already are.
  useEffect(() => {
    if (open) {
      setServicesOpen(onServicePage);
    }
  }, [open, onServicePage]);

  // ---- Body scroll lock ----
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // ---- Focus into the panel, trapped, and Escape to close ----
  useEffect(() => {
    if (!open) {
      return;
    }
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") {
        return;
      }

      const focusable = Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])"
        ) ?? []
      );
      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  // ---- Focus back to the toggle on close, but not on first mount ----
  useEffect(() => {
    if (open) {
      hasOpened.current = true;
      return;
    }
    if (hasOpened.current) {
      returnFocusRef.current?.focus();
    }
  }, [open, returnFocusRef]);

  // ---- Close if the viewport grows past the breakpoint ----
  // The panel is md:hidden, so leaving it open would lock body scroll behind
  // a panel nobody can see.
  useEffect(() => {
    if (!open) {
      return;
    }
    const query = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (query.matches) {
        onClose();
      }
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [open, onClose]);

  const row = (index: number) => ({
    initial: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    transition: {
      delay: reduce ? 0 : 0.04 * index,
      duration: reduce ? 0 : 0.3,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  });

  // Grouped the same way the homepage is, so the branch reads as the four
  // things we do rather than a flat list of nine pages. A group heading is
  // not a link: tapping the group name would land somewhere arbitrary.
  const branchGroups = [
    { heading: null, items: [{ label: "Overview", href: SERVICES_HREF }] },
    ...serviceGroups.map((group) => ({
      heading: group.title,
      items: [
        { label: group.flagship.title, href: group.flagship.href },
        ...group.also.map((entry) => ({
          label: entry.title,
          href: entry.href,
        })),
      ],
    })),
    {
      heading: "For software teams",
      items: softwareTeamServices.map((service) => ({
        label: service.title,
        href: service.href,
      })),
    },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          key="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.2 }}
          className="fixed inset-0 z-[60] flex flex-col bg-white md:hidden"
        >
          {/* ---- Header, matching the navbar so nothing shifts on open ---- */}
          <div
            className={cn(
              "shrink-0 border-b border-line transition-all duration-300",
              scrolled ? "py-4" : "py-6"
            )}
          >
            <div className="mx-auto flex max-w-[1200px] items-center justify-between px-[clamp(20px,5vw,80px)]">
              <Link
                href="/"
                onClick={onClose}
                aria-label={`${siteConfig.name} Home`}
              >
                <Logo size="md" />
              </Link>
              <MenuToggle open onClick={onClose} buttonRef={closeRef} />
            </div>
          </div>

          {/* ---- Nav list on a circuit rail ---- */}
          <nav
            aria-label="Main"
            className="flex-1 overflow-y-auto px-[clamp(20px,5vw,80px)] py-8"
          >
            <ul className="relative mx-auto max-w-[1200px]">
              {/* The rail. Drawn once, top to bottom. */}
              <motion.span
                aria-hidden="true"
                className="absolute bottom-0 left-[5.5px] top-0 w-px origin-top bg-line"
                initial={reduce ? false : { scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: reduce ? 0 : 0.5, ease: "easeOut" }}
              />

              {navLinks.map((link, index) => {
                const current = isCurrent(link.href);

                // The services row opens a branch in place rather than
                // navigating, so it is a button, not a link.
                if (link.href === SERVICES_HREF) {
                  return (
                    <motion.li key={link.href} {...row(index)} className="relative">
                      <div className="relative pl-9">
                        <RailNode current={current} />
                        <button
                          type="button"
                          onClick={() => setServicesOpen((value) => !value)}
                          aria-expanded={servicesOpen}
                          aria-controls="mobile-services-branch"
                          className="flex w-full items-center justify-between gap-4 py-4 text-left"
                        >
                          <span
                            className={cn(
                              "text-[1.75rem] font-semibold leading-tight tracking-tight",
                              current ? "text-brand-primary" : "text-ink"
                            )}
                          >
                            {link.label}
                          </span>
                          <ChevronDown
                            size={20}
                            aria-hidden="true"
                            className={cn(
                              "shrink-0 text-muted",
                              reduce ? "" : "transition-transform duration-300",
                              servicesOpen ? "rotate-180" : ""
                            )}
                          />
                        </button>
                      </div>

                      {/* Branch. Only mounted while open, so collapsed links
                          are never reachable by the keyboard. */}
                      <AnimatePresence initial={false}>
                        {servicesOpen && (
                          <motion.div
                            id="mobile-services-branch"
                            initial={
                              reduce
                                ? { height: "auto", opacity: 1 }
                                : { height: 0, opacity: 0 }
                            }
                            animate={{ height: "auto", opacity: 1 }}
                            exit={
                              reduce
                                ? { height: "auto", opacity: 1 }
                                : { height: 0, opacity: 0 }
                            }
                            transition={{
                              duration: reduce ? 0 : 0.28,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <div className="pb-3">
                              {branchGroups.map((group, groupIndex) => (
                                <div
                                  key={group.heading ?? "overview"}
                                  className={groupIndex > 0 ? "mt-4" : ""}
                                >
                                  {group.heading && (
                                    <p className="pb-1 pl-16 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-muted">
                                      {group.heading}
                                    </p>
                                  )}
                                  <ul>
                                    {group.items.map((item) => {
                                      const itemCurrent =
                                        pathname === item.href;
                                      return (
                                        <li
                                          key={item.href}
                                          className="relative pl-16"
                                        >
                                          {/* Trace out from the rail to the node */}
                                          <span
                                            aria-hidden="true"
                                            className="absolute left-[6px] top-1/2 h-px w-[38px] bg-line"
                                          />
                                          <RailNode
                                            current={itemCurrent}
                                            size="sm"
                                          />
                                          <Link
                                            href={item.href}
                                            onClick={onClose}
                                            aria-current={
                                              itemCurrent ? "page" : undefined
                                            }
                                            className={cn(
                                              "block py-2 text-[0.9375rem] leading-snug",
                                              itemCurrent
                                                ? "font-semibold text-brand-primary"
                                                : "text-ink-secondary"
                                            )}
                                          >
                                            {item.label}
                                          </Link>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  );
                }

                return (
                  <motion.li key={link.href} {...row(index)} className="relative">
                    <div className="relative pl-9">
                      <RailNode current={current} />
                      <Link
                        href={link.href}
                        onClick={onClose}
                        aria-current={current ? "page" : undefined}
                        className="flex items-center justify-between gap-4 py-4"
                      >
                        <span
                          className={cn(
                            "text-[1.75rem] font-semibold leading-tight tracking-tight",
                            current ? "text-brand-primary" : "text-ink"
                          )}
                        >
                          {link.label}
                        </span>
                        <ArrowUpRight
                          size={20}
                          aria-hidden="true"
                          className="shrink-0 text-muted"
                        />
                      </Link>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          {/* ---- Pinned bottom block ---- */}
          <motion.div
            {...row(navLinks.length)}
            className="shrink-0 border-t border-line px-[clamp(20px,5vw,80px)] pb-8 pt-6"
          >
            <div className="mx-auto max-w-[1200px]">
              <Link
                href="/start"
                onClick={onClose}
                className="block w-full rounded-lg bg-brand-primary px-6 py-4 text-center text-[0.95rem] font-semibold text-white transition-colors duration-200 hover:bg-brand-primary-dark"
              >
                Start a project
              </Link>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                {siteConfig.whatsappNumber && (
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[0.875rem] text-ink-secondary"
                  >
                    <MessageCircle
                      size={16}
                      aria-hidden="true"
                      className="text-brand-primary"
                    />
                    WhatsApp
                  </a>
                )}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 break-all text-[0.875rem] text-ink-secondary"
                >
                  <Mail
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 text-brand-primary"
                  />
                  {siteConfig.email}
                </a>
              </div>

              <p className="mt-5 text-[0.8125rem] leading-relaxed text-ink-secondary">
                Software studio in Johannesburg
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
