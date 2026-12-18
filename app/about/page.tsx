import type { Metadata } from "next";
import {
  ABOUT_COPY,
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

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-canvas py-16 sm:py-20 lg:py-24">
        <Container>
          <p className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-accent">
            {ABOUT_COPY.eyebrow}
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-ink sm:text-5xl">
            {ABOUT_COPY.headline}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-[1.75] text-ink-secondary sm:text-lg">
            {ABOUT_COPY.intro}
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-[6px] border border-border bg-surface p-7">
              <div className="font-sans text-[11px] uppercase tracking-[0.12em] text-accent">
                Our Mission
              </div>
              <p className="mt-3 text-sm leading-[1.7] text-ink-secondary sm:text-[15px]">
                {ABOUT_COPY.mission}
              </p>
            </div>
            <div className="rounded-[6px] border border-border bg-surface p-7">
              <div className="font-sans text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Development Philosophy
              </div>
              <p className="mt-3 text-sm leading-[1.7] text-ink-secondary sm:text-[15px]">
                {ABOUT_COPY.philosophy}
              </p>
            </div>
            <div className="rounded-[6px] border border-border bg-surface p-7">
              <div className="font-sans text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Client Collaboration
              </div>
              <p className="mt-3 text-sm leading-[1.7] text-ink-secondary sm:text-[15px]">
                {ABOUT_COPY.clientApproach}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-border bg-surface py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-accent">
                Working Standards
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">
                How we earn trust on every engagement.
              </h2>
              <p className="mt-4 text-sm leading-[1.7] text-ink-secondary sm:text-[15px]">
                We stay intentionally compact so senior engineers remain close
                to both architecture decisions and day-to-day client
                communication.
              </p>
              <div className="mt-7">
                <ButtonLink href="/work" variant="secondary" size="md">
                  Inspect Our Reference Work
                  <ArrowRightIcon className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {WORKING_PRINCIPLES.map((item) => (
                <div
                  key={item.number}
                  className="rounded-[6px] border border-border bg-canvas p-6"
                >
                  <span className="font-sans text-xs font-medium text-accent">
                    {item.number}
                  </span>
                  <h3 className="mt-3 font-display text-xl text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.65] text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 border-t border-border pt-14">
            <h2 className="font-display text-2xl text-ink sm:text-3xl">
              What clients rely on us for
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE_US.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] bg-accent-soft text-accent">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-[1.6] text-ink-secondary">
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
