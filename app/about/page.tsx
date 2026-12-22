import type { Metadata } from "next";
import Image from "next/image";
import {
  ABOUT_COPY,
  SITE_CONFIG,
  WHY_CHOOSE_US,
  WORKING_PRINCIPLES,
} from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "About DevCraft Studio",
  description:
    "Learn about DevCraft Studio—our engineering philosophy, approach to working with businesses and founders, and the standards that guide our software delivery.",
};

const STUDIO_FACTS = [
  {
    value: "Senior",
    label: "Engineering team",
  },
  {
    value: "100%",
    label: "Code ownership",
  },
  {
    value: "1 day",
    label: "Reply time",
  },
];

const APPROACH_POINTS = [
  {
    index: "01",
    title: "Development Philosophy",
    body: ABOUT_COPY.philosophy,
  },
  {
    index: "02",
    title: "Client Collaboration",
    body: ABOUT_COPY.clientApproach,
  },
];

export default function AboutPage() {
  const [missionLead, missionTail] = ABOUT_COPY.mission.split("—");

  return (
    <>
      {/* Editorial masthead */}
      <section className="border-b border-border bg-canvas pb-16 pt-12 sm:pt-14 lg:pb-24 lg:pt-16">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-ink/15 pb-5">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
              {ABOUT_COPY.eyebrow}
            </p>
            <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              {SITE_CONFIG.location}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="font-display text-4xl font-medium leading-[1.05] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem]">
                {ABOUT_COPY.headline}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-[1.75] text-ink-secondary sm:text-lg">
                {ABOUT_COPY.intro}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-border bg-surface p-7 shadow-card sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-border pb-5">
                  <Image
                    src="/brand/devcraft-mark.png"
                    alt=""
                    width={394}
                    height={265}
                    className="h-10 w-auto"
                  />
                  <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    Studio at a glance
                  </p>
                </div>
                <dl className="mt-5 grid grid-cols-3 gap-4">
                  {STUDIO_FACTS.map((fact) => (
                    <div key={fact.label}>
                      <dt className="sr-only">{fact.label}</dt>
                      <dd className="font-display text-xl font-medium leading-none tracking-[-0.02em] text-ink sm:text-2xl">
                        {fact.value}
                      </dd>
                      <dd className="mt-1.5 font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                        {fact.label}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission statement band */}
      <section className="theme-dark border-b border-navy-line bg-canvas py-20 lg:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3">
              <p className="flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                <span aria-hidden="true" className="h-px w-8 bg-gold" />
                Our Mission
              </p>
            </div>
            <div className="lg:col-span-9">
              <p className="font-display text-2xl font-medium leading-[1.25] tracking-[-0.02em] text-ink sm:text-3xl lg:text-[2.75rem] lg:leading-[1.18]">
                {missionLead}
                {missionTail ? (
                  <>
                    <span className="text-terracotta">&mdash;</span>
                    <span className="text-ink-secondary">{missionTail}</span>
                  </>
                ) : null}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Approach: philosophy & collaboration */}
      <section className="border-b border-border bg-canvas py-20 lg:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                  How We Think
                </p>
                <h2 className="section-title mt-4">
                  Good software feels obvious to use and predictable to
                  maintain.
                </h2>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-ink/15">
                {APPROACH_POINTS.map((point) => (
                  <article
                    key={point.index}
                    className="grid grid-cols-1 gap-4 border-b border-ink/15 py-8 sm:grid-cols-12 sm:gap-8"
                  >
                    <span className="font-display text-3xl font-medium leading-none tracking-[-0.03em] text-terracotta sm:col-span-2 sm:text-4xl">
                      {point.index}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
                        {point.title}
                      </h3>
                      <p className="mt-3 text-base leading-[1.8] text-ink-secondary sm:text-lg">
                        {point.body}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Working standards ledger */}
      <section className="border-b border-border bg-surface py-20 lg:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                Working Standards
              </p>
              <h2 className="section-title mt-4">
                How we earn trust on every engagement.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-[1.7] text-ink-secondary sm:text-base">
                We stay intentionally compact so senior engineers remain close
                to both architecture decisions and day-to-day client
                communication.
              </p>
              <div className="mt-5">
                <ButtonLink
                  href="/work"
                  variant="secondary"
                  size="md"
                  className="group"
                >
                  Inspect Our Reference Work
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover:translate-x-0.5" />
                </ButtonLink>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-ink/15">
            {WORKING_PRINCIPLES.map((item) => (
              <article
                key={item.number}
                className="group grid grid-cols-1 gap-3 border-b border-ink/15 py-7 transition-colors duration-200 hover:bg-canvas/60 sm:grid-cols-12 sm:gap-8 sm:px-4"
              >
                <span className="font-display text-2xl font-medium leading-none tracking-[-0.02em] text-terracotta sm:col-span-1 sm:pt-1">
                  {item.number}
                </span>
                <h3 className="font-display text-xl font-medium leading-[1.25] tracking-[-0.015em] text-ink sm:col-span-4 sm:text-2xl">
                  {item.title}
                </h3>
                <p className="text-sm leading-[1.75] text-ink-secondary sm:col-span-7">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Strengths */}
      <section className="border-b border-border bg-canvas py-16 lg:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 pb-5">
            <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
              What clients rely on us for
            </h2>
            <span className="font-sans text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              {String(WHY_CHOOSE_US.length).padStart(2, "0")} strengths
            </span>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.title}
                className="border-t border-ink/15 pt-5"
              >
                <div className="flex items-start gap-3">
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
              </div>
            ))}
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
