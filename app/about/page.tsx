import type { Metadata } from "next";
import {
  ABOUT_COPY,
  PROCESS_STEPS,
  WHY_CHOOSE_US,
  WORKING_PRINCIPLES,
} from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "About DevCraft Studio",
  description:
    "Learn about DevCraft Studio—our engineering philosophy, approach to working with businesses and founders, and the standards that guide our software delivery.",
};

const ABOUT_CARDS = [
  {
    label: "Our Mission",
    body: ABOUT_COPY.mission,
    accent: true,
  },
  {
    label: "Development Philosophy",
    body: ABOUT_COPY.philosophy,
    accent: false,
  },
  {
    label: "Client Collaboration",
    body: ABOUT_COPY.clientApproach,
    accent: false,
  },
];

const STUDIO_FACTS = [
  {
    value: String(PROCESS_STEPS.length).padStart(2, "0"),
    label: "Delivery stages",
  },
  {
    value: "Senior",
    label: "Engineering team",
  },
  {
    value: "100%",
    label: "Code ownership",
  },
];

export default function AboutPage() {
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
                  {ABOUT_COPY.eyebrow}
                </p>
              </div>
              <h1 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-[1.03] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.75rem]">
                {ABOUT_COPY.headline}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg">
                {ABOUT_COPY.intro}
              </p>
            </div>

            <aside className="lg:col-span-4 lg:border-l lg:border-navy-line/80 lg:pl-6">
              <p className="flex items-center gap-2.5 text-sm font-medium text-ink">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
                Studio at a glance
              </p>
              <div className="mt-4 grid grid-cols-3 gap-4 border-t border-navy-line/80 pt-4 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-navy-line/70">
                {STUDIO_FACTS.map((fact) => (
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

      <section className="border-b border-border bg-canvas py-16 lg:py-24">
        <Container className="space-y-16 lg:space-y-24">
          {/* Mission, philosophy, collaboration */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {ABOUT_CARDS.map((card, idx) => (
              <article
                key={card.label}
                className="rounded-lg border border-border bg-surface p-6 shadow-card sm:p-8"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h2
                    className={`font-sans text-xs font-medium uppercase tracking-[0.12em] ${
                      card.accent ? "text-accent" : "text-ink-muted"
                    }`}
                  >
                    {card.label}
                  </h2>
                  <span className="font-sans text-[11px] text-ink-muted">
                    0{idx + 1}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-[1.75] text-ink-secondary sm:text-[15px]">
                  {card.body}
                </p>
              </article>
            ))}
          </div>

          {/* Working standards */}
          <div className="grid grid-cols-1 gap-12 border-t border-ink/15 pt-12 lg:grid-cols-12 lg:gap-16 lg:pt-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                  Working Standards
                </p>
                <h2 className="section-title mt-4">
                  How we earn trust on every engagement.
                </h2>
                <p className="mt-5 max-w-md text-base leading-[1.7] text-ink-secondary">
                  We stay intentionally compact so senior engineers remain close
                  to both architecture decisions and day-to-day client
                  communication.
                </p>
                <div className="mt-7">
                  <ButtonLink
                    href="/work"
                    variant="secondary"
                    size="lg"
                    className="group"
                  >
                    Inspect Our Reference Work
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover:translate-x-0.5" />
                  </ButtonLink>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {WORKING_PRINCIPLES.map((item) => (
                  <article
                    key={item.number}
                    className="rounded-lg border border-border bg-surface p-6 shadow-card"
                  >
                    <span className="font-sans text-xs font-medium text-accent">
                      {item.number}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-medium leading-[1.25] tracking-[-0.015em] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.7] text-ink-secondary">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* What clients rely on us for */}
          <div className="rounded-lg border border-border bg-surface p-6 shadow-card sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-5">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
                What clients rely on us for
              </h2>
              <span className="font-sans text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                {String(WHY_CHOOSE_US.length).padStart(2, "0")} strengths
              </span>
            </div>
            <div className="mt-7 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE_US.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] bg-accent-soft text-accent">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-[1.65] text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <ProcessSection />
      <FinalCtaSection />
    </>
  );
}
