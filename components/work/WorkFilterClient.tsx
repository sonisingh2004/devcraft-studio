"use client";

import Link from "next/link";
import { useState } from "react";
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/projects";
import type { ProjectCategory } from "@/types/agency";
import { ProjectPreview } from "@/components/previews/ProjectPreview";
import { ArrowRightIcon } from "@/components/ui/Icons";

export function WorkFilterClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const isSingle = filteredProjects.length === 1;
  const isStaggered = filteredProjects.length > 2;

  return (
    <div>
      {/* Filter toolbar */}
      <div className="z-20 rounded-xl border border-border bg-surface p-4 shadow-card lg:sticky lg:top-[calc(var(--header-height)_+_1rem)] lg:p-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5"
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
                  className={`inline-flex h-9 items-center gap-2 rounded-md border px-3.5 text-sm transition-colors duration-150 cursor-pointer ${
                    active
                      ? "border-ink bg-ink font-medium text-ivory"
                      : "border-transparent text-ink-secondary hover:border-border hover:bg-canvas hover:text-ink"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-sans text-[11px] ${
                      active ? "text-ivory/65" : "text-ink-muted"
                    }`}
                  >
                    {String(count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="shrink-0 font-sans text-[11px] uppercase tracking-[0.14em] text-ink-muted xl:pl-4">
            Showing {String(filteredProjects.length).padStart(2, "0")} of{" "}
            {String(PROJECTS.length).padStart(2, "0")} builds
          </p>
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
          className="animate-editorial-enter mt-10 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2"
        >
          {filteredProjects.map((project, index) => {
            const stagger = isStaggered && index % 2 === 1;

            return (
              <article
                key={project.slug}
                className={`group flex flex-col ${
                  isSingle
                    ? "md:col-span-2 md:grid md:grid-cols-12 md:items-center md:gap-12"
                    : ""
                } ${stagger ? "md:mt-14" : ""}`}
              >
                <div className={isSingle ? "md:col-span-7" : ""}>
                  <Link
                    href={`/work/${project.slug}`}
                    aria-label={`View case study: ${project.title}`}
                    className="block"
                  >
                    <ProjectPreview
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      aspectClass="aspect-[2/1]"
                      sizes="(max-width: 768px) 100vw, 640px"
                      className="rounded-md shadow-[0_18px_40px_-26px_rgba(20,40,59,0.4)] transition-shadow duration-300 group-hover:shadow-[0_26px_52px_-22px_rgba(20,40,59,0.5)]"
                    />
                  </Link>
                </div>

                <div
                  className={
                    isSingle
                      ? "mt-6 md:col-span-5 md:mt-0 md:pb-1"
                      : "flex flex-1 flex-col pt-5"
                  }
                >
                  <div className="flex items-baseline justify-between gap-4 border-t border-ink/15 pt-4">
                    <span className="font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                      {String(index + 1).padStart(2, "0")} &middot;{" "}
                      {project.category}
                    </span>
                    <span className="font-sans text-[11px] text-ink-muted">
                      {project.classification}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-medium leading-[1.15] tracking-[-0.02em] text-ink sm:text-[1.9rem]">
                    <Link
                      href={`/work/${project.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {project.title}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm leading-[1.7] text-ink-secondary">
                    {project.shortDescription}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                    <span className="font-sans text-[11px] text-ink-muted">
                      {project.technologies.slice(0, 3).join(" · ")}
                    </span>
                    <Link
                      href={`/work/${project.slug}`}
                      className="group/link inline-flex items-center gap-2.5 text-sm font-medium text-ink transition-colors hover:text-accent"
                    >
                      <span>View Case Study</span>
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border-strong transition-colors duration-200 group-hover/link:border-terracotta group-hover/link:bg-terracotta group-hover/link:text-white">
                        <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-brand group-hover/link:translate-x-0.5" />
                      </span>
                    </Link>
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
