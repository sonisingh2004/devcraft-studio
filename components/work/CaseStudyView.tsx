import Link from "next/link";
import type { ProjectConcept } from "@/types/agency";
import { PROJECTS } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectPreview } from "@/components/previews/ProjectPreview";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";

interface CaseStudyViewProps {
  project: ProjectConcept;
}

export function CaseStudyView({ project }: CaseStudyViewProps) {
  const related = PROJECTS.filter((item) => item.slug !== project.slug).slice(
    0,
    2
  );

  return (
    <>
      {/* Centered case-study hero */}
      <section className="theme-dark relative bg-canvas pb-16 pt-10 sm:pt-12 lg:pb-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-navy-deep/80" />
          <div className="absolute inset-0 mx-auto hidden max-w-[var(--container-content)] px-10 lg:block">
            <div className="grid h-full grid-cols-12 gap-10">
              {Array.from({ length: 12 }).map((_, index) => (
                <span
                  key={index}
                  className="border-l border-white/[0.045] last:border-r"
                />
              ))}
            </div>
          </div>
        </div>

        <Container className="relative">
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 font-sans text-xs text-ink-secondary transition-colors hover:text-ink"
            >
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-x-0.5"
              >
                &larr;
              </span>
              <span>Back to All Work</span>
            </Link>
            <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-gold/80">
              Case Study
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-4xl text-center lg:mt-16">
            <p className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
              <span>{project.category}</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold/70" />
              <span className="text-ink-muted">{project.classification}</span>
            </p>
            <h1 className="mt-5 font-display text-4xl font-medium leading-[1.04] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.75rem]">
              {project.title}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg">
              {project.tagline}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <ButtonLink
                href="/contact"
                variant="primary"
                size="lg"
                className="group"
              >
                Discuss a Similar Build
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover:translate-x-0.5" />
              </ButtonLink>
              <Link
                href="/work"
                className="group/link inline-flex items-center gap-2 text-[15px] font-medium text-ink-secondary transition-colors duration-150 hover:text-ink"
              >
                <span className="border-b border-navy-stroke pb-0.5 transition-colors duration-150 group-hover/link:border-ink">
                  All Projects
                </span>
              </Link>
            </div>
          </div>

          {/* Hero screenshot */}
          <div className="relative mt-12 lg:mt-16">
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 -right-4 hidden h-full w-full rounded-[10px] border border-gold/35 sm:block"
              />
              <ProjectPreview
                src={project.imageSrc}
                alt={project.imageAlt}
                priority
                framed
                frameLabel={`devcraft.studio/work/${project.slug}`}
                aspectClass="aspect-[2/1]"
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="relative"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Case-study body */}
      <section className="bg-canvas pb-16 pt-14 sm:pt-16 lg:pb-24 lg:pt-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-14 lg:col-span-8">
              <div>
                <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                  01 &middot; Overview
                </h2>
                <p className="mt-4 text-lg leading-[1.75] text-ink sm:text-xl sm:leading-[1.7]">
                  {project.overview}
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-card">
                <div className="grid grid-cols-1 sm:grid-cols-2">
                  <div className="border-b border-border bg-subtle/50 p-6 sm:border-b-0 sm:border-r sm:p-8">
                    <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                      02 &middot; Business Problem
                    </h2>
                    <p className="mt-3 text-sm leading-[1.75] text-ink-secondary sm:text-[15px]">
                      {project.problem}
                    </p>
                  </div>
                  <div className="p-6 sm:p-8">
                    <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
                      03 &middot; Technical Solution
                    </h2>
                    <p className="mt-3 text-sm leading-[1.75] text-ink-secondary sm:text-[15px]">
                      {project.solution}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-ink/15 pb-4">
                  <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                    04 &middot; Key Features &amp; Modules
                  </h2>
                  <span className="font-sans text-[11px] text-ink-muted">
                    {String(project.keyFeatures.length).padStart(2, "0")} modules
                  </span>
                </div>
                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 rounded-lg border border-border bg-surface p-4 text-sm leading-[1.65] text-ink-secondary"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] bg-accent-soft text-accent">
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                  05 &middot; Architecture Considerations
                </h2>
                <div className="mt-5 rounded-xl border border-border bg-surface px-6 shadow-card sm:px-8">
                  <ul className="divide-y divide-border">
                    {project.architectureNotes.map((note, idx) => (
                      <li
                        key={note}
                        className="flex items-start gap-4 py-5 text-sm leading-[1.7] text-ink-secondary sm:text-[15px]"
                      >
                        <span className="font-sans text-xs font-medium text-terracotta">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Case-file sidebar */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <div className="rounded-xl border border-border bg-surface p-6 shadow-card sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                      Engagement Status
                    </h3>
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                  </div>
                  <p className="mt-3 font-display text-xl font-medium tracking-[-0.015em] text-ink">
                    {project.classification}
                  </p>
                  <p className="mt-2 text-xs leading-[1.65] text-ink-secondary">
                    {project.verifiedOutcome
                      ? project.verifiedOutcome
                      : "Developed as an independent reference architecture to demonstrate domain workflows. No fabricated client metrics are attached."}
                  </p>

                  <div className="mt-6 border-t border-border pt-5">
                    <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                      Scope Areas
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.scopeTags.map((scope) => (
                        <Badge key={scope} variant="neutral">
                          {scope}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-border pt-5">
                    <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                      Technology Stack
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 border-t border-border pt-5">
                    <ButtonLink
                      href="/contact"
                      variant="primary"
                      size="lg"
                      className="group w-full"
                    >
                      Plan a Similar Platform
                      <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover:translate-x-0.5" />
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* More concepts */}
      <section className="border-t border-border bg-canvas pb-20 pt-16 lg:pb-28 lg:pt-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 pb-5">
            <div>
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                Keep Exploring
              </p>
              <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
                More concepts
              </h2>
            </div>
            <Link
              href="/work"
              className="group/link inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
            >
              <span>All work</span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border-strong transition-colors duration-200 group-hover/link:border-terracotta group-hover/link:bg-terracotta group-hover/link:text-white">
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                className="group block"
              >
                <ProjectPreview
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  aspectClass="aspect-[2/1]"
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="rounded-md shadow-[0_18px_40px_-26px_rgba(20,40,59,0.4)] transition-shadow duration-300 group-hover:shadow-[0_26px_52px_-22px_rgba(20,40,59,0.5)]"
                />
                <div className="pt-5">
                  <p className="font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                    {item.category} &middot; {item.classification}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-ink transition-colors group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.7] text-ink-secondary">
                    {item.shortDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
