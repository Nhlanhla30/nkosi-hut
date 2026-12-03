import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

// The about page is a client component, so its metadata lives here. Without
// this the page inherited the homepage title, description and og:url.
export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About",
  description:
    "Nkosi Hut is a Johannesburg software studio that builds, tests and ships websites and apps for South African businesses, with quality engineering built in.",
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
