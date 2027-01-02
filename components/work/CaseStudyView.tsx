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
      {/* Split case-study hero */}
      <section className="theme-dark relative -mt-[var(--header-height)] overflow-hidden border-b border-navy-line bg-gradient-to-b from-[#14283b] to-[#0f2030] pb-12 pt-[calc(var(--header-height)+1.75rem)] lg:pb-16 lg:pt-[calc(var(--header-height)+2.25rem)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-1/4 h-[420px] w-[580px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(72,130,184,0.24),transparent_68%)] blur-2xl" />
          <div className="absolute right-[6%] top-[10%] h-[360px] w-[480px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(214,134,102,0.16),transparent_68%)] blur-2xl" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(220,232,245,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(220,232,245,0.06) 1px, transparent 1px)",
              backgroundSize: "96px 96px",
              maskImage:
                "radial-gradient(ellipse 85% 80% at 50% 45%, black 20%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 85% 80% at 50% 45%, black 20%, transparent 100%)",
            }}
          />
        </div>

        <Container className="relative">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 font-sans text-xs text-ivory-muted transition-colors hover:text-ivory"
            >
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-x-0.5"
              >
                &larr;
              </span>
              <span>Back to All Work</span>
            </Link>
            <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-gold-light">
              Case Study
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-5">
              <p className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#d68666]">
                <span>{project.category}</span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold/70" />
                <span className="text-slate-muted">{project.classification}</span>
              </p>

              <h1 className="mt-4 font-display text-3xl font-medium leading-[1.06] tracking-[-0.03em] text-ivory sm:text-4xl lg:text-[2.85rem]">
                {project.title}
              </h1>

              <p className="mt-4 text-sm leading-[1.7] text-ivory-muted sm:text-base">
                {project.tagline}
              </p>

              <div className="mt-7 flex flex-col items-center gap-x-6 gap-y-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/contact"
                  className="group inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-[8px] bg-[#A65536] px-5 text-sm font-medium text-white shadow-[0_10px_28px_-10px_rgba(166,85,54,0.65)] transition-[background-color,transform,box-shadow] duration-200 ease-brand hover:-translate-y-px hover:bg-[#93482C] hover:shadow-[0_14px_32px_-10px_rgba(166,85,54,0.75)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta sm:w-auto"
                >
                  <span>Discuss a Similar Build</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover:translate-x-0.5" />
                </Link>
                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center border-b border-white/25 pb-0.5 text-sm font-medium text-ivory-muted transition-colors duration-150 hover:border-ivory hover:text-ivory"
                  >
                    View Live Demo
                  </a>
                ) : (
                  <Link
                    href="/work"
                    className="inline-flex items-center border-b border-white/25 pb-0.5 text-sm font-medium text-ivory-muted transition-colors duration-150 hover:border-ivory hover:text-ivory"
                  >
                    All Projects
                  </Link>
                )}
              </div>
            </div>

            <div className="relative lg:col-span-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(214,134,102,0.16),rgba(72,130,184,0.18)_50%,transparent_75%)] blur-2xl"
              />
              <ProjectPreview
                src={project.imageSrc}
                alt={project.imageAlt}
                priority
                framed
                frameLabel={project.shortTitle}
                aspectClass="aspect-[2/1]"
                sizes="(max-width: 1024px) 100vw, 720px"
                className="relative shadow-[0_24px_56px_-18px_rgba(6,14,22,0.72)]"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Case-study body */}
      <section className="bg-canvas pb-16 pt-12 sm:pt-14 lg:pb-24 lg:pt-16">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-12 lg:col-span-8">
              <div>
                <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                  01 &middot; Overview
                </h2>
                <p className="mt-3.5 text-base leading-[1.75] text-ink sm:text-[17px]">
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
