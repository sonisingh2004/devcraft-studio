import Link from "next/link";
import type { CSSProperties } from "react";
import { PROJECTS } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import {
  ArrowRightIcon,
  BrowserIcon,
  CartIcon,
  DashboardIcon,
  SlidersIcon,
} from "@/components/ui/Icons";
import { HeroAmbientBackdrop } from "@/components/sections/HeroAmbientBackdrop";
import { KineticHeadlineWord } from "@/components/sections/KineticHeadlineWord";
import {
  HeroInteractive,
  type HeroProjectItem,
} from "@/components/sections/HeroShowcase";

const HERO_PROJECTS_META = [
  { slug: "core-banking-management-system", label: "Finance & Loans" },
  { slug: "hr-management-system", label: "Staff & Payroll" },
  { slug: "compliance-management-system", label: "Office & Records" },
  { slug: "eduodisha-education-platform", label: "Education Portal" },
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
      <HeroAmbientBackdrop />

      <Container className="relative">
        {/* Eyebrow row */}
        <div
          style={enterAt(0)}
          className="hero-fade flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:justify-between"
        >
          <div className="hidden items-center gap-3 sm:flex">
            <span aria-hidden="true" className="h-px w-6 bg-gold/80" />
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-gold-light">
              Websites &middot; Apps &middot; Business Software
            </p>
          </div>
          <div className="flex items-center gap-2.5 font-sans text-xs text-slate-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Available for new projects</span>
          </div>
        </div>

        <HeroInteractive projects={heroProjects}>
          <div className="mx-auto mt-4 max-w-3xl text-center sm:mt-6 lg:mt-8">
            <h1 className="hero-title text-ivory">
              <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <span style={enterAt(100)} className="hero-rise block">
                  We build custom
                </span>
              </span>
              <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <span style={enterAt(210)} className="hero-rise block">
                  business <KineticHeadlineWord />
                </span>
              </span>
            </h1>

            <p
              style={enterAt(300)}
              className="hero-fade mx-auto mt-4 max-w-xl text-base leading-[1.6] text-ivory-muted sm:text-[17px]"
            >
              From company websites to full business software&mdash;simple to
              use, built for you.
            </p>

            <div
              style={enterAt(340)}
              className="hero-fade mx-auto mt-5 grid max-w-[300px] grid-cols-2 gap-x-4 gap-y-2.5 sm:max-w-none sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-5"
            >
              {[
                { Icon: BrowserIcon, label: "Websites" },
                { Icon: CartIcon, label: "Online Stores" },
                { Icon: DashboardIcon, label: "Billing & HR Tools" },
                { Icon: SlidersIcon, label: "Custom Apps" },
              ].map(({ Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-ivory-muted"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-[#d68666]" />
                  <span>{label}</span>
                </span>
              ))}
            </div>

            <div
              style={enterAt(370)}
              className="hero-fade mt-6 flex flex-col items-center justify-center gap-x-6 gap-y-3 sm:flex-row sm:flex-wrap"
            >
              <Link
                href="/contact"
                className="group inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-[8px] bg-[#A65536] px-6 text-[15px] font-medium text-white shadow-[0_10px_28px_-10px_rgba(166,85,54,0.65)] transition-[background-color,transform,box-shadow] duration-200 ease-brand hover:-translate-y-px hover:bg-[#93482C] hover:shadow-[0_14px_32px_-10px_rgba(166,85,54,0.75)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta sm:w-auto"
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
              className="hero-fade mt-4 text-[11px] tracking-[0.01em] text-slate-muted sm:text-xs"
            >
              Built from scratch &middot; Mobile &amp; desktop &middot; Post-launch support
            </p>
          </div>
        </HeroInteractive>
      </Container>
    </section>
  );
}
