"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE_CONFIG } from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon, BrandMark } from "@/components/ui/Icons";
import { MobileNav } from "@/components/layout/MobileNav";

export function SiteHeader() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/92 backdrop-blur-md">
      <Container className="flex h-[68px] items-center justify-between gap-6">
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <BrandMark className="h-7 w-7 transition-transform duration-150 group-hover:scale-[1.03]" />
          <div className="flex items-baseline gap-2">
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-ink">
              {SITE_CONFIG.name}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Main Navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-[4px] px-3.5 py-2 text-sm font-medium transition-colors duration-150 ${
                  active
                    ? "text-accent"
                    : "text-ink-secondary hover:bg-subtle/70 hover:text-ink"
                }`}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 -bottom-[1px] h-[2px] bg-accent"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <ButtonLink href="/contact" variant="primary" size="sm">
              Start a Project
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </ButtonLink>
          </div>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
