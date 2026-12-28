import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRightIcon } from "@/components/ui/Icons";

const STUDIO_PILLARS = [
  {
    index: "01",
    title: "Built around your business",
    description:
      "We focus on what actually helps you—saving your team's time, making it easy for customers to buy or book, and replacing messy spreadsheets.",
  },
  {
    index: "02",
    title: "Talk directly to the builders",
    description:
      "No middlemen or confusing handoffs. You speak directly with the people designing and building your website or software, with weekly updates you can test.",
  },
  {
    index: "03",
    title: "100% ownership from day one",
    description:
      "Your website, domain, cloud account, and source code stay completely in your name—so you are never locked into any vendor.",
  },
  {
    index: "04",
    title: "Support after launch",
    description:
      "We don't disappear once your site goes live. We stay available for updates, new features, and keeping everything running smoothly.",
  },
];

export function StudioOverviewSection() {
  return (
    <section className="theme-dark border-b border-navy-line bg-canvas py-14 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
              Why Work With Us
            </p>
            <h2 className="section-title mt-4 max-w-2xl">
              Simple process. Direct communication. Built to last.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-[1.7] text-ink-secondary sm:text-base">
              We partner with business owners and growing teams to turn everyday
              work into clean, easy-to-use websites and software&mdash;no
              confusing tech jargon, no hidden surprises.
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

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[6px] border border-white/12 bg-white/12 md:grid-cols-2">
          {STUDIO_PILLARS.map((pillar, idx) => (
            <Reveal
              key={pillar.index}
              delayMs={idx * 90}
              className="h-full bg-canvas"
            >
              <article className="group relative flex h-full flex-col p-6 transition-colors duration-300 hover:bg-[#13283c] sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#d68666] to-gold transition-transform duration-300 ease-brand group-hover:scale-x-100"
                />
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-sans text-xs font-medium tracking-[0.08em] text-gold/80 transition-colors duration-200 group-hover:text-[#d68666]">
                    {pillar.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-white/20 transition-all duration-300 group-hover:scale-125 group-hover:bg-[#d68666]"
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
