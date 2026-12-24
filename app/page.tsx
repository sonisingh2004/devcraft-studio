import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/agency";
import { HeroSection } from "@/components/sections/HeroSection";
import { CapabilityMarquee } from "@/components/sections/CapabilityMarquee";
import { SelectedProjectsSection } from "@/components/sections/SelectedProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StudioOverviewSection } from "@/components/sections/StudioOverviewSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — Custom Software & Web Application Agency`,
  description:
    "From business websites to custom web applications, SaaS platforms, e-commerce, and operational dashboards—we help businesses turn ideas into reliable digital products.",
};

export default function HomePage() {
  return (
    <>
      <ScrollProgressBar />
      <HeroSection />
      <CapabilityMarquee />
      <SelectedProjectsSection />
      <ServicesSection />
      <StudioOverviewSection />
      <FinalCtaSection />
    </>
  );
}
