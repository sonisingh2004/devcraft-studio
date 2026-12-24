import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ProjectPreview } from "@/components/previews/ProjectPreview";

export function SelectedProjectsSection() {
  const gridProjects = [
    PROJECTS.find((p) => p.slug === "hr-management-system") ?? PROJECTS[0],
    PROJECTS.find((p) => p.slug === "compliance-management-system") ?? PROJECTS[2],
    PROJECTS.find((p) => p.slug === "tourism-platform") ?? PROJECTS[4],
    PROJECTS.find((p) => p.slug === "eduodisha-education-platform") ?? PROJECTS[3],
  ];

  return (
    <section className="border-b border-border bg-surface py-14 lg:py-20">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                Selected Work
              </p>
              <h2 className="section-title mt-4">
                Built software systems &amp; platform architectures.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-[1.7] text-ink-secondary sm:text-base">
                Real web applications and operational platforms engineered across
                workforce management, regulatory compliance, education discovery,
                and regional travel.
              </p>
              <Link
                href="/work"
                className="group/link mt-5 inline-flex items-center gap-2 border-b border-border-strong pb-1 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <span>View Full Index ({PROJECTS.length})</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover/link:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Aligned 2×2 project grid (Core Banking is showcased in the hero) */}
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-12">
          {gridProjects.map((project, idx) => (
            <Reveal
              key={project.slug}
              delayMs={(idx % 2) * 110}
              className="flex h-full flex-col"
            >
              <article className="group flex h-full flex-col">
                <Link
                  href={`/work/${project.slug}`}
                  aria-label={`View case study: ${project.title}`}
                  className="block"
                >
                  <ProjectPreview
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    aspectClass="aspect-[19/10]"
                    sizes="(max-width: 768px) 100vw, 600px"
                  />
                </Link>

                <div className="relative mt-5 flex items-baseline justify-between gap-4 border-t border-ink/15 pt-4">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[1.5px] origin-left scale-x-0 bg-accent transition-transform duration-300 ease-brand group-hover:scale-x-100"
                  />
                  <p className="font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                    {String(idx + 1).padStart(2, "0")} &middot; {project.category}
                  </p>
                  <span className="font-sans text-[11px] text-ink-muted">
                    {project.classification}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.015em] text-ink sm:text-[1.85rem] sm:leading-[1.15]">
                  <Link
                    href={`/work/${project.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-2.5 text-sm leading-[1.7] text-ink-secondary">
                  {project.shortDescription}
                </p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-5">
                  <span className="font-sans text-[11px] text-ink-muted">
                    {project.technologies.slice(0, 3).join(" · ")}
                  </span>
                  <Link
                    href={`/work/${project.slug}`}
                    className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                  >
                    <span>Case Study</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-brand group-hover/link:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
