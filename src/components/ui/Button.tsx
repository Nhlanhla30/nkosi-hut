import { cn } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";
import { ReactNode } from "react";

interface ButtonProps {
  variant?: "primary" | "secondary";
  arrow?: "right" | "down" | "none";
  children: ReactNode;
  href: string;
  className?: string;
}

export function Button({
  variant = "primary",
  arrow = "right",
  children,
  href,
  className,
}: ButtonProps) {
  const ArrowIcon = arrow === "down" ? ArrowDown : ArrowRight;

  // Primary: white on #176331 is 7.33:1. Secondary: a full-strength brand
  // border keeps the control boundary visible on white without a tinted fill.
  const styles = cn(
    "group inline-flex items-center gap-2 rounded-lg font-display text-[0.95rem] font-semibold transition-colors duration-200",
    variant === "primary" &&
      "bg-brand-primary px-8 py-3.5 text-white hover:bg-brand-primary-dark",
    variant === "secondary" &&
      "border border-brand-primary bg-white px-8 py-3.5 text-brand-primary hover:bg-surface",
    className
  );

  const content = (
    <>
      {children}
      {arrow !== "none" && (
        <ArrowIcon
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  );

  // Use Next.js Link for internal routes, regular <a> for anchors and external
  if (href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto")) {
    return (
      <a href={href} className={styles}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={styles}>
      {content}
    </Link>
  );
}