import type { NextConfig } from "next";

// Security headers.
//
// HSTS and the CSP are production only. HSTS is ignored over plain http so it
// would be inert in dev anyway, and the CSP must not apply in dev because the
// Next dev server evaluates code with eval, which no policy here allows.
const isProduction = process.env.NODE_ENV === "production";

// Built from what the site actually loads, checked against the build output:
//
// default-src 'self'      Everything not named below comes from our origin.
// script-src              Next ships an inline bootstrap script on every page
//                         and the layout and service pages emit inline
//                         application/ld+json. Pages are statically generated,
//                         so there is no per-request nonce to hash against and
//                         'unsafe-inline' is required. See the note below.
// style-src               Next injects inline style tags for critical CSS and
//                         font loading, so inline styles must be allowed.
// img-src                 next/image serves optimised images from our origin;
//                         data: covers inline SVG and blob: the image loader.
// font-src 'self'         next/font self-hosts Outfit and JetBrains Mono.
// connect-src             The contact form and the project brief POST to
//                         Formspree. Vercel Web Analytics loads and beacons
//                         from /_vercel/insights on our own origin, so it
//                         needs no extra entry.
// form-action             Same two destinations, for any native form POST.
// frame-ancestors 'none'  Nothing may frame this site. Pairs with the
//                         X-Frame-Options header below for older browsers.
// object-src 'none'       No plugins, ever.
// base-uri 'self'         An injected <base> cannot redirect relative URLs.
//
// Weakening to be aware of: script-src 'unsafe-inline' means this CSP does
// not stop injected inline script. Removing it needs per-request nonces,
// which would make every page dynamic. The policy still restricts where
// scripts can be loaded from, where data can be sent, and who can frame us.
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' https://formspree.io",
  "form-action 'self' https://formspree.io",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
].join("; ");

// Every feature this site does not use is denied outright.
const permissionsPolicy = [
  "accelerometer=()",
  "autoplay=()",
  "camera=()",
  "display-capture=()",
  "encrypted-media=()",
  "geolocation=()",
  "gyroscope=()",
  "magnetometer=()",
  "microphone=()",
  "midi=()",
  "payment=()",
  "usb=()",
  "xr-spatial-tracking=()",
].join(", ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: permissionsPolicy },
  ...(isProduction
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        },
        { key: "Content-Security-Policy", value: contentSecurityPolicy },
      ]
    : []),
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
