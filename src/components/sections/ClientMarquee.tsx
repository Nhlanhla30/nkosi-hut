"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { clients } from "@/lib/constants";

// Even number keeps the -50% translateX landing on an identical copy.
const REPEAT_COUNT = 6;

// Target ~45px/s scroll speed.
// Formula: (REPEAT_COUNT / 2) * clientCount * approxItemWidthPx / targetPxPerSec
const ITEM_WIDTH_PX = 188; // logo cell (160px) + gap (28px)
const TARGET_PX_PER_SEC = 45;

type Client = {
  name: string;
  logoSrc: string;
  alt: string;
  darkBadge?: boolean;
};

// Most logos are dark artwork on transparent backgrounds, so on a white page
// they sit directly on the surface. A darkBadge logo is drawn for dark
// backgrounds, so it gets a solid ink card: same cell height as every other
// logo, so the row stays even, with padding so the mark is not flush to the
// card edge. Solid colour only, no gradient and no glow.
function LogoBadge({ client }: { client: Client }) {
  return (
    <div className="flex h-[56px] w-[140px] flex-shrink-0 items-center justify-center sm:h-[64px] sm:w-[160px]">
      {client.darkBadge ? (
        <div className="flex h-full w-full items-center justify-center rounded-lg bg-ink px-3 py-2.5 sm:px-4 sm:py-3">
          <div className="relative h-full w-full">
            <Image
              src={client.logoSrc}
              alt={client.alt}
              fill
              className="object-contain"
              sizes="(max-width: 640px) 140px, 160px"
            />
          </div>
        </div>
      ) : (
        <div className="relative h-full w-full">
          <Image
            src={client.logoSrc}
            alt={client.alt}
            fill
            className="object-contain"
            sizes="(max-width: 640px) 140px, 160px"
          />
        </div>
      )}
    </div>
  );
}

export function ClientMarquee() {
  const reduced = useReducedMotion();
  const allClients = Array.from(clients) as Client[];

  // Duration scales with client count so scroll speed stays visually constant.
  const durationSec = Math.round(
    ((REPEAT_COUNT / 2) * allClients.length * ITEM_WIDTH_PX) / TARGET_PX_PER_SEC
  );
  const animationDuration = `${durationSec}s`;

  return (
    <section className="border-t border-line py-[clamp(48px,6vw,72px)]">
      {/* Section header */}
      <div className="mx-auto mb-10 max-w-[1200px] px-[clamp(20px,5vw,80px)]">
        <span className="section-label">Our Clients</span>
        <h2 className="mt-4 text-[clamp(1.25rem,2.5vw,1.75rem)] font-bold tracking-tight text-ink">
          Trusted by businesses we have worked with
        </h2>
      </div>

      {/* prefers-reduced-motion: static wrapped row */}
      {reduced ? (
        <div className="mx-auto flex max-w-[1200px] flex-wrap gap-7 px-[clamp(20px,5vw,80px)]">
          {allClients.map((client, i) => (
            <LogoBadge key={i} client={client} />
          ))}
        </div>
      ) : (
        /* Continuous scrolling strip. The linear-gradient below is a mask,
           not a visible fill: it fades logos out at the container edges. */
        <div
          className="marquee-container overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          }}
        >
          <div
            className="marquee-track flex w-max items-center gap-7"
            style={
              { "--marquee-duration": animationDuration } as React.CSSProperties
            }
          >
            {Array.from({ length: REPEAT_COUNT }, (_, ri) =>
              allClients.map((client, ci) => (
                <LogoBadge key={`${ri}-${ci}`} client={client} />
              ))
            ).flat()}
          </div>
        </div>
      )}
    </section>
  );
}
