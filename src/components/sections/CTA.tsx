import { CtaBanner } from "@/components/sections/CtaBanner";

export function CTA() {
  return (
    <CtaBanner
      id="cta"
      eyebrow="Ready to start"
      headingLines={["Let us build something", "extraordinary together."]}
      body="Whether you need a website, a mobile app or a full delivery pipeline behind it, we are ready when you are."
      ctaLabel="Get in touch"
      ctaHref="/contact"
    />
  );
}
