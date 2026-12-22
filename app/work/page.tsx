import type { Metadata } from "next";
import { PROJECTS, PROJECT_CATEGORIES } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { WorkFilterClient } from "@/components/work/WorkFilterClient";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Selected Work & Reference Systems",
  description:
    "Explore software systems and web platforms spanning HR management, regulatory compliance, core banking operations, tourism, and education discovery.",
};

const WORK_FACTS = [
  {
    value: String(PROJECTS.length).padStart(2, "0"),
    label: "Case studies",
  },
  {
    value: String(PROJECT_CATEGORIES.length - 1).padStart(2, "0"),
    label: "Categories",
  },
  {
    value: "Full-stack",
    label: "Delivery scope",
  },
];

export default function WorkPage() {
  return (
    <>
      <section className="border-b border-border bg-canvas pb-12 pt-12 sm:pt-14 lg:pb-16 lg:pt-16">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <p className="flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
              <span aria-hidden="true" className="h-px w-8 bg-terracotta" />
              Portfolio &amp; Reference Architectures
            </p>
            <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              Selected index
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-8">
              <h1 className="font-display text-4xl font-medium leading-[1.02] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[4.25rem]">
                Software systems designed for operational clarity.
              </h1>
            </div>
            <div className="lg:col-span-4 lg:border-l lg:border-border lg:pl-8">
              <p className="text-base leading-[1.7] text-ink-secondary">
                Below are internal product concepts and reference architectures
                created by our engineering team to demonstrate domain modeling,
                workflow design, and full-stack execution across industries.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-ink/15 pt-6 lg:mt-12">
            {WORK_FACTS.map((fact) => (
              <div key={fact.label} className="flex items-baseline gap-3">
                <span className="font-display text-3xl font-medium leading-none tracking-[-0.03em] text-ink sm:text-[2.25rem]">
                  {fact.value}
                </span>
                <span className="font-sans text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                  {fact.label}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-canvas pb-16 pt-10 lg:pb-24 lg:pt-12">
        <Container>
          <WorkFilterClient />
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
