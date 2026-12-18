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
      <section className="border-b border-border bg-canvas pb-16 pt-12 sm:pt-16 lg:pb-24">
        <Container>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-sans text-xs text-ink-secondary transition-colors hover:text-accent"
          >
            <span>&larr; Back to All Work</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-sans text-xs uppercase tracking-[0.12em] text-accent">
                {project.category} &middot; {project.classification}
              </p>
              <h1 className="mt-4 font-display text-4xl font-medium leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.5rem]">
                {project.title}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-[1.65] text-ink-secondary">
                {project.tagline}
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <ButtonLink href="/contact" variant="primary" size="lg">
                Discuss a Similar Build
                <ArrowRightIcon className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>

          <div className="mt-12">
            <ProjectPreview
              src={project.imageSrc}
              alt={project.imageAlt}
              priority
              framed
              frameLabel={`devcraft.studio/work/${project.slug}`}
              aspectClass="aspect-[16/9]"
            />
          </div>
        </Container>
      </section>

      <section className="border-b border-border bg-surface py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-12 lg:col-span-8">
              <div>
                <h2 className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-accent">
                  01 &middot; Overview
                </h2>
                <p className="mt-4 text-base leading-[1.75] text-ink-secondary sm:text-[17px]">
                  {project.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 border-y border-border py-8 sm:grid-cols-2">
                <div>
                  <h2 className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
                    02 &middot; Business Problem
                  </h2>
                  <p className="mt-3 text-sm leading-[1.7] text-ink-secondary sm:text-[15px]">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <h2 className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-accent">
                    03 &middot; Technical Solution
                  </h2>
                  <p className="mt-3 text-sm leading-[1.7] text-ink-secondary sm:text-[15px]">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-accent">
                  04 &middot; Key Features &amp; Modules
                </h2>
                <ul className="mt-5 divide-y divide-border border-y border-border">
                  {project.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3.5 py-4 text-sm leading-[1.65] text-ink-secondary sm:text-[15px]"
                    >
                      <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] bg-accent-soft text-accent">
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-accent">
                  05 &middot; Architecture Considerations
                </h2>
                <ul className="mt-4 divide-y divide-border border-t border-border">
                  {project.architectureNotes.map((note) => (
                    <li
                      key={note}
                      className="py-3.5 text-sm leading-[1.65] text-ink-secondary"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="border-t border-ink/25 pt-6 lg:sticky lg:top-28">
                <h3 className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                  Engagement Status
                </h3>
                <p className="mt-2 text-sm font-medium text-ink">
                  {project.classification}
                </p>
                <p className="mt-2 text-xs leading-[1.6] text-ink-secondary">
                  {project.verifiedOutcome
                    ? project.verifiedOutcome
                    : "Developed as an independent reference architecture to demonstrate domain workflows. No fabricated client metrics are attached."}
                </p>

                <div className="mt-6 border-t border-border pt-6">
                  <h3 className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                    Scope Areas
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.7] text-ink-secondary">
                    {project.scopeTags.join(" · ")}
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-6">
                  <h3 className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                    Technology Stack
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="neutral">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-7 border-t border-border pt-6">
                  <ButtonLink
                    href="/contact"
                    variant="primary"
                    size="md"
                    className="w-full"
                  >
                    Plan a Similar Platform
                    <ArrowRightIcon className="h-4 w-4" />
                  </ButtonLink>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-canvas py-16 lg:py-20">
        <Container>
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
              More concepts
            </h2>
            <Link
              href="/work"
              className="text-sm font-medium text-accent hover:text-accent-hover"
            >
              All work &rarr;
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/work/${item.slug}`}
                className="group block"
              >
                <ProjectPreview
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  aspectClass="aspect-[16/10]"
                />
                <div className="pt-5">
                  <p className="font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                    {item.category}
                  </p>
                  <h3 className="mt-2 font-display text-2xl text-ink transition-colors group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.65] text-ink-secondary">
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
