import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { WorkFilterClient } from "@/components/work/WorkFilterClient";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const metadata: Metadata = {
  title: "Selected Work & Reference Systems",
  description:
    "Explore software systems and web platforms spanning HR management, regulatory compliance, core banking operations, tourism, and education discovery.",
};

export default function WorkPage() {
  return (
    <>
      <section className="theme-dark relative -mt-[var(--header-height)] overflow-hidden border-b border-navy-line bg-gradient-to-b from-[#14283b] to-[#0f2030] pb-10 pt-[calc(var(--header-height)+2rem)] lg:pb-12 lg:pt-[calc(var(--header-height)+2.5rem)]">
        {/* Subtle architectural grid matching the homepage hero */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 left-1/4 h-[360px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(72,130,184,0.22),transparent_68%)] blur-2xl" />
          <div className="absolute right-[8%] top-0 h-[320px] w-[460px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(214,134,102,0.14),transparent_68%)] blur-2xl" />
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
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <p className="flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-gold-light">
              <span aria-hidden="true" className="h-px w-8 bg-gold/80" />
              Portfolio &amp; Reference Architectures
            </p>
            <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-slate-muted">
              Full-stack delivery
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="font-display text-3xl font-medium leading-[1.04] tracking-[-0.035em] text-ivory sm:text-4xl lg:text-[3.25rem]">
                Software systems designed for{" "}
                <span className="serif-accent text-[1.12em] leading-[0.9] text-[#d68666]">
                  operational clarity.
                </span>
              </h1>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-white/12 lg:pl-8">
              <p className="text-sm leading-[1.68] text-ivory-muted sm:text-[15px]">
                Internal product concepts and reference architectures
                created by our engineering team to demonstrate domain modeling,
                workflow design, and full-stack execution across industries.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-canvas pb-16 pt-6 lg:pb-24 lg:pt-8">
        <Container>
          <WorkFilterClient />
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
