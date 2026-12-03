import { notFound } from "next/navigation";
import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og-image";
import { getServicePage, servicePages } from "@/content/services";

export const alt = "Nkosi Hut service";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

// One image per service page, generated at build time alongside the pages.
export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export default async function ServiceOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getServicePage(slug);

  if (!page) {
    notFound();
  }

  return renderOgImage({
    eyebrow: "Services",
    headline: page.heading,
    subline: page.intro.split(". ")[0] + ".",
  });
}
