import type { Metadata } from "next";
import { faqs } from "@/content/site-content";
import { Hero } from "@/components/sections/home/Hero";
import { TrustBar } from "@/components/sections/home/TrustBar";
import { ServicesOverview } from "@/components/sections/home/ServicesOverview";
import { ThermostatSection } from "@/components/sections/home/ThermostatSection";
import { WhyUs } from "@/components/sections/home/WhyUs";
import { Process } from "@/components/sections/home/Process";
import { BeforeAfter } from "@/components/sections/home/BeforeAfter";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";
import { AreaSection } from "@/components/sections/home/AreaSection";
import { FinancingTeaser } from "@/components/sections/home/FinancingTeaser";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesOverview />
      <ThermostatSection />
      <WhyUs />
      <Process />
      <BeforeAfter />
      <TestimonialCarousel />
      <AreaSection />
      <FinancingTeaser />
      <FaqSection items={faqs} />
      <FinalCta />
    </>
  );
}
