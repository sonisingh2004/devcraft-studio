import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import {
  ArrowRightIcon,
  CheckIcon,
  SlidersIcon,
} from "@/components/ui/Icons";

export const metadata: Metadata = {
  alternates: { canonical: "/services" },
  title: "Services — Websites, Online Stores & Business Software",
  description:
    "Company websites, online stores, custom business software, admin dashboards, and ongoing support.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="theme-dark relative -mt-[var(--header-height)] overflow-hidden border-b border-navy-line bg-gradient-to-b from-[#14283b] to-[#0f2030] pb-12 pt-[calc(var(--header-height)+2rem)] lg:pb-16 lg:pt-[calc(var(--header-height)+2.5rem)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 left-1/4 h-[380px] w-[540px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(72,130,184,0.22),transparent_68%)] blur-2xl" />
          <div className="absolute right-[8%] top-0 h-[340px] w-[460px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(214,134,102,0.14),transparent_68%)] blur-2xl" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(220,232,245,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(220,232,245,0.06) 1px, transparent 1px)",
              backgroundSize: "96px 96px",
              maskImage:
                "radial-gradient(ellipse 85% 80% at 50% 45%, black 20%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 85% 80% at 50% 45%, black 20%, transparent 100%)",
            }}
          />
        </div>

        <Container className="relative">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-gold/80" />
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-gold-light">
                  What We Build
                </p>
              </div>
              <h1 className="mt-5 max-w-3xl font-display text-3xl font-medium leading-[1.06] tracking-[-0.035em] text-ivory sm:text-5xl lg:text-[3.5rem]">
                Websites, stores, and custom tools built{" "}
                <span className="serif-accent text-[1.12em] leading-[0.9] text-[#d68666]">
                  for your business.
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-[1.7] text-ivory-muted sm:text-base">
                Whether you need a clean company website, an online store, or
                custom software to manage staff, billing, and customers&mdash;we
                build it simple to use.
              </p>
              <div className="mt-7">
                <Link
                  href="/contact"
                  className="group inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-[8px] bg-[#A65536] px-6 text-[15px] font-medium text-white shadow-[0_10px_28px_-10px_rgba(166,85,54,0.65)] transition-[background-color,transform,box-shadow] duration-200 ease-brand hover:-translate-y-px hover:bg-[#93482C] hover:shadow-[0_14px_32px_-10px_rgba(166,85,54,0.75)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta sm:w-auto"
                >
                  <span>Start a Project</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <aside className="lg:col-span-4 lg:border-l lg:border-white/12 lg:pl-6">
              <p className="flex items-center gap-2.5 text-sm font-medium text-ivory">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
                Jump to a service
              </p>
              <ul className="mt-4 grid grid-cols-1 border-t border-white/12 sm:grid-cols-2 lg:grid-cols-1">
                {SERVICES.map((service) => (
                  <li
                    key={service.id}
                    className="border-b border-white/10"
                  >
                    <a
                      href={`#${service.id}`}
                      className="group flex items-baseline gap-3 py-2.5 text-sm text-ivory-muted transition-colors duration-150 hover:text-ivory"
                    >
                      <span className="font-sans text-[11px] text-[#d68666]">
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

      <section className="border-b border-border bg-canvas py-14 lg:py-20">
        <Container className="space-y-14 lg:space-y-20">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 border-t border-ink/15 pt-10 lg:pt-12"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-5">
                  <div className="lg:sticky lg:top-28">
                    <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                      Service {service.index}
                    </p>
                    <h2 className="mt-3 font-display text-2xl font-medium leading-[1.1] tracking-[-0.025em] text-ink sm:text-3xl lg:text-4xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-sm leading-[1.7] text-ink-secondary sm:text-base">
                      {service.shortSummary}
                    </p>
                  </div>
                </div>

                <div className="space-y-5 lg:col-span-7">
                  <div className="rounded-[10px] border border-border bg-surface p-6 shadow-card sm:p-7">
                    <h3 className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                      What You Get
                    </h3>
                    <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-[1.6] text-ink-secondary"
                        >
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-accent-soft text-accent">
                            <CheckIcon className="h-3.5 w-3.5" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="rounded-[10px] border border-border bg-surface p-6 shadow-card">
                      <h3 className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                        Problems It Solves
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.65] text-ink-secondary">
                        {service.problemsSolved}
                      </p>
                    </div>
                    <div className="rounded-[10px] border border-border bg-surface p-6 shadow-card">
                      <h3 className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-accent">
                        Best Time to Start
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

          {/* Business Automation Callout */}
          <div className="relative overflow-hidden rounded-[12px] border border-border-strong bg-surface p-7 shadow-card sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-border bg-canvas text-ink">
                    <SlidersIcon className="h-5 w-5" />
                  </span>
                  <p className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-accent">
                    Save Manual Time
                  </p>
                </div>
                <h2 className="mt-4 font-display text-2xl font-medium leading-[1.15] tracking-[-0.02em] text-ink sm:text-3xl">
                  Already have tools you use every day?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-[1.7] text-ink-secondary sm:text-[15px]">
                  We can connect your website, WhatsApp alerts, invoicing, and
                  spreadsheets so your team spends less time typing the same
                  information twice.
                </p>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Link
                  href="/contact"
                  className="group inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-[8px] bg-[#A65536] px-6 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-[#93482C] sm:w-auto"
                >
                  <span>Discuss Your Workflow</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
