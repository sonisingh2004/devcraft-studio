import { WORKING_PRINCIPLES } from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function PrinciplesSection() {
  return (
    <section className="border-b border-border bg-surface py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
              Working Principles
            </p>
            <h2 className="section-title mt-4">
              Standards we hold ourselves to on every project.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-[1.7] text-ink-secondary sm:text-base">
              Clear engineering commitments that guide how we scope, build, and
              support every software engagement.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
          {WORKING_PRINCIPLES.map((principle, idx) => (
            <Reveal key={principle.number} delayMs={idx * 40}>
              <article className="group border-t border-ink/20 pt-6 transition-colors duration-200 hover:border-terracotta">
                <span className="font-sans text-xs text-ink-muted">
                  {principle.number}
                </span>
                <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.015em] text-ink sm:text-[1.7rem] sm:leading-[1.2]">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-ink-secondary">
                  {principle.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
