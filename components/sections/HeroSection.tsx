import Link from "next/link";
import type { CSSProperties } from "react";
import { SITE_CONFIG } from "@/data/agency";
import { PROJECTS } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ProjectPreview } from "@/components/previews/ProjectPreview";

const HERO_FACTS = [
  {
    value: String(PROJECTS.length).padStart(2, "0"),
    label: "Platform concepts",
  },
  {
    value: "Dedicated",
    label: "Engineering team",
  },
  {
    value: "100%",
    label: "Code ownership",
  },
];

function enterAt(delayMs: number): CSSProperties {
  return { "--enter-delay": `${delayMs}ms` } as CSSProperties;
}

export function HeroSection() {
  const featured =
    PROJECTS.find((project) => project.slug === "core-banking-management-system") ??
    PROJECTS[0];

  return (
    <section className="theme-dark relative -mt-[var(--header-height)] bg-canvas pt-[calc(var(--header-height)+clamp(1.75rem,4.5vh,3rem))]">
      {/* Backdrop: faint column hairlines + subtle depth gradient */}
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
        <div
          style={enterAt(0)}
          className="hero-fade flex flex-wrap items-center justify-between gap-x-6 gap-y-2"
        >
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="h-6 w-px bg-gold" />
            <p className="text-sm font-medium tracking-[0.01em] text-accent">
              Independent software development studio
            </p>
          </div>
          <p className="flex items-center gap-2.5 text-sm font-medium text-ink">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#4ADE80]/50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4ADE80]" />
            </span>
            Available for new projects
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:mt-7 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h1 className="hero-title lg:col-span-9">
            <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
              <span style={enterAt(120)} className="hero-rise block">
                Digital ideas.
              </span>
            </span>
            <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
              <span style={enterAt(240)} className="hero-rise block">
                Built into{" "}
                <span className="serif-accent text-[1.12em] leading-[0.9] text-terracotta">
                  reality.
                </span>
              </span>
            </span>
          </h1>

          <aside
            style={enterAt(300)}
            className="hero-fade lg:col-span-3 lg:border-l lg:border-navy-line/80 lg:pl-6"
          >
            <div className="grid grid-cols-3 gap-4 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-navy-line/70">
              {HERO_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="lg:py-2.5 lg:first:pt-0 lg:last:pb-0"
                >
                  <p className="font-display text-xl leading-none tracking-[-0.02em] text-ink sm:text-2xl">
                    {fact.value}
                  </p>
                  <p className="mt-1.5 font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>
          </aside>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-7 border-t border-navy-line/80 pt-6 lg:mt-8 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pt-7">
          <div className="lg:col-span-7">
            <p
              style={enterAt(360)}
              className="hero-fade max-w-xl text-lg leading-[1.6] text-ink-secondary sm:text-xl"
            >
              We design and develop custom websites, web applications, and
              business platforms that solve real problems and help businesses
              move forward.
            </p>
            <div
              style={enterAt(420)}
              className="hero-fade mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-secondary"
            >
              <span>Thoughtful planning.</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold/80" />
              <span>Reliable engineering.</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold/80" />
              <span>Clear communication.</span>
            </div>
          </div>

          <div
            style={enterAt(460)}
            className="hero-fade flex flex-col items-start gap-3 lg:col-span-5 lg:items-end"
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink
                href="/contact"
                variant="primary"
                size="xl"
                className="group"
              >
                Start a Project
                <span className="ml-1.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-navy/10 transition-colors duration-200 group-hover:bg-navy/20">
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover:translate-x-0.5" />
                </span>
              </ButtonLink>
              <Link
                href="/work"
                className="group/link inline-flex items-center gap-2 text-[15px] font-medium text-ink-secondary transition-colors duration-150 hover:text-ink"
              >
                <span className="border-b border-navy-stroke pb-0.5 transition-colors duration-150 group-hover/link:border-ink">
                  Explore Our Work
                </span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover/link:translate-x-0.5" />
              </Link>
            </div>
            <p className="text-xs text-ink-muted">
              Replies {SITE_CONFIG.responseSla.toLowerCase()}
            </p>
          </div>
        </div>

        {/* Full-width featured project showcase, overlapping the next section */}
        <div
          style={enterAt(540)}
          className="hero-fade relative z-10 -mb-10 mt-8 lg:-mb-20 lg:mt-10"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm">
            <p className="text-ink-muted">
              Featured concept &middot;{" "}
              <span className="text-ink-secondary">{featured.title}</span>
            </p>
            <Link
              href={`/work/${featured.slug}`}
              className="group/link inline-flex items-center gap-1.5 text-ink-secondary transition-colors duration-150 hover:text-ink"
            >
              <span>View case study</span>
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-brand group-hover/link:translate-x-0.5" />
            </Link>
          </div>

          <Link
            href={`/work/${featured.slug}`}
            aria-label={`View case study: ${featured.title}`}
            className="group relative block"
          >
            {/* Offset outline: one restrained signature detail */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 -right-4 hidden h-full w-full rounded-[10px] border border-gold/40 sm:block"
            />
            <ProjectPreview
              src={featured.imageSrc}
              alt={featured.imageAlt}
              priority
              framed
              frameLabel={`devcraft.studio/work/${featured.slug}`}
              aspectClass="aspect-[2/1]"
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="relative"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
