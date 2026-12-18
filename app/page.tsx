import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/agency";
import { HeroSection } from "@/components/sections/HeroSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { SelectedProjectsSection } from "@/components/sections/SelectedProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { PrinciplesSection } from "@/components/sections/PrinciplesSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — Custom Software & Web Application Agency`,
  description:
    "From business websites to custom web applications, SaaS platforms, e-commerce, and operational dashboards—we help businesses turn ideas into reliable digital products.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CapabilitiesSection />
      <SelectedProjectsSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <AboutSection />
      <PrinciplesSection />
      <FinalCtaSection />
    </>
  );
}
