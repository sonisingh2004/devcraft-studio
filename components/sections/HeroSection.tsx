import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ProjectPreview } from "@/components/previews/ProjectPreview";

export function HeroSection() {
  const leadProject = PROJECTS[0];

  return (
    <section className="border-b border-border bg-canvas pb-20 pt-14 sm:pt-20 lg:pb-28 lg:pt-24">
      <Container>
        <div className="max-w-5xl">
          <p className="animate-editorial-enter font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted">
            DevCraft Studio &mdash; Software Engineering &amp; Product Design
          </p>

          <h1 className="animate-editorial-delay-1 mt-6 font-display text-[2.75rem] font-medium leading-[1.02] tracking-[-0.035em] text-ink sm:text-[4rem] lg:text-[4.85rem]">
            We build digital products that{" "}
            <span className="font-accent italic text-accent">move businesses forward.</span>
          </h1>
        </div>

        <div className="animate-editorial-delay-2 mt-10 grid grid-cols-1 gap-10 border-t border-border pt-8 lg:mt-14 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <p className="max-w-xl text-base leading-[1.7] text-ink-secondary sm:text-[18px]">
              From business websites to custom web applications, we help
              businesses turn ideas into reliable, scalable digital experiences.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <ButtonLink href="/contact" variant="primary" size="lg">
                Start a Project
                <ArrowRightIcon className="h-4 w-4" />
              </ButtonLink>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 border-b border-border-strong pb-1 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <span>Explore Our Work</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <dl className="divide-y divide-border border-b border-border text-sm">
              <div className="flex items-baseline justify-between gap-4 py-3 first:pt-0">
                <dt className="font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  Practice
                </dt>
                <dd className="text-right font-medium text-ink">
                  Web Apps, SaaS &amp; Business Platforms
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  Engineering
                </dt>
                <dd className="text-right font-medium text-ink">
                  Next.js, TypeScript &amp; Relational SQL
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  Model
                </dt>
                <dd className="text-right font-medium text-ink">
                  Direct Senior Builders &amp; Clean Handover
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Full-Width Editorial Lead Plate */}
        <div className="animate-editorial-delay-2 mt-14 lg:mt-20">
          <Link href={`/work/${leadProject.slug}`} className="group block">
            <ProjectPreview
              src={leadProject.imageSrc}
              alt={leadProject.imageAlt}
              priority
              aspectClass="aspect-[16/9]"
            />
            <div className="mt-4 flex flex-col gap-1 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-baseline gap-3">
                <span className="font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  Featured Concept
                </span>
                <span className="font-display text-xl text-ink transition-colors group-hover:text-accent">
                  {leadProject.title}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-sans text-xs text-ink-secondary transition-colors group-hover:text-accent">
                <span>Inspect Case Study</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        </div>
      </Container>
    </section>
  );
}
