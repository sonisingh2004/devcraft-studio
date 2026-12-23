import Link from "next/link";
import { WHY_CHOOSE_US } from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRightIcon } from "@/components/ui/Icons";

export function WhyChooseUsSection() {
  return (
    <section className="theme-dark bg-canvas py-14 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
              Why DevCraft Studio
            </p>
            <h2 className="section-title mt-4 max-w-2xl">
              Software built to outlast trends and agency handoffs.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-[1.7] text-ink-secondary sm:text-base">
              We skip account-manager layers and superficial polish. Every
              engagement is judged by how cleanly the product serves your users
              and your engineering roadmap.
            </p>
            <Link
              href="/contact"
              className="group/link mt-5 inline-flex items-center gap-2 border-b border-white/25 pb-1 text-sm font-medium text-white transition-colors hover:border-gold hover:text-gold"
            >
              <span>Discuss your project</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover/link:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-white/12 bg-white/12 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((strength, idx) => (
            <Reveal
              key={strength.title}
              delayMs={idx * 40}
              className="h-full bg-canvas p-6 sm:p-7"
            >
              <article className="group flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="font-sans text-xs font-medium tracking-[0.08em] text-gold/80">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-white/20 transition-colors duration-200 group-hover:bg-gold"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-medium tracking-[-0.015em] text-white transition-colors duration-200 group-hover:text-gold sm:text-[1.45rem] sm:leading-[1.25]">
                    {strength.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-white/72">
                    {strength.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
