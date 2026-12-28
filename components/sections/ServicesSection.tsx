import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ServicesAccordion } from "@/components/sections/ServicesAccordion";

export function ServicesSection() {
  const intro = (
    <div>
      <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
        What We Do
      </p>
      <h2 className="section-title mt-4">
        Everything we can build for your business.
      </h2>
      <p className="mt-4 text-sm leading-[1.7] text-ink-secondary sm:text-base">
        Click any service below to see what you get, what everyday problem it
        solves, and when it makes sense for your business.
      </p>
      <div className="mt-8">
        <Link
          href="/services"
          className="group/link inline-flex items-center gap-2 border-b border-border-strong pb-1 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <span>Explore All Services</span>
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover/link:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );

  return (
    <section className="border-b border-border bg-canvas">
      <ServicesAccordion intro={intro} />
    </section>
  );
}
