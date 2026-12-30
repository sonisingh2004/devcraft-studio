import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ABOUT_COPY,
  WHY_CHOOSE_US,
  WORKING_PRINCIPLES,
} from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About DevCraft Studio",
  description:
    "Learn how DevCraft Studio builds simple, dependable websites and custom business software.",
};

const STUDIO_FACTS = [
  {
    value: "Direct",
    label: "Talk to builders",
  },
  {
    value: "100%",
    label: "Yours from day 1",
  },
  {
    value: "1 day",
    label: "Reply time",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Dark-navy editorial hero matching /, /work, and /contact */}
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
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-white/10 pb-4">
            <p className="flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-gold-light">
              <span aria-hidden="true" className="h-px w-8 bg-gold/80" />
              {ABOUT_COPY.eyebrow}
            </p>
            <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-slate-muted">
              India &middot; Remote worldwide
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="font-display text-3xl font-medium leading-[1.06] tracking-[-0.035em] text-ivory sm:text-4xl lg:text-[3.15rem]">
                Websites and software built to be{" "}
                <span className="serif-accent text-[1.12em] leading-[0.9] text-[#d68666]">
                  easy to use.
                </span>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-[1.7] text-ivory-muted sm:text-base">
                {ABOUT_COPY.intro}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[12px] border border-white/14 bg-[#0c1b29]/80 p-6 shadow-[0_20px_48px_-18px_rgba(6,14,22,0.75)] ring-1 ring-inset ring-white/[0.06] backdrop-blur-md sm:p-7">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <Image
                    src="/brand/devcraft-mark.png"
                    alt=""
                    width={394}
                    height={265}
                    className="h-9 w-auto"
                  />
                  <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-slate-muted">
                    At a glance
                  </p>
                </div>
                <dl className="mt-5 grid grid-cols-3 gap-4">
                  {STUDIO_FACTS.map((fact) => (
                    <div key={fact.label}>
                      <dt className="sr-only">{fact.label}</dt>
                      <dd className="font-display text-xl font-medium leading-none tracking-[-0.02em] text-ivory sm:text-2xl">
                        {fact.value}
                      </dd>
                      <dd className="mt-1.5 font-sans text-[11px] text-slate-muted">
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

      {/* How we work: 4 clear promises */}
      <section className="border-b border-border bg-surface py-14 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                How We Work
              </p>
              <h2 className="section-title mt-3">
                Simple process. Honest communication.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                href="/work"
                className="group/link inline-flex items-center gap-2 border-b border-border-strong pb-1 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <span>See Examples of Our Work</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover/link:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {WORKING_PRINCIPLES.map((item) => (
              <article
                key={item.number}
                className="rounded-[10px] border border-border bg-canvas/45 p-6 transition-colors duration-200 hover:border-border-strong sm:p-7"
              >
                <span className="font-sans text-xs font-medium tracking-[0.08em] text-accent">
                  {item.number}
                </span>
                <h3 className="mt-3 font-display text-xl font-medium leading-[1.25] tracking-[-0.015em] text-ink sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-ink-secondary">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* What you get */}
      <section className="border-b border-border bg-canvas py-14 lg:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 pb-5">
            <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
              What businesses rely on us for
            </h2>
            <span className="font-sans text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              06 promises
            </span>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.title}
                className="rounded-[10px] border border-border/80 bg-surface p-5 shadow-[0_6px_20px_-12px_rgba(20,40,59,0.1)]"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-accent-soft text-accent">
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
              </div>
            ))}
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
