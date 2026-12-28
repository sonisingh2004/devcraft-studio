"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PRIMARY_NAV_LINKS, SITE_CONFIG } from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { MobileNav } from "@/components/layout/MobileNav";

const SCROLL_THRESHOLD = 24;

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const hasDarkHero =
    pathname === "/" ||
    pathname === "/work" ||
    pathname.startsWith("/work/") ||
    pathname === "/services" ||
    pathname === "/about" ||
    pathname === "/contact";
  const transparent = hasDarkHero && !scrolled;

  const isActive = (href: string) => {
    if (href.includes("#")) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`theme-dark fixed inset-x-0 top-0 z-40 h-[var(--header-height)] border-b transition-[background-color,border-color] duration-300 ease-brand ${
        transparent
          ? "border-transparent bg-transparent"
          : "border-navy-line bg-canvas/85 backdrop-blur-md"
      }`}
    >
      <Container className="flex h-full items-center justify-between gap-6">
        <Link
          href="/"
          aria-label={`${SITE_CONFIG.name}, home`}
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus"
        >
          <Image
            src="/brand/devcraft-mark.png"
            alt=""
            width={394}
            height={265}
            priority
            className="h-9 w-auto transition-transform duration-150 group-hover:scale-[1.03]"
          />
          <span aria-hidden="true" className="font-display text-[17px] tracking-[-0.02em] text-ink">
            <span className="font-semibold">DevCraft</span>
            <span className="ml-1.5 font-normal text-ink-secondary">Studio</span>
          </span>
        </Link>

        <nav
          aria-label="Main Navigation"
          className="hidden items-center lg:flex"
        >
          {PRIMARY_NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative px-4 py-2 text-sm font-medium transition-colors duration-150 after:absolute after:inset-x-4 after:-bottom-px after:h-[2px] after:origin-left after:bg-accent after:transition-transform after:duration-300 after:ease-brand after:content-[''] ${
                  active
                    ? "text-ink after:scale-x-100"
                    : "text-ink-secondary after:scale-x-0 hover:text-ink hover:after:scale-x-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            {transparent ? (
              <Link
                href="/contact"
                className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-white/25 bg-transparent px-4 text-sm font-medium text-ivory transition-colors duration-200 hover:border-white/60 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <span>Start a Project</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <Link
                href="/contact"
                className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-[#A65536] px-4 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#93482C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <span>Start a Project</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
          <MobileNav open={menuOpen} onOpenChange={setMenuOpen} />
        </div>
      </Container>
    </header>
  );
}
