import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og-image";

export const alt =
  "Nkosi Hut, a software studio in Johannesburg building, testing and shipping web and mobile products";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

// Statically generated at build time: no dynamic segments and no request
// data, so Next renders this once into the build output.
export default function OpengraphImage() {
  return renderOgImage({
    headline: "Software built properly, from first line to launch.",
    highlight: "properly",
    subline: "Websites, web apps, mobile apps, testing and security",
  });
}
