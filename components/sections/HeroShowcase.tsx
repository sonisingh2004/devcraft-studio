"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { HeroMockup } from "@/components/sections/HeroMockups";

const REAL_IMAGE_SLUGS = new Set([
  "interactive-3d-cafe-website",
  "little-tin-bakery-website",
]);

export interface HeroProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  label: string;
  classification: string;
  src: string;
  alt: string;
}

interface HeroInteractiveProps {
  projects: HeroProjectItem[];
  children: React.ReactNode;
}

export function HeroInteractive({ projects, children }: HeroInteractiveProps) {
  const [activeSlug, setActiveSlug] = useState(projects[0].slug);
  const [isPaused, setIsPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const frameRef = useRef<HTMLDivElement | null>(null);

  const active =
    projects.find((item) => item.slug === activeSlug) ?? projects[0];

  useEffect(() => {
    if (isPaused || projects.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      const currentIdx = projects.findIndex((p) => p.slug === active.slug);
      const nextIdx = (currentIdx + 1) % projects.length;
      setActiveSlug(projects[nextIdx].slug);
    }, 4200);

    return () => window.clearTimeout(timer);
  }, [active.slug, isPaused, projects]);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const progress = Math.min(Math.max(window.scrollY / 520, 0), 1);
      const liftY = -16 * progress;
      const scale = 1 - 0.015 * progress;
      el.style.transform = `translate3d(0, ${liftY}px, 0) scale(${scale})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Centered editorial headline + copy + visual chips + CTA */}
      {children}

      {/* 1-line horizontal project stepper + product showcase frame */}
      <div
        ref={frameRef}
        style={{ "--enter-delay": "420ms" } as React.CSSProperties}
        className="hero-fade relative mt-6 will-change-transform sm:mt-8 lg:mt-10"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          setIsPaused(false);
          setTilt({ rx: 0, ry: 0 });
        }}
        onMouseMove={(e) => {
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          setTilt({ rx: -y * 3, ry: x * 3 });
        }}
      >
        {/* 1-line horizontal stepper on desktop, clean 2-col underline tabs on mobile (all 4 visible) */}
        <div
          role="tablist"
          aria-label="Featured projects preview"
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className="mb-4 grid grid-cols-2 gap-x-4 gap-y-2 border-b border-white/12 sm:grid-cols-4 sm:gap-x-6"
        >
          {projects.map((project, idx) => {
            const isActive = project.slug === active.slug;
            return (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveSlug(project.slug)}
                className={`group relative flex cursor-pointer items-center justify-start gap-2 border-b pb-2.5 text-left transition-colors duration-200 sm:pb-3 ${
                  isActive
                    ? "border-white/15 text-ivory"
                    : "border-transparent text-slate-muted hover:border-white/25 hover:text-ivory-muted"
                }`}
              >
                {isActive && (
                  <span
                    key={active.slug}
                    aria-hidden="true"
                    style={{ animationPlayState: isPaused ? "paused" : "running" }}
                    className="hero-tab-progress pointer-events-none absolute inset-x-0 -bottom-px h-[2px] bg-[#d68666]"
                  />
                )}
                <span
                  className={`font-sans text-[11px] tabular-nums transition-colors ${
                    isActive ? "text-[#d68666]" : "text-slate-muted/70"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="truncate font-sans text-[13px] font-medium">
                  {project.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm">
          <p className="text-ivory-muted">
            <span className="font-medium text-ivory">{active.title}</span>
            <span className="mx-2 text-navy-stroke">&middot;</span>
            <span className="text-slate-muted">{active.classification}</span>
          </p>
          <Link
            href={`/work/${active.slug}`}
            className="group/link inline-flex items-center gap-1.5 text-ivory-muted transition-colors duration-150 hover:text-ivory"
          >
            <span>View case study</span>
            <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-brand group-hover/link:translate-x-0.5" />
          </Link>
        </div>

        {/* Ambient backlight behind the upper half of the product frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-6 top-2 h-72 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(214,134,102,0.24),rgba(72,130,184,0.28)_50%,transparent_72%)] blur-2xl"
        />

        <Link
          href={`/work/${active.slug}`}
          aria-label={`View case study: ${active.title}`}
          style={{
            transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
          className="group relative block overflow-hidden rounded-[8px] border border-white/15 bg-[#0f2030] shadow-[0_32px_68px_-22px_rgba(9,20,31,0.52)] ring-1 ring-inset ring-white/[0.06] transition-[box-shadow,transform] duration-300 ease-out hover:shadow-[0_38px_78px_-22px_rgba(9,20,31,0.62)]"
        >
          <div
            aria-hidden="true"
            className="relative flex items-center justify-between border-b border-white/10 bg-[#0f2030] px-4 py-2.5"
          >
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/18" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/18" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/18" />
            </div>

            <span className="absolute left-1/2 hidden max-w-[58%] -translate-x-1/2 truncate font-sans text-[11px] leading-[1.45] tracking-[0.01em] text-slate-muted sm:inline-block">
              devcraft.studio/work/{active.slug}
            </span>

            <span className="font-sans text-[11px] text-slate-muted/80 transition-colors duration-200 group-hover:text-ivory">
              Open &rarr;
            </span>
          </div>

          <div className="relative w-full overflow-hidden bg-white sm:aspect-[19/10]">
            {projects.map((project) => {
              const isActive = project.slug === active.slug;
              const useRealImage = REAL_IMAGE_SLUGS.has(project.slug);
              return (
                <div
                  key={project.slug}
                  aria-hidden={!isActive}
                  className={`transition-[opacity,transform] duration-500 ease-brand ${
                    isActive
                      ? "relative opacity-100 sm:absolute sm:inset-0"
                      : "pointer-events-none absolute inset-0 translate-y-1.5 scale-[1.01] opacity-0"
                  }`}
                >
                  {useRealImage ? (
                    <div className="relative aspect-[4/3] w-full sm:aspect-auto sm:h-full">
                      <Image
                        src={project.src}
                        alt={project.alt}
                        fill
                        priority={project.slug === projects[0].slug}
                        unoptimized
                        sizes="(max-width: 1280px) 100vw, 1200px"
                        className="object-cover object-top"
                      />
                    </div>
                  ) : (
                    <HeroMockup slug={project.slug} />
                  )}
                </div>
              );
            })}
          </div>
        </Link>
      </div>
    </>
  );
}
