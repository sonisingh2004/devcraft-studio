"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon } from "@/components/ui/Icons";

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
      {/* Balanced top row: left headline/copy/CTA + right interactive project switcher */}
      <div className="mt-5 grid grid-cols-1 gap-8 lg:mt-6 lg:grid-cols-12 lg:items-stretch lg:gap-10">
        <div className="lg:col-span-7">{children}</div>

        <aside
          className="hero-fade flex flex-col justify-between gap-6 lg:col-span-5"
          style={{ "--enter-delay": "360ms" } as React.CSSProperties}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className="hidden border-t border-white/12 pt-4 lg:block">
            <div className="flex items-center justify-between gap-4">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-gold-light">
                Featured Systems
              </p>
              <span className="font-sans text-[11px] tabular-nums text-slate-muted">
                0{projects.length} platforms
              </span>
            </div>
            <p className="mt-2.5 max-w-sm text-sm leading-[1.6] text-ivory-muted">
              Production platforms engineered for real operational workflows. Select a system to preview its interface below.
            </p>
          </div>

          <div
            className="overflow-hidden rounded-[8px] border border-white/12 bg-[#0c1b29]/75 px-4 shadow-[0_20px_48px_-18px_rgba(6,14,22,0.75)] backdrop-blur-md"
            role="tablist"
            aria-label="Featured projects preview"
          >
            {projects.map((project, idx) => {
              const isActive = project.slug === active.slug;
              const isLast = idx === projects.length - 1;
              return (
                <button
                  key={project.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSlug(project.slug)}
                  className={`group relative flex w-full cursor-pointer items-baseline justify-between gap-4 py-3.5 text-left transition-colors duration-200 ${
                    isLast ? "" : "border-b"
                  } ${
                    isActive
                      ? "border-white/15 text-ivory"
                      : "border-white/10 text-ivory-muted hover:border-white/25 hover:text-ivory"
                  }`}
                >
                  {isActive && (
                    <span
                      key={active.slug}
                      aria-hidden="true"
                      style={{ animationPlayState: isPaused ? "paused" : "running" }}
                      className="hero-tab-progress pointer-events-none absolute -inset-x-4 bottom-0 h-[2px] bg-[#d68666]"
                    />
                  )}
                  <div className="flex min-w-0 items-baseline gap-4">
                    <span
                      className={`font-sans text-[11px] tabular-nums transition-colors ${
                        isActive ? "text-[#d68666]" : "text-slate-muted"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate font-display text-[17px] font-medium tracking-[-0.015em]">
                      {project.shortTitle}
                    </span>
                  </div>

                  <span
                    className={`shrink-0 font-sans text-[11px] transition-colors ${
                      isActive ? "text-ivory-muted" : "text-slate-muted/80"
                    }`}
                  >
                    {project.label}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>
      </div>

      {/* Product showcase frame crossing the navy-to-cream seam */}
      <div
        ref={frameRef}
        style={{ "--enter-delay": "460ms" } as React.CSSProperties}
        className="hero-fade relative mt-7 will-change-transform lg:mt-9"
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
          setTilt({ rx: -y * 3.5, ry: x * 3.5 });
        }}
      >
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

          <div className="relative aspect-[19/10] w-full overflow-hidden bg-navy-deep">
            {projects.map((project) => {
              const isActive = project.slug === active.slug;
              return (
                <Image
                  key={project.slug}
                  src={project.src}
                  alt={project.alt}
                  fill
                  priority={project.slug === projects[0].slug}
                  unoptimized
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  className={`object-cover object-top transition-[opacity,transform] duration-500 ease-brand ${
                    isActive
                      ? "showcase-ken-burns opacity-100"
                      : "pointer-events-none translate-y-1.5 scale-[1.015] opacity-0"
                  }`}
                />
              );
            })}
          </div>
        </Link>
      </div>
    </>
  );
}
