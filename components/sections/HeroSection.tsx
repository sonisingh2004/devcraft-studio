import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { PROJECTS } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ProjectPreview } from "@/components/previews/ProjectPreview";

function enterAt(delayMs: number): CSSProperties {
  return { "--enter-delay": `${delayMs}ms` } as CSSProperties;
}

export function HeroSection() {
  const featured = PROJECTS[0];
  const detail = PROJECTS.find((project) => project.slug === "b2b-industrial-marketplace") ?? PROJECTS[1];

  return (
    <section className="theme-dark -mt-[var(--header-height)] flex flex-col overflow-hidden bg-navy pb-12 pt-[calc(var(--header-height)+clamp(3rem,8vh,6rem))] lg:min-h-[100svh] lg:pb-14">
      <Container className="flex flex-1 flex-col">
        <div className="grid flex-1 grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-0">
          <div className="flex flex-col justify-between gap-14 lg:col-span-7 lg:py-2">
            <div>
              <div style={enterAt(0)} className="hero-fade flex items-center gap-4">
                <span aria-hidden="true" className="h-px w-10 bg-terracotta" />
                <p className="text-sm font-medium tracking-[0.01em] text-accent">
                  Independent software development studio
                </p>
              </div>

              <h1 className="type-display mt-7 lg:mt-9">
                <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                  <span style={enterAt(120)} className="hero-rise block">
                    Digital ideas.
                  </span>
                </span>
                <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                  <span style={enterAt(240)} className="hero-rise block">
                    Built into <span className="text-terracotta">reality.</span>
                  </span>
                </span>
              </h1>
            </div>

            <div>
              <p style={enterAt(360)} className="hero-fade type-lead max-w-[30rem]">
                We design and develop custom websites, web applications, and
                business platforms that solve real problems and help businesses
                move forward.
              </p>

              <div style={enterAt(460)} className="hero-fade mt-9 flex flex-wrap items-center gap-4">
                <ButtonLink href="/contact" variant="primary" size="lg">
                  Discuss Your Project
                  <ArrowRightIcon className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink href="/work" variant="secondary" size="lg">
                  Explore Our Work
                </ButtonLink>
              </div>

              <p style={enterAt(520)} className="hero-fade mt-8 text-sm text-ink-muted">
                Websites · Applications · Digital Products
              </p>

              <p style={enterAt(600)} className="hero-fade mt-10 max-w-[30rem] border-t border-navy-line pt-6 text-sm text-ink-secondary">
                Thoughtful planning. Reliable engineering. Clear communication.
              </p>
            </div>
          </div>

          <div style={enterAt(400)} className="hero-fade relative pb-14 lg:col-span-5 lg:pb-16">
            <div className="mb-4 flex items-baseline justify-between gap-4 text-sm">
              <p className="text-ink-muted">
                Featured concept <span className="text-ink-secondary">· {featured.title}</span>
              </p>
              <Link
                href={`/work/${featured.slug}`}
                className="hidden shrink-0 items-center gap-1.5 text-ink-secondary transition-colors duration-150 hover:text-ink sm:inline-flex"
              >
                <span>View case study</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="group relative">
              <div className="overflow-hidden rounded-[4px] border border-navy-line">
                <ProjectPreview
                  src={featured.imageSrc}
                  alt={featured.imageAlt}
                  priority
                  aspectClass="aspect-[4/5] lg:aspect-[4/5]"
                />
              </div>
            </div>

            <Link
              href={`/work/${detail.slug}`}
              className="group absolute bottom-0 left-4 w-[46%] sm:w-[42%] lg:-left-14 lg:w-[46%]"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] border-4 border-navy bg-navy-raised">
                <Image
                  src={detail.imageSrc}
                  alt={`Vendor quote comparison view from the ${detail.title} concept`}
                  fill
                  sizes="(max-width: 1024px) 46vw, 300px"
                  className="origin-[57%_30%] scale-[1.6] object-cover transition-transform duration-700 ease-brand group-hover:scale-[1.7]"
                />
              </div>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
