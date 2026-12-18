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
      <section className="theme-dark relative overflow-hidden bg-canvas pb-14 pt-14 sm:pt-16 lg:pb-20 lg:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-navy-deep/80" />
          <div className="absolute inset-0 mx-auto hidden max-w-[var(--container-content)] px-10 lg:block">
            <div className="grid h-full grid-cols-12 gap-10">
              {Array.from({ length: 12 }).map((_, index) => (
                <span
                  key={index}
                  className="border-l border-white/[0.045] last:border-r"
                />
              ))}
            </div>
          </div>
        </div>

        <Container className="relative">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="h-6 w-px bg-gold" />
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                  Portfolio &amp; Reference Architectures
                </p>
              </div>
              <h1 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-[1.03] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.75rem]">
                Software systems designed for operational clarity.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg">
                Below are internal product concepts and reference architectures
                created by our engineering team to demonstrate domain modeling,
                workflow design, and full-stack execution across industries.
              </p>
            </div>

            <aside className="lg:col-span-4 lg:border-l lg:border-navy-line/80 lg:pl-6">
              <p className="flex items-center gap-2.5 text-sm font-medium text-ink">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
                Portfolio index
              </p>
              <div className="mt-4 grid grid-cols-3 gap-4 border-t border-navy-line/80 pt-4 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-navy-line/70">
                {WORK_FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="lg:py-2.5 lg:first:pt-0 lg:last:pb-0"
                  >
                    <p className="font-display text-xl leading-none tracking-[-0.02em] text-ink sm:text-2xl">
                      {fact.value}
                    </p>
                    <p className="mt-1.5 font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                      {fact.label}
                    </p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-canvas py-14 lg:py-20">
        <Container>
          <WorkFilterClient />
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
