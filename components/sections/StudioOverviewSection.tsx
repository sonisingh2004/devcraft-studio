import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRightIcon } from "@/components/ui/Icons";

const STUDIO_PILLARS = [
  {
    index: "01",
    title: "Business-first development",
    description:
      "Every technical choice starts with operational impact—reducing manual effort, clarifying customer journeys, and supporting real workflows rather than chasing trends.",
  },
  {
    index: "02",
    title: "Direct access to builders",
    description:
      "No account-manager layers. The engineers scoping your platform are the same people designing the schema, building the UI, and shipping weekly working demos.",
  },
  {
    index: "03",
    title: "Full code ownership",
    description:
      "Your repositories, cloud accounts, domains, and design files stay in your name from day one—written cleanly in TypeScript so your team is never locked in.",
  },
  {
    index: "04",
    title: "Reliable post-launch support",
    description:
      "Software does not end at deployment. We stay available for dependency updates, performance tuning, security patches, and iterative feature releases.",
  },
];

export function StudioOverviewSection() {
  return (
    <section className="theme-dark border-b border-navy-line bg-canvas py-14 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
              Why DevCraft Studio
            </p>
            <h2 className="section-title mt-4 max-w-2xl">
              An independent studio built for craft and clarity.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-[1.7] text-ink-secondary sm:text-base">
              We partner with founders, operations teams, and growing businesses
              to turn complex workflows into calm, maintainable web software—no
              agency bloat, no fake metrics.
            </p>
            <Link
              href="/about"
              className="group/link mt-5 inline-flex items-center gap-2 border-b border-white/25 pb-1 text-sm font-medium text-white transition-colors hover:border-gold hover:text-gold"
            >
              <span>About Our Studio &amp; Philosophy</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover/link:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-white/12 bg-white/12 md:grid-cols-2">
          {STUDIO_PILLARS.map((pillar, idx) => (
            <Reveal
              key={pillar.index}
              delayMs={idx * 50}
              className="h-full bg-canvas p-6 sm:p-8"
            >
              <article className="group flex h-full flex-col">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-sans text-xs font-medium tracking-[0.08em] text-gold/80">
                    {pillar.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-white/20 transition-colors duration-200 group-hover:bg-gold"
                  />
                </div>
                <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.015em] text-white transition-colors duration-200 group-hover:text-gold sm:text-[1.55rem] sm:leading-[1.2]">
                  {pillar.title}
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-[1.7] text-white/72">
                  {pillar.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
