"use client";

import { useState } from "react";
import { PROCESS_STEPS } from "@/data/agency";

export function ProcessInteractive() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STEPS[activeIndex];

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
      <div
        role="tablist"
        aria-label="Development process stages"
        className="border-t border-ink/15 lg:col-span-5"
      >
        {PROCESS_STEPS.map((step, index) => {
          const active = index === activeIndex;
          return (
            <button
              key={step.number}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIndex(index)}
              className={`group flex w-full items-center justify-between gap-4 border-b border-l-2 border-ink/15 py-5 pl-4 pr-3 text-left transition-colors duration-200 cursor-pointer ${
                active
                  ? "border-l-terracotta bg-surface"
                  : "border-l-transparent hover:bg-surface/50"
              }`}
            >
              <div className="flex items-baseline gap-5">
                <span
                  className={`font-sans text-xs ${
                    active ? "font-semibold text-terracotta" : "text-ink-muted"
                  }`}
                >
                  {step.number}
                </span>
                <span
                  className={`text-base tracking-[-0.01em] sm:text-[17px] ${
                    active
                      ? "font-semibold text-ink"
                      : "font-normal text-ink-muted group-hover:text-ink"
                  }`}
                >
                  {step.title}
                </span>
              </div>
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full bg-terracotta transition-opacity ${
                  active ? "opacity-100" : "opacity-0"
                }`}
              />
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7 lg:border-l lg:border-border lg:pl-14 lg:pt-2">
        <div
          key={current.number}
          className="animate-editorial-enter flex h-full flex-col justify-between border-t border-border pt-8 lg:border-t-0 lg:pt-0"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-sans text-xs uppercase tracking-[0.14em] text-accent">
                Stage {current.number} / 06
              </span>
              <span className="font-sans text-xs text-ink-muted">
                Structured Milestone
              </span>
            </div>

            <h3 className="mt-6 font-display text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-ink sm:text-4xl">
              {current.title}
            </h3>

            <p className="mt-5 max-w-xl text-base leading-[1.75] text-ink-secondary sm:text-[17px]">
              {current.summary}
            </p>
          </div>

          <div className="mt-10 border-t border-border pt-6">
            <div className="font-sans text-[10px] uppercase tracking-[0.12em] text-ink-muted">
              Primary Stage Deliverable
            </div>
            <div className="mt-2 font-display text-xl text-ink">
              {current.output}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
