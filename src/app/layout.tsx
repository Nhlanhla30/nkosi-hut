import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileMenuProvider } from "@/components/layout/MobileMenuProvider";
import { WhatsappButton } from "@/components/ui/WhatsappButton";
import { siteConfig, ORGANIZATION_ID } from "@/lib/constants";
import { Analytics } from "@vercel/analytics/next";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteDescription =
  "Johannesburg technology partner for small businesses: security checks, AI and automation, website and tech care, and new websites and apps built properly.";

export const metadata: Metadata = {
  metadataBase: new URL("https://nkosihut.co.za"),
  title: {
    default: "Nkosi Hut | Business Technology Partner in Johannesburg",
    template: "%s | Nkosi Hut",
  },
  description: siteDescription,
  keywords: [
    "business technology support",
    "website security review",
    "POPIA readiness",
    "business automation",
    "IT support for small business",
    "web development",
    "mobile app development",
    "Johannesburg",
    "South Africa",
    "Nkosi Hut",
  ],
  authors: [{ name: "Nkosi Hut" }],
  creator: "Nkosi Hut",
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://nkosihut.co.za",
    siteName: "Nkosi Hut",
    title: "Nkosi Hut | Business Technology Partner in Johannesburg",
    description: siteDescription,
    // No images entry: opengraph-image.tsx in this directory supplies the
    // image for every route that does not define its own.
  },
  twitter: {
    card: "summary_large_image",
    title: "Nkosi Hut | Business Technology Partner in Johannesburg",
    description: siteDescription,
    // twitter-image.tsx supplies the card image.
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "wkUhQiiBADDmOvYjGx96mMoUph6VvNLZNdXqALylN8o",
  },
};

// JSON-LD Structured Data.
//
// A ProfessionalService rather than a plain Organization, with a stable @id
// that the Service schema on each service page points at as its provider.
// No street address: Nkosi Hut is a service area business, so only the
// locality, region and country are published. No review or rating markup.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORGANIZATION_ID,
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  url: siteConfig.url,
  logo: `${siteConfig.url}/images/logo-color.svg`,
  image: `${siteConfig.url}/opengraph-image`,
  description: siteDescription,
  email: siteConfig.email,
  ...(siteConfig.whatsappNumber
    ? { telephone: `+${siteConfig.whatsappNumber}` }
    : {}),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Johannesburg",
    addressRegion: "Gauteng",
    addressCountry: "ZA",
  },
  areaServed: [
    { "@type": "City", name: "Johannesburg" },
    { "@type": "AdministrativeArea", name: "Gauteng" },
    { "@type": "Country", name: "South Africa" },
  ],
  // Only profiles that are actually set. An empty string in sameAs would
  // claim a profile that does not exist.
  sameAs: [siteConfig.links.github, siteConfig.links.linkedin].filter(Boolean),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-display">
        <MobileMenuProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsappButton />
          {/* Cookie-free, aggregated visit data. Described in /privacy. */}
          <Analytics />
        </MobileMenuProvider>
      </body>
    </html>
  );
}
