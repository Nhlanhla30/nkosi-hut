import { cn } from "@/lib/utils";
import { LOGO_PATHS, LOGO_VIEW_BOX } from "@/lib/logo-paths";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  // "onLight" is the default white-page treatment. "onDark" is for the
  // ink footer, where lime clears AA at 7.70:1 and dark green would not.
  tone?: "onLight" | "onDark";
}

export function Logo({ className, size = "md", tone = "onLight" }: LogoProps) {
  const iconSize = size === "sm" ? 28 : size === "md" ? 36 : 44;
  const textSize =
    size === "sm"
      ? "text-base"
      : size === "md"
        ? "text-xl"
        : "text-2xl";

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox={LOGO_VIEW_BOX}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <g fill="#8abe53">
        {LOGO_PATHS.map((d) => (
          <path key={d.slice(0, 24)} d={d} />
        ))}
      </g>
      </svg>
      <span className={cn("font-bold tracking-tight", textSize)}>
        <span className={tone === "onDark" ? "text-white" : "text-ink"}>
          NKOSI
        </span>
        <span
          className={tone === "onDark" ? "text-brand-lime" : "text-brand-primary"}
        >
          HUT
        </span>
      </span>
    </div>
  );
}
