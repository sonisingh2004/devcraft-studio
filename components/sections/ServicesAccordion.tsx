"use client";

import { useState } from "react";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { ArrowRightIcon } from "@/components/ui/Icons";

export function ServicesAccordion() {
  const [openId, setOpenId] = useState<string>(SERVICES[0].id);

  return (
    <div className="divide-y divide-border border-y border-border">
      {SERVICES.map((service) => {
        const isOpen = openId === service.id;

        return (
          <div key={service.id} className="py-7">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() =>
                setOpenId((prev) => (prev === service.id ? "" : service.id))
              }
              className="group flex w-full items-start justify-between gap-6 text-left cursor-pointer"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-8">
                <span className="font-sans text-xs text-ink-muted">
                  {service.index}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-medium tracking-[-0.015em] text-ink transition-colors group-hover:text-accent sm:text-[1.9rem] sm:leading-[1.15]">
                    {service.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-[1.65] text-ink-secondary">
                    {service.shortSummary}
                  </p>
                </div>
              </div>

              <span
                aria-hidden="true"
                className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                  isOpen
                    ? "border-terracotta bg-terracotta text-white"
                    : "border-border-strong text-ink-muted group-hover:border-ink group-hover:text-ink"
                }`}
              >
                <span className="relative block h-3.5 w-3.5">
                  <span className="absolute left-1/2 top-1/2 h-px w-3.5 -translate-x-1/2 -translate-y-1/2 bg-current" />
                  <span
                    className={`absolute left-1/2 top-1/2 h-3.5 w-px -translate-x-1/2 -translate-y-1/2 bg-current transition-transform duration-200 ease-brand ${
                      isOpen ? "scale-y-0" : "scale-y-100"
                    }`}
                  />
                </span>
              </span>
            </button>

            {isOpen ? (
              <div className="mt-6 grid grid-cols-1 gap-8 pl-0 sm:pl-12 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <div className="font-sans text-[10px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                    What We Deliver
                  </div>
                  <ul className="mt-3 space-y-2 text-sm leading-[1.6] text-ink-secondary">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 lg:col-span-6">
                  <div>
                    <div className="font-sans text-[10px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                      Business Problem Solved
                    </div>
                    <p className="mt-1.5 text-sm leading-[1.65] text-ink-secondary">
                      {service.problemsSolved}
                    </p>
                  </div>
                  <div>
                    <div className="font-sans text-[10px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                      When You Need It
                    </div>
                    <p className="mt-1.5 text-sm leading-[1.65] text-ink-secondary">
                      {service.whenYouNeedIt}
                    </p>
                  </div>
                  <div className="pt-1">
                    <Link
                      href={`/services#${service.id}`}
                      className="group/link inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-accent-hover"
                    >
                      <span>View full service scope</span>
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-brand group-hover/link:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
