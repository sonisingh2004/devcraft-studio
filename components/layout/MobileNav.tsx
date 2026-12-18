"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useState } from "react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/agency";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon, CloseIcon, MenuIcon } from "@/components/ui/Icons";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const drawerId = useId();

  useLayoutEffect(() => {
    return () => setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={drawerId}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-border bg-surface text-ink transition-colors hover:border-border-strong hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
      </button>

      {open ? (
        <div
          id={drawerId}
          className="fixed inset-x-0 top-[69px] z-50 border-b border-border bg-canvas/98 px-6 pb-8 pt-6 shadow-[0_12px_32px_rgba(22,24,29,0.08)] backdrop-blur-sm"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onNavigate={() => setOpen(false)}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between rounded-[4px] px-3 py-3 text-base font-medium transition-colors ${
                    active
                      ? "bg-accent-soft text-accent"
                      : "text-ink hover:bg-subtle"
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 border-t border-border pt-6">
            <ButtonLink
              href="/contact"
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => setOpen(false)}
            >
              Start a Project
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
            <p className="mt-4 text-xs text-ink-muted">
              Direct inquiries:{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-medium text-ink underline underline-offset-4"
              >
                {SITE_CONFIG.email}
              </a>
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
