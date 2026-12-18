import type { Metadata } from "next";
import { SERVICES } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Software Development Services",
  description:
    "Custom website development, full-stack web applications, SaaS product development, e-commerce solutions, admin dashboards, and business automation.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-border bg-canvas py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-accent">
                Services
              </p>
              <h1 className="mt-4 font-display text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-ink sm:text-5xl">
                End-to-end software development shaped around business outcomes.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg">
                From high-trust company websites to custom internal dashboards,
                SaaS products, and workflow automation, we architect software
                that stays fast, understandable, and easy to maintain.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <ButtonLink href="/contact" variant="primary" size="lg">
                Request a Technical Scope
                <ArrowRightIcon className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>

          {/* Quick Jump Index */}
          <div className="mt-12 flex flex-wrap gap-2 border-t border-border pt-6">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-[4px] border border-border bg-surface px-3 py-1.5 font-sans text-xs text-ink-secondary transition-colors hover:border-accent hover:text-accent"
              >
                {service.index} · {service.title}
              </a>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-border bg-surface py-16 lg:py-24">
        <Container className="space-y-12">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 rounded-[6px] border border-border bg-canvas p-7 sm:p-10"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <span className="font-sans text-xs font-medium text-accent">
                    Service {service.index}
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.02em] text-ink">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-sm leading-[1.7] text-ink-secondary sm:text-[15px]">
                    {service.shortSummary}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {service.typicalStack.map((tech) => (
                      <Badge key={tech} variant="neutral">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-6 lg:col-span-7">
                  <div className="rounded-[5px] border border-border bg-surface p-6">
                    <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                      What We Deliver
                    </h3>
                    <ul className="mt-3.5 space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-[1.6] text-ink-secondary"
                        >
                          <span className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] bg-accent-soft text-accent">
                            <CheckIcon className="h-3 w-3" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="rounded-[5px] border border-border bg-surface p-5">
                      <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                        Problems It Solves
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.65] text-ink-secondary">
                        {service.problemsSolved}
                      </p>
                    </div>
                    <div className="rounded-[5px] border border-border bg-surface p-5">
                      <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
                        Why &amp; When You Need It
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.65] text-ink-secondary">
                        {service.whenYouNeedIt}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* Business Automation Solutions Callout */}
          <div className="rounded-[6px] border border-border-strong bg-subtle/60 p-7 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-accent">
                  Cross-Cutting Capability · Business Automation
                </p>
                <h2 className="mt-2 font-display text-2xl font-medium text-ink sm:text-3xl">
                  Need systems connected rather than rebuilt from scratch?
                </h2>
                <p className="mt-3 text-sm leading-[1.7] text-ink-secondary sm:text-[15px]">
                  We also build targeted business automation solutions—connecting
                  CRMs, invoicing tools, approval queues, webhooks, and custom
                  reporting pipelines to remove repetitive manual work across
                  your team.
                </p>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <ButtonLink href="/contact" variant="secondary" size="md">
                  Discuss Automation Scope
                  <ArrowRightIcon className="h-4 w-4" />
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
