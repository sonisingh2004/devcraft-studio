import { CAPABILITIES } from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function CapabilitiesSection() {
  return (
    <section className="border-b border-border bg-canvas py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
              Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl">
              Four core disciplines, built around real business operations.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-sm leading-[1.7] text-ink-secondary sm:text-base">
              We focus on custom web engineering where clarity, data integrity,
              and long-term maintainability matter more than surface trends.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {CAPABILITIES.map((item, idx) => (
            <Reveal
              key={item.index}
              delayMs={idx * 45}
              className="border-t border-ink/20 pt-6"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-sans text-[11px] text-ink-muted">
                  {item.index}
                </span>
                <span className="font-sans text-[11px] text-ink-muted">
                  {item.focusAreas[0]}
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-medium tracking-[-0.015em] text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.68] text-ink-secondary">
                {item.description}
              </p>
              <p className="mt-5 font-sans text-[11px] leading-[1.6] text-ink-muted">
                {item.focusAreas.join(" · ")}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
