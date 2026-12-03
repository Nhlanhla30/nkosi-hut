import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LOGO_PATHS, LOGO_VIEW_BOX } from "@/lib/logo-paths";

// Shared renderer for the generated social preview images.
//
// Light theme, matching the site: white ground, ink type, one accent colour.
// No gradients and no glows. Satori, which renders these, supports a subset
// of CSS: every element with more than one child needs an explicit display,
// so the styles below are more verbose than the site's own markup.

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const INK = "#10201a";
const INK_SECONDARY = "#4b5b52";
const MUTED = "#7b887f";
const BRAND = "#176331";
const LIME = "#8abe53";
const LINE = "#e3e8e4";

// Read from disk rather than through fetch(new URL(..., import.meta.url)):
// that pattern only resolves for files colocated inside a route directory,
// and from here the bundler rewrites it to a relative asset path that fetch
// cannot parse. These images are all generated at build time, which runs in
// Node from the project root, so a direct read is both correct and keeps the
// build working without network access.
function loadFont(file: string) {
  return readFile(join(process.cwd(), "src", "lib", "fonts", file));
}

const regular = loadFont("Outfit-Regular.ttf");
const bold = loadFont("Outfit-Bold.ttf");

// The four delivery stages, drawn as nodes on a vertical trace. "Live" is the
// finished state, so it is the filled node.
const STAGES = ["Code", "Test", "Deploy", "Live"];

function Pipeline() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: 300,
      }}
    >
      {STAGES.map((stage, index) => {
        const isLast = index === STAGES.length - 1;
        return (
          <div
            key={stage}
            style={{ display: "flex", flexDirection: "column" }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              {/* Node. The final stage is filled, the rest are hollow. */}
              <div
                style={{
                  display: "flex",
                  width: 18,
                  height: 18,
                  borderRadius: 9,
                  border: `2px solid ${isLast ? BRAND : LIME}`,
                  backgroundColor: isLast ? LIME : "#ffffff",
                }}
              />
              {/* Trace out to the label */}
              <div
                style={{
                  display: "flex",
                  width: 28,
                  height: 2,
                  backgroundColor: LINE,
                }}
              />
              <div
                style={{
                  fontSize: 26,
                  fontWeight: 600,
                  color: isLast ? BRAND : INK_SECONDARY,
                }}
              >
                {stage}
              </div>
            </div>

            {/* Vertical trace down to the next node */}
            {!isLast && (
              <div
                style={{
                  display: "flex",
                  width: 2,
                  height: 46,
                  marginLeft: 8,
                  backgroundColor: LIME,
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function LogoMark() {
  return (
    <svg width={56} height={56} viewBox={LOGO_VIEW_BOX} fill="none">
      {LOGO_PATHS.map((d) => (
        <path key={d.slice(0, 24)} d={d} fill={LIME} />
      ))}
    </svg>
  );
}

type OgImageOptions = {
  // Small label over the headline. Omitted on the site-wide image.
  eyebrow?: string;
  headline: string;
  // A single word or phrase inside the headline rendered in brand green.
  // Everything else stays solid ink.
  highlight?: string;
  subline: string;
};

// Splits the headline into words, each word into coloured segments, so one
// phrase can carry the accent without the rest becoming a second tone.
//
// Word by word rather than phrase by phrase because Satori lays text out as
// flex items: it trims the trailing space inside a span, which ran "built"
// into "properly", and it wraps between spans, which left a comma stranded
// at the start of a line. Words carry their own spacing as a margin, and
// punctuation stays welded to the word it belongs to.
type Segment = { text: string; accent: boolean };

function headlineWords(headline: string, highlight?: string): Segment[][] {
  return headline.split(" ").map((word) => {
    if (!highlight) {
      return [{ text: word, accent: false }];
    }
    const at = word.indexOf(highlight);
    if (at === -1) {
      return [{ text: word, accent: false }];
    }
    return [
      { text: word.slice(0, at), accent: false },
      { text: highlight, accent: true },
      { text: word.slice(at + highlight.length), accent: false },
    ].filter((segment) => segment.text.length > 0);
  });
}

export async function renderOgImage({
  eyebrow,
  headline,
  highlight,
  subline,
}: OgImageOptions) {
  const [regularData, boldData] = await Promise.all([regular, bold]);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          backgroundColor: "#ffffff",
          fontFamily: "Outfit",
          padding: "64px 72px",
        }}
      >
        {/* ---- Left: brand, headline, supporting line, domain ---- */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flexGrow: 1,
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <LogoMark />
            <div
              style={{
                display: "flex",
                marginLeft: 14,
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              <div style={{ color: INK }}>NKOSI</div>
              <div style={{ color: BRAND }}>HUT</div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {eyebrow && (
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 600,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: BRAND,
                  marginBottom: 20,
                }}
              >
                {eyebrow}
              </div>
            )}

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                maxWidth: 740,
                fontSize: 60,
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
              }}
            >
              {headlineWords(headline, highlight).map((word, wordIndex) => (
                <div
                  key={wordIndex}
                  style={{ display: "flex", marginRight: 16 }}
                >
                  {word.map((segment, segmentIndex) => (
                    <span
                      key={segmentIndex}
                      style={{ color: segment.accent ? BRAND : INK }}
                    >
                      {segment.text}
                    </span>
                  ))}
                </div>
              ))}
            </div>

            <div
              style={{
                maxWidth: 680,
                marginTop: 28,
                fontSize: 26,
                color: INK_SECONDARY,
                lineHeight: 1.45,
              }}
            >
              {subline}
            </div>
          </div>

          <div style={{ display: "flex", fontSize: 22, color: MUTED }}>
            nkosihut.co.za
          </div>
        </div>

        {/* ---- Right: the delivery pipeline ---- */}
        <Pipeline />
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Outfit", data: regularData, weight: 400, style: "normal" },
        { name: "Outfit", data: boldData, weight: 700, style: "normal" },
      ],
    }
  );
}
