import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ProjectPreview } from "@/components/previews/ProjectPreview";

export function SelectedProjectsSection() {
  const lead = PROJECTS[0];
  const gridProjects = [
    PROJECTS.find((p) => p.slug === "compliance-management-system") ?? PROJECTS[2],
    PROJECTS.find((p) => p.slug === "tourism-platform") ?? PROJECTS[4],
    PROJECTS.find((p) => p.slug === "core-banking-management-system") ?? PROJECTS[1],
    PROJECTS.find((p) => p.slug === "eduodisha-education-platform") ?? PROJECTS[3],
  ];

  return (
    <section className="border-b border-border bg-subtle/40 py-20 lg:py-28">
      <Container>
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
              workforce management, regulatory compliance, core banking, and
              regional travel discovery.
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

        {/* Lead Case Study */}
        <Reveal className="mt-14">
          <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-8">
              <Link
                href={`/work/${lead.slug}`}
                aria-label={`View case study: ${lead.title}`}
                className="group block"
              >
                <ProjectPreview
                  src={lead.imageSrc}
                  alt={lead.imageAlt}
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 1024px) 100vw, 800px"
                />
              </Link>
            </div>

            <div className="lg:col-span-4 lg:pb-1">
              <p className="font-sans text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                01 &middot; {lead.category}
              </p>
              <h3 className="mt-3 font-display text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:text-[2.25rem]">
                <Link
                  href={`/work/${lead.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {lead.title}
                </Link>
              </h3>
              <p className="mt-4 text-sm leading-[1.75] text-ink-secondary">
                {lead.shortDescription}
              </p>
              <p className="mt-5 font-sans text-[11px] text-ink-muted">
                {lead.scopeTags.join(" · ")}
              </p>
              <div className="mt-6">
                <Link
                  href={`/work/${lead.slug}`}
                  className="group/link inline-flex items-center gap-2 border-b border-border-strong pb-1 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <span>Read Case Study</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover/link:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Remaining Projects, staggered editorial grid */}
        <div className="mt-20 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
          {gridProjects.map((project, idx) => (
            <Reveal
              key={project.slug}
              delayMs={(idx % 2) * 60}
              className={idx % 2 === 1 ? "md:mt-16" : ""}
            >
              <article className="group flex flex-col">
                <Link
                  href={`/work/${project.slug}`}
                  aria-label={`View case study: ${project.title}`}
                  className="block"
                >
                  <ProjectPreview
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    aspectClass="aspect-[16/10]"
                    sizes="(max-width: 768px) 100vw, 600px"
                  />
                </Link>

                <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-ink/15 pt-4">
                  <p className="font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                    0{idx + 2} &middot; {project.category}
                  </p>
                  <span className="font-sans text-[11px] text-ink-muted">
                    {project.classification}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.015em] text-ink sm:text-[1.9rem] sm:leading-[1.15]">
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

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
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
