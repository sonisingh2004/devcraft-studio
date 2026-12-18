import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ServicesAccordion } from "@/components/sections/ServicesAccordion";

export function ServicesSection() {
  return (
    <section className="border-b border-border bg-canvas py-20 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                Services
              </p>
              <h2 className="section-title mt-4">
                Engineering scoped around outcomes, not bloated retainers.
              </h2>
              <p className="mt-4 text-sm leading-[1.7] text-ink-secondary sm:text-base">
                Inspect each discipline to see what we deliver, the bottlenecks
                it removes, and when it makes sense for your stage.
              </p>
              <div className="mt-8">
                <Link
                  href="/services"
                  className="group/link inline-flex items-center gap-2 border-b border-border-strong pb-1 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <span>Full Services &amp; Automation Scope</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover/link:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ServicesAccordion />
          </div>
        </div>
      </Container>
    </section>
  );
}
