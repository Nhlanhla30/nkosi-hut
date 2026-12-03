import type { Metadata } from "next";
import { siteConfig } from "@/lib/constants";

// Builds the Open Graph and Twitter blocks for a page.
//
// A page that declares its own openGraph does not inherit the root segment's
// file-based opengraph-image: Next merges a generated image into the segment
// it sits in, and a child's openGraph replaces the parent's rather than
// extending it. Service pages are fine because their image is colocated with
// them. Every other page needs the site-wide image named explicitly, which is
// what this does, so no page ends up with a correct og:url and no image.
export function pageMetadata({
  path,
  title,
  description,
  imageAlt,
}: {
  // Route path, leading slash, "" for the homepage.
  path: string;
  title: string;
  description: string;
  imageAlt?: string;
}): Metadata {
  const url = `${siteConfig.url}${path}`;
  // The root layout's "%s | Nkosi Hut" template applies to the title tag but
  // not to an explicit openGraph.title, so a shared card would have read just
  // "About". Qualify it here, without doubling up if it is already qualified.
  const socialTitle = title.includes(siteConfig.name)
    ? title
    : `${title} | ${siteConfig.name}`;
  const alt =
    imageAlt ??
    "Nkosi Hut, a software studio in Johannesburg building, testing and shipping web and mobile products";

  return {
    title,
    description,
    alternates: { canonical: path || "/" },
    openGraph: {
      type: "website",
      locale: "en_ZA",
      url,
      siteName: siteConfig.name,
      title: socialTitle,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/twitter-image"],
    },
  };
}
