import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { WorkFilterClient } from "@/components/work/WorkFilterClient";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Selected Work & Reference Systems",
  description:
    "Explore internal software concepts and reference architectures spanning HR management, core banking operations, B2B industrial marketplaces, tourism platforms, and cloud kitchen software.",
};

export default function WorkPage() {
  return (
    <>
      <section className="border-b border-border bg-canvas py-16 sm:py-20 lg:py-24">
        <Container>
          <p className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Portfolio &amp; Reference Architectures
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-ink sm:text-5xl">
            Software systems designed for operational clarity.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg">
            Below are internal product concepts and reference architectures
            created by our engineering team to demonstrate domain modeling,
            workflow design, and full-stack execution across industries.
          </p>

          <div className="mt-12">
            <WorkFilterClient />
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
