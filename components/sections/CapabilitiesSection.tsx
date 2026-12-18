import { CAPABILITIES } from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import {
  BrowserIcon,
  CartIcon,
  DashboardIcon,
  SlidersIcon,
} from "@/components/ui/Icons";

const CAPABILITY_ICONS = [
  BrowserIcon,
  DashboardIcon,
  CartIcon,
  SlidersIcon,
];

export function CapabilitiesSection() {
  return (
    <section className="border-b border-border bg-canvas py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
              Capabilities
            </p>
            <h2 className="section-title mt-4">
              Four core disciplines, built around real business operations.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-[1.7] text-ink-secondary sm:text-base">
              We focus on custom web engineering where clarity, data integrity,
              and long-term maintainability matter more than surface trends.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2">
          {CAPABILITIES.map((item, idx) => {
            const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
            return (
              <Reveal key={item.index} delayMs={idx * 60} className="h-full">
                <article className="group flex h-full flex-col border-t border-ink/20 pt-6 transition-colors duration-300 hover:border-terracotta">
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-ink transition-colors duration-300 group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-sans text-xs text-ink-muted">
                      {item.index}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-[1.9rem] sm:leading-[1.15]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-[1.7] text-ink-secondary sm:text-[15px]">
                    {item.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                    {item.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-[3px] border border-border bg-surface/70 px-2.5 py-1 font-sans text-[11px] leading-[1.4] tracking-[0.01em] text-ink-muted transition-colors duration-300 group-hover:border-border-strong"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
