import Link from "next/link";
import { ABOUT_COPY } from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRightIcon } from "@/components/ui/Icons";

export function AboutSection() {
  return (
    <section className="border-b border-border bg-canvas py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
              {ABOUT_COPY.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-[1.12] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.65rem]">
              {ABOUT_COPY.mission}
            </h2>
            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border-b border-border-strong pb-1 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <span>About Our Studio &amp; Philosophy</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="space-y-8 border-t border-border pt-8 lg:col-span-5 lg:col-start-8 lg:border-t-0 lg:pt-0">
            <Reveal>
              <p className="text-base leading-[1.75] text-ink-secondary">
                {ABOUT_COPY.intro}
              </p>
            </Reveal>

            <Reveal delayMs={50} className="border-t border-border pt-6">
              <div className="font-sans text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Engineering Philosophy
              </div>
              <p className="mt-2.5 text-sm leading-[1.7] text-ink-secondary">
                {ABOUT_COPY.philosophy}
              </p>
            </Reveal>

            <Reveal delayMs={100} className="border-t border-border pt-6">
              <div className="font-sans text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                How We Partner
              </div>
              <p className="mt-2.5 text-sm leading-[1.7] text-ink-secondary">
                {ABOUT_COPY.clientApproach}
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
