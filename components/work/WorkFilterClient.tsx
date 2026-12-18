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

  return (
    <div>
      {/* Filter Controls */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-border pb-5"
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
              className={`relative pb-1 text-sm transition-colors cursor-pointer ${
                active
                  ? "font-medium text-accent"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              <span>{category}</span>
              <span className="ml-1.5 font-sans text-[11px] text-ink-muted">
                ({count})
              </span>
              {active ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-accent"
                />
              ) : null}
            </button>
          );
        })}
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
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-16 lg:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const isLeadOdd =
              index === 0 && filteredProjects.length % 2 === 1;

            return (
              <article
                key={project.slug}
                className={`group flex flex-col ${
                  isLeadOdd
                    ? "lg:col-span-2 lg:grid lg:grid-cols-12 lg:items-end lg:gap-12"
                    : ""
                }`}
              >
                <div className={isLeadOdd ? "lg:col-span-7" : ""}>
                  <Link
                    href={`/work/${project.slug}`}
                    aria-label={`View case study: ${project.title}`}
                    className="block"
                  >
                    <ProjectPreview
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      aspectClass="aspect-[16/10]"
                      sizes="(max-width: 768px) 100vw, 640px"
                    />
                  </Link>
                </div>

                <div
                  className={
                    isLeadOdd
                      ? "mt-6 lg:col-span-5 lg:mt-0 lg:pb-1"
                      : "flex flex-1 flex-col pt-5"
                  }
                >
                  <div className="flex items-baseline justify-between gap-4 border-t border-ink/15 pt-4">
                    <span className="font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                      {project.category}
                    </span>
                    <span className="font-sans text-[11px] text-ink-muted">
                      {project.classification}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.015em] text-ink sm:text-[1.85rem]">
                    <Link
                      href={`/work/${project.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {project.title}
                    </Link>
                  </h2>

                  <p className="mt-2.5 text-sm leading-[1.7] text-ink-secondary">
                    {project.shortDescription}
                  </p>

                  <div
                    className={`flex flex-wrap items-center justify-between gap-4 ${
                      isLeadOdd ? "mt-6" : "mt-auto pt-5"
                    }`}
                  >
                    <span className="font-sans text-[11px] text-ink-muted">
                      {project.technologies.slice(0, 3).join(" · ")}
                    </span>
                    <Link
                      href={`/work/${project.slug}`}
                      className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                    >
                      <span>View Case Study</span>
                      <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover/link:translate-x-0.5" />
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
