import Link from "next/link";
import { ABOUT_COPY } from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRightIcon } from "@/components/ui/Icons";

const ABOUT_DETAILS = [
  {
    index: "01",
    title: "Engineering Philosophy",
    body: ABOUT_COPY.philosophy,
  },
  {
    index: "02",
    title: "How We Partner",
    body: ABOUT_COPY.clientApproach,
  },
];

export function AboutSection() {
  return (
    <section className="border-b border-border bg-canvas py-14 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
              {ABOUT_COPY.eyebrow}
            </p>
            <h2 className="section-title mt-4">
              An engineering studio built for craft and clarity.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-[1.75] text-ink-secondary sm:text-lg">
              {ABOUT_COPY.mission}
            </p>
            <div className="mt-8">
              <Link
                href="/about"
                className="group/link inline-flex items-center gap-2 border-b border-border-strong pb-1 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <span>About Our Studio &amp; Philosophy</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover/link:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-lg leading-[1.75] text-ink sm:text-xl sm:leading-[1.65]">
                {ABOUT_COPY.intro}
              </p>
            </Reveal>

            <div className="mt-7 grid grid-cols-1 gap-6 border-t border-ink/15 pt-6 sm:grid-cols-2">
              {ABOUT_DETAILS.map((detail, idx) => (
                <Reveal key={detail.title} delayMs={60 + idx * 60}>
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-ink">
                        {detail.title}
                      </h3>
                      <span className="font-sans text-[11px] text-ink-muted">
                        {detail.index}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-[1.75] text-ink-secondary">
                      {detail.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
