import type { Metadata } from "next";
import { SERVICES } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import {
  ArrowRightIcon,
  CheckIcon,
  SlidersIcon,
} from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Software Development Services",
  description:
    "Custom website development, full-stack web applications, SaaS product development, e-commerce solutions, admin dashboards, and business automation.",
};

export default function ServicesPage() {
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
                  Services
                </p>
              </div>
              <h1 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-[1.03] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.75rem]">
                End-to-end software development shaped around business outcomes.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg">
                From high-trust company websites to custom internal dashboards,
                SaaS products, and workflow automation, we architect software
                that stays fast, understandable, and easy to maintain.
              </p>
              <div className="mt-7">
                <ButtonLink
                  href="/contact"
                  variant="primary"
                  size="lg"
                  className="group"
                >
                  Request a Technical Scope
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover:translate-x-0.5" />
                </ButtonLink>
              </div>
            </div>

            <aside className="lg:col-span-4 lg:border-l lg:border-navy-line/80 lg:pl-6">
              <p className="flex items-center gap-2.5 text-sm font-medium text-ink">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
                Services index
              </p>
              <ul className="mt-4 grid grid-cols-1 border-t border-navy-line/80 sm:grid-cols-2 lg:grid-cols-1">
                {SERVICES.map((service) => (
                  <li
                    key={service.id}
                    className="border-b border-navy-line/70"
                  >
                    <a
                      href={`#${service.id}`}
                      className="group flex items-baseline gap-3 py-2.5 text-sm text-ink-secondary transition-colors duration-150 hover:text-ink"
                    >
                      <span className="font-sans text-[11px] text-gold/80">
                        {service.index}
                      </span>
                      <span>{service.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </Container>
      </section>

      <section className="border-b border-border bg-canvas py-16 lg:py-24">
        <Container className="space-y-16 lg:space-y-24">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 border-t border-ink/15 pt-10 lg:pt-14"
            >
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div className="lg:col-span-5">
                  <div className="lg:sticky lg:top-28">
                    <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                      Service {service.index}
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-medium leading-[1.08] tracking-[-0.025em] text-ink sm:text-4xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-base leading-[1.7] text-ink-secondary">
                      {service.shortSummary}
                    </p>

                    <div className="mt-6">
                      <p className="font-sans text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                        Typical stack
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {service.typicalStack.map((tech) => (
                          <Badge key={tech} variant="outline">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-5 lg:col-span-7">
                  <div className="rounded-lg border border-border bg-surface p-6 shadow-card sm:p-8">
                    <h3 className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                      What We Deliver
                    </h3>
                    <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-[1.6] text-ink-secondary"
                        >
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] bg-accent-soft text-accent">
                            <CheckIcon className="h-3.5 w-3.5" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
                      <h3 className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                        Problems It Solves
                      </h3>
                      <p className="mt-3 text-sm leading-[1.7] text-ink-secondary">
                        {service.problemsSolved}
                      </p>
                    </div>
                    <div className="rounded-lg border border-border bg-surface p-6 shadow-card">
                      <h3 className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-accent">
                        Why &amp; When You Need It
                      </h3>
                      <p className="mt-3 text-sm leading-[1.7] text-ink-secondary">
                        {service.whenYouNeedIt}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* Business Automation Solutions Callout */}
          <div className="relative overflow-hidden rounded-xl border border-border-strong bg-surface p-7 shadow-card sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-canvas text-ink">
                    <SlidersIcon className="h-5 w-5" />
                  </span>
                  <p className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-accent">
                    Cross-Cutting Capability &middot; Business Automation
                  </p>
                </div>
                <h2 className="mt-5 font-display text-2xl font-medium leading-[1.15] tracking-[-0.02em] text-ink sm:text-3xl">
                  Need systems connected rather than rebuilt from scratch?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-[1.7] text-ink-secondary sm:text-[15px]">
                  We also build targeted business automation solutions&mdash;connecting
                  CRMs, invoicing tools, approval queues, webhooks, and custom
                  reporting pipelines to remove repetitive manual work across
                  your team.
                </p>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <ButtonLink
                  href="/contact"
                  variant="primary"
                  size="lg"
                  className="group"
                >
                  Discuss Automation Scope
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover:translate-x-0.5" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
