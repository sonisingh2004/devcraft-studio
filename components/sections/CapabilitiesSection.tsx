import Link from "next/link";
import { CAPABILITIES } from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import {
  ArrowRightIcon,
  BrowserIcon,
  CartIcon,
  DashboardIcon,
  SlidersIcon,
} from "@/components/ui/Icons";

const CAPABILITY_META = [
  { Icon: BrowserIcon, href: "/services#full-stack-web-apps" },
  { Icon: DashboardIcon, href: "/services#admin-dashboards" },
  { Icon: CartIcon, href: "/services#ecommerce-solutions" },
  { Icon: SlidersIcon, href: "/services#saas-product-development" },
] as const;

export function CapabilitiesSection() {
  return (
    <section className="border-b border-border bg-canvas py-14 lg:py-20">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                Capabilities
              </p>
              <h2 className="section-title mt-4">
                Four core disciplines, built around real business operations.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-[1.7] text-ink-secondary sm:text-base">
                We focus on custom web engineering where clarity, data
                integrity, and long-term maintainability matter more than
                surface trends.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
          {CAPABILITIES.map((item, idx) => {
            const { Icon, href } =
              CAPABILITY_META[idx % CAPABILITY_META.length];
            return (
              <Reveal key={item.index} delayMs={idx * 90} className="h-full">
                <Link
                  href={href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[6px] border border-border/80 bg-surface/55 p-6 transition-[transform,background-color,border-color,box-shadow] duration-300 ease-brand hover:-translate-y-1 hover:border-border-strong hover:bg-surface hover:shadow-[0_16px_36px_-18px_rgba(20,40,59,0.16)] sm:p-7"
                >
                  {/* Animated terracotta top rule sweep */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-terracotta transition-transform duration-300 ease-brand group-hover:scale-x-100"
                  />

                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-ink transition-[transform,background-color,border-color,color] duration-300 ease-brand group-hover:scale-105 group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>

                    <div className="flex items-center gap-2">
                      <span className="font-sans text-xs font-medium text-ink-muted transition-colors duration-200 group-hover:text-terracotta">
                        {item.index}
                      </span>
                      <ArrowRightIcon className="h-3.5 w-3.5 -translate-x-1 text-terracotta opacity-0 transition-[opacity,transform] duration-300 ease-brand group-hover:translate-x-0 group-hover:opacity-100" />
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.02em] text-ink transition-colors duration-200 group-hover:text-navy sm:text-[1.85rem] sm:leading-[1.15]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 max-w-md text-sm leading-[1.65] text-ink-secondary sm:text-[15px]">
                    {item.description}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {item.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="rounded-[3px] border border-border bg-canvas/80 px-2.5 py-1 font-sans text-[11px] leading-[1.4] tracking-[0.01em] text-ink-muted transition-colors duration-300 group-hover:border-terracotta/30 group-hover:bg-ivory group-hover:text-ink"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
