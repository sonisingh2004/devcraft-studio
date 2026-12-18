import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ProjectPreview } from "@/components/previews/ProjectPreview";

export function SelectedProjectsSection() {
  const lead = PROJECTS[1];
  const gridProjects = [PROJECTS[0], PROJECTS[2], PROJECTS[3], PROJECTS[4]];

  return (
    <section className="border-b border-border bg-subtle/40 py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 border-b border-border pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
              Selected Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.75rem]">
              Reference architectures &amp; internal product concepts.
            </h2>
            <p className="mt-4 text-sm leading-[1.7] text-ink-secondary sm:text-base">
              Built independently to demonstrate system design across workforce
              operations, financial workflows, B2B procurement, tourism, and
              cloud-kitchen logistics—never framed as fabricated client work.
            </p>
          </div>
          <Link
            href="/work"
            className="inline-flex shrink-0 items-center gap-2 border-b border-border-strong pb-1 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <span>View Full Index ({PROJECTS.length})</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        {/* Lead Case Study Row */}
        <Reveal className="mt-14">
          <article className="group grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <Link href={`/work/${lead.slug}`} className="block">
                <ProjectPreview
                  src={lead.imageSrc}
                  alt={lead.imageAlt}
                  aspectClass="aspect-[16/10]"
                />
              </Link>
            </div>

            <div className="lg:col-span-5">
              <p className="font-sans text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                01 &middot; {lead.category} &middot; {lead.classification}
              </p>
              <h3 className="mt-3 font-display text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.25rem]">
                <Link
                  href={`/work/${lead.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {lead.title}
                </Link>
              </h3>
              <p className="mt-4 text-sm leading-[1.75] text-ink-secondary sm:text-base">
                {lead.shortDescription}
              </p>
              <p className="mt-5 font-sans text-[11px] text-ink-muted">
                {lead.scopeTags.join(" · ")}
              </p>
              <div className="mt-7">
                <Link
                  href={`/work/${lead.slug}`}
                  className="inline-flex items-center gap-2 border-b border-border-strong pb-1 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <span>Read Case Study</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Remaining 4 Projects in Clean Unboxed Editorial Grid */}
        <div className="mt-20 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
          {gridProjects.map((project, idx) => (
            <Reveal key={project.slug} delayMs={(idx % 2) * 60}>
              <article className="group flex flex-col">
                <Link href={`/work/${project.slug}`} className="block">
                  <ProjectPreview
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    aspectClass="aspect-[16/10]"
                  />
                </Link>

                <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-border pt-4">
                  <p className="font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                    0{idx + 2} &middot; {project.category}
                  </p>
                  <span className="font-sans text-[11px] text-ink-muted">
                    {project.classification}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.015em] text-ink sm:text-[1.85rem]">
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

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="font-sans text-[11px] text-ink-muted">
                    {project.technologies.slice(0, 3).join(" · ")}
                  </span>
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                  >
                    <span>Case Study</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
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
