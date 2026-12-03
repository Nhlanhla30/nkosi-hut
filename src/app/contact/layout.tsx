import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

// The contact page is a client component, so its metadata lives here. Without
// this the page inherited the homepage title, description and og:url.
export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact",
  description:
    "Get in touch with Nkosi Hut in Johannesburg by email or WhatsApp, or send a project brief for a fixed quote.",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
