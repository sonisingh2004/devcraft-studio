import Link from "next/link";
import type { CSSProperties } from "react";
import { PROJECTS } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/Icons";
import {
  HeroInteractive,
  type HeroProjectItem,
} from "@/components/sections/HeroShowcase";

const HERO_PROJECTS_META = [
  { slug: "core-banking-management-system", label: "Banking" },
  { slug: "hr-management-system", label: "HRMS" },
  { slug: "compliance-management-system", label: "Compliance" },
  { slug: "eduodisha-education-platform", label: "Education" },
] as const;

function enterAt(delayMs: number): CSSProperties {
  return { "--enter-delay": `${delayMs}ms` } as CSSProperties;
}

export function HeroSection() {
  const heroProjects: HeroProjectItem[] = HERO_PROJECTS_META.map(
    ({ slug, label }): HeroProjectItem | null => {
      const p = PROJECTS.find((item) => item.slug === slug);
      if (!p) return null;
      return {
        slug: p.slug,
        title: p.title,
        shortTitle: p.shortTitle,
        label,
        classification: p.classification,
        src: p.imageSrc,
        alt: p.imageAlt,
      };
    }
  ).filter((p): p is HeroProjectItem => p !== null);

  return (
    <section className="relative -mt-[var(--header-height)] bg-ivory pb-8 pt-[calc(var(--header-height)+clamp(1.5rem,3.5vh,2.5rem))] lg:pb-12">
      {/* Clean matte navy canvas ending ~77% down so the product frame crosses into warm cream */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[14%] top-0 overflow-hidden bg-gradient-to-b from-[#14283b] to-[#0f2030] sm:bottom-[19%] lg:bottom-[23%]"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(246,244,239,0.075) 1px, transparent 1px), linear-gradient(to bottom, rgba(246,244,239,0.075) 1px, transparent 1px)",
            backgroundSize: "96px 96px",
            maskImage:
              "radial-gradient(ellipse 85% 75% at 50% 40%, black 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 75% at 50% 40%, black 30%, transparent 100%)",
          }}
        />
      </div>

      <Container className="relative">
        {/* Eyebrow row */}
        <div
          style={enterAt(0)}
          className="hero-fade flex flex-wrap items-center justify-between gap-x-6 gap-y-2"
        >
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-gold/80" />
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-gold-light">
              Independent software development studio
            </p>
          </div>
          <p className="font-sans text-xs text-slate-muted">
            India &middot; Remote worldwide
          </p>
        </div>

        <HeroInteractive projects={heroProjects}>
          <h1 className="hero-title text-ivory">
            <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
              <span style={enterAt(100)} className="hero-rise block">
                Digital ideas.
              </span>
            </span>
            <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
              <span style={enterAt(210)} className="hero-rise block">
                Built into{" "}
                <span className="serif-accent text-[1.12em] leading-[0.9] text-[#d68666]">
                  reality.
                </span>
              </span>
            </span>
          </h1>

          <p
            style={enterAt(300)}
            className="hero-fade mt-5 max-w-xl text-base leading-[1.65] text-ivory-muted sm:text-lg"
          >
            We design and build custom websites, web applications, and business
            platforms that solve real operational problems and scale cleanly.
          </p>

          <div
            style={enterAt(370)}
            className="hero-fade mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <Link
              href="/contact"
              className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-[4px] bg-[#A65536] px-6 text-[15px] font-medium text-white shadow-[0_10px_28px_-10px_rgba(166,85,54,0.65)] transition-[background-color,transform,box-shadow] duration-200 ease-brand hover:-translate-y-px hover:bg-[#93482C] hover:shadow-[0_14px_32px_-10px_rgba(166,85,54,0.75)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
            >
              <span>Start a Project</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/work"
              className="group/link inline-flex items-center gap-2 text-[15px] font-medium text-ivory-muted transition-colors duration-150 hover:text-ivory"
            >
              <span className="border-b border-white/25 pb-0.5 transition-colors duration-150 group-hover/link:border-ivory">
                Explore Our Work
              </span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover/link:translate-x-0.5" />
            </Link>
          </div>

          <p
            style={enterAt(420)}
            className="hero-fade mt-4 text-xs tracking-[0.01em] text-slate-muted"
          >
            You own the code &middot; Weekly demos &middot; Reply within 1 business day
          </p>
        </HeroInteractive>
      </Container>
    </section>
  );
}
