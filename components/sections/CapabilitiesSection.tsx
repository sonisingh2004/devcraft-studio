import { CAPABILITIES } from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function CapabilitiesSection() {
  return (
    <section className="border-b border-border bg-canvas py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                Capabilities
              </p>
              <h2 className="section-title mt-4">
                Four core disciplines, built around real business operations.
              </h2>
              <p className="mt-5 text-sm leading-[1.7] text-ink-secondary sm:text-base">
                We focus on custom web engineering where clarity, data
                integrity, and long-term maintainability matter more than
                surface trends.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-ink/15">
              {CAPABILITIES.map((item, idx) => (
                <Reveal key={item.index} delayMs={idx * 45}>
                  <article className="group grid grid-cols-1 gap-2 border-b border-ink/15 px-0 py-7 transition-colors duration-200 hover:bg-surface/70 sm:grid-cols-12 sm:gap-6 sm:px-4">
                    <span className="font-sans text-xs text-ink-muted sm:col-span-1 sm:pt-2">
                      {item.index}
                    </span>
                    <h3 className="font-display text-2xl font-medium leading-[1.15] tracking-[-0.015em] text-ink transition-colors duration-200 group-hover:text-terracotta sm:col-span-4 sm:text-[1.7rem]">
                      {item.title}
                    </h3>
                    <div className="sm:col-span-7">
                      <p className="text-sm leading-[1.7] text-ink-secondary">
                        {item.description}
                      </p>
                      <p className="mt-3 font-sans text-[11px] leading-[1.6] text-ink-muted">
                        {item.focusAreas.join(" / ")}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
