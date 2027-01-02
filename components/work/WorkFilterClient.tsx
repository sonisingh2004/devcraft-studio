"use client";

import Link from "next/link";
import { useState } from "react";
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/projects";
import type { ProjectCategory } from "@/types/agency";
import { ProjectPreview } from "@/components/previews/ProjectPreview";
import { ArrowRightIcon } from "@/components/ui/Icons";

const WORK_PRIORITY: Readonly<Record<string, number>> = {
  "interactive-3d-cafe-website": 0,
  "little-tin-bakery-website": 1,
};

const WORK_PROJECTS = [...PROJECTS].sort(
  (first, second) =>
    (WORK_PRIORITY[first.slug] ?? 2) - (WORK_PRIORITY[second.slug] ?? 2),
);

export function WorkFilterClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? WORK_PROJECTS
      : WORK_PROJECTS.filter((project) => project.category === selectedCategory);

  const isSingle = filteredProjects.length === 1;

  return (
    <div>
      {/* Filter toolbar */}
      <div className="border-b border-border pb-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm transition-all duration-150 ${
                    active
                      ? "border-navy bg-navy font-medium text-ivory shadow-sm"
                      : "border-border bg-surface/80 text-ink-secondary hover:border-border-strong hover:bg-surface hover:text-ink"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-sans text-[11px] tabular-nums ${
                      active ? "text-ivory/70" : "text-ink-muted"
                    }`}
                  >
                    {String(count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
          <span className="hidden font-sans text-[11px] uppercase tracking-[0.14em] text-ink-muted sm:inline-block">
            {String(filteredProjects.length).padStart(2, "0")} Systems
          </span>
        </div>
      </div>

      {/* Results */}
      {filteredProjects.length === 0 ? (
        <div className="mt-14 border-t border-border py-12">
          <p className="font-display text-2xl text-ink">
            No projects in this category yet.
          </p>
          <p className="mt-2 text-sm text-ink-secondary">
            Select &ldquo;All&rdquo; to view all available platform concepts.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className="mt-5 inline-flex items-center border-b border-border-strong pb-1 text-sm font-medium text-ink hover:border-accent hover:text-accent cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div
          key={selectedCategory}
          className="animate-editorial-enter mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8"
        >
          {filteredProjects.map((project, index) => {
            const isFeatured =
              selectedCategory === "All" && index === 0 && !isSingle;
            const isWide = isSingle || isFeatured;
            return (
              <article
                key={project.slug}
                className={`group relative flex flex-col overflow-hidden rounded-[10px] border border-border bg-surface shadow-[0_10px_32px_-16px_rgba(20,40,59,0.14)] transition-[transform,border-color,box-shadow] duration-300 ease-brand hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_24px_52px_-18px_rgba(20,40,59,0.2)] ${
                  isWide
                    ? "md:col-span-2 md:grid md:grid-cols-12 md:items-stretch"
                    : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-terracotta transition-transform duration-300 ease-brand group-hover:scale-x-100"
                />

                {/* Warm-stone stage: clean, airy contrast without heavy dark boxes */}
                <div
                  className={`flex items-center justify-center bg-[#ece7dd]/75 p-4 sm:p-5 ${
                    isWide ? "md:col-span-7 md:p-7" : ""
                  }`}
                >
                  <Link
                    href={`/work/${project.slug}`}
                    aria-label={`View case study: ${project.title}`}
                    className="block w-full overflow-hidden rounded-[6px] border border-ink/10 bg-surface shadow-[0_12px_28px_-12px_rgba(20,40,59,0.18)] transition-transform duration-300 ease-brand group-hover:scale-[1.015]"
                  >
                    <ProjectPreview
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      aspectClass="aspect-[2/1]"
                      sizes="(max-width: 768px) 100vw, 640px"
                      className="rounded-none border-0 shadow-none"
                    />
                  </Link>
                </div>

                <div
                  className={
                    isWide
                      ? "flex flex-col justify-between p-6 md:col-span-5 md:p-8"
                      : "flex flex-1 flex-col p-6"
                  }
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
                        {isFeatured
                          ? `Featured · 01 · ${project.category}`
                          : `${String(index + 1).padStart(2, "0")} · ${project.category}`}
                      </span>
                      <span className="font-sans text-[11px] text-ink-muted">
                        {project.classification}
                      </span>
                    </div>

                    <h2
                      className={`mt-3 font-display font-medium leading-[1.14] tracking-[-0.02em] text-ink ${
                        isWide
                          ? "text-2xl sm:text-[2rem]"
                          : "text-xl sm:text-[1.6rem]"
                      }`}
                    >
                      <Link
                        href={`/work/${project.slug}`}
                        className="transition-colors hover:text-accent"
                      >
                        {project.title}
                      </Link>
                    </h2>

                    <p className="mt-2.5 text-sm leading-[1.65] text-ink-secondary">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-4">
                    <span className="font-sans text-[11px] text-ink-muted">
                      {project.technologies.slice(0, 3).join(" · ")}
                    </span>
                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
                      >
                        <span>View Live Demo</span>
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border-strong transition-colors duration-200 group-hover/link:border-terracotta group-hover/link:bg-terracotta group-hover/link:text-white">
                          <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-brand group-hover/link:translate-x-0.5" />
                        </span>
                      </a>
                    ) : (
                      <Link
                        href={`/work/${project.slug}`}
                        className="group/link inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
                      >
                        <span>View Case Study</span>
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border-strong transition-colors duration-200 group-hover/link:border-terracotta group-hover/link:bg-terracotta group-hover/link:text-white">
                          <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-brand group-hover/link:translate-x-0.5" />
                        </span>
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
