import { Hero } from "@/components/sections/Hero";
import { ClientMarquee } from "@/components/sections/ClientMarquee";
import { Services } from "@/components/sections/Services";
import { SecurityReview } from "@/components/sections/SecurityReview";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Testimonial } from "@/components/sections/Testimonial";
import { Pricing } from "@/components/sections/Pricing";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientMarquee />
      <Services />
      <SecurityReview />
      <Process />
      <Projects />
      <Testimonial />
      <Pricing />
      <CTA />
    </>
  );
}
