"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { PRIMARY_NAV_LINKS, SITE_CONFIG } from "@/data/agency";
import { ArrowRightIcon, CloseIcon, MenuIcon } from "@/components/ui/Icons";

interface MobileNavProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileNav({ open, onOpenChange }: MobileNavProps) {
  const pathname = usePathname();
  const drawerId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onOpenChange(false);
  }, [pathname, onOpenChange]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusable = () =>
      Array.from(drawerRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);

    getFocusable()[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onOpenChange(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      const items = getFocusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const handleResize = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        onOpenChange(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [open, onOpenChange]);

  const isActive = (href: string) => {
    if (href.includes("#")) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={drawerId}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => onOpenChange(!open)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-ink transition-colors duration-150 hover:border-border-strong hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      >
        {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
      </button>

      {open && typeof document !== "undefined"
        ? createPortal(
            <div
              id={drawerId}
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="theme-dark fixed inset-x-0 bottom-0 top-[var(--header-height)] z-50 flex flex-col overflow-y-auto bg-[#0f2030] px-6 pb-8 pt-4"
            >
              <nav aria-label="Mobile Navigation">
                <ul className="border-t border-white/12">
                  {PRIMARY_NAV_LINKS.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <li key={item.href} className="border-b border-white/12">
                        <Link
                          href={item.href}
                          onClick={() => onOpenChange(false)}
                          aria-current={active ? "page" : undefined}
                          className={`flex items-center justify-between py-5 font-display text-2xl font-medium tracking-[-0.02em] transition-colors duration-150 ${
                            active
                              ? "text-[#d68666]"
                              : "text-ivory hover:text-[#d68666]"
                          }`}
                        >
                          <span>{item.label}</span>
                          {active ? (
                            <span
                              aria-hidden="true"
                              className="h-2 w-2 rounded-full bg-[#d68666]"
                            />
                          ) : (
                            <ArrowRightIcon className="h-4 w-4 text-slate-muted" />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-auto pt-10">
                <Link
                  href="/contact"
                  onClick={() => onOpenChange(false)}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-[#A65536] px-6 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-[#93482C]"
                >
                  <span>Start a Project</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <p className="mt-5 text-sm text-slate-muted">
                  Direct inquiries:{" "}
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-medium text-ivory underline underline-offset-4 hover:text-[#d68666]"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </p>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
