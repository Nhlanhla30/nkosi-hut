import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileMenuProvider } from "@/components/layout/MobileMenuProvider";
import { WhatsappButton } from "@/components/ui/WhatsappButton";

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
  "Johannesburg software studio building websites, web apps and mobile apps for South African businesses, with automated testing and CI/CD on every build.";

export const metadata: Metadata = {
  metadataBase: new URL("https://nkosihut.co.za"),
  title: {
    default: "Nkosi Hut | Web, App and Software Development in Johannesburg",
    template: "%s | Nkosi Hut",
  },
  description: siteDescription,
  keywords: [
    "software development",
    "web development",
    "mobile app development",
    "test automation",
    "QA engineering",
    "CI/CD",
    "DevOps",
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
    title: "Nkosi Hut | Web, App and Software Development in Johannesburg",
    description: siteDescription,
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nkosi Hut software studio in Johannesburg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nkosi Hut | Web, App and Software Development in Johannesburg",
    description: siteDescription,
    images: ["/images/og-image.png"],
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

// JSON-LD Structured Data
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Nkosi Hut",
  url: "https://nkosihut.co.za",
  logo: "https://nkosihut.co.za/images/logo-color.svg",
  description: siteDescription,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Johannesburg",
    addressRegion: "Gauteng",
    addressCountry: "ZA",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: "nhlanhla@nkosihut.co.za",
  },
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
        </MobileMenuProvider>
      </body>
    </html>
  );
}
