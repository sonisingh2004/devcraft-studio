import Link from "next/link";
import { SITE_CONFIG } from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/Icons";

export function FinalCtaSection() {
  return (
    <section className="theme-dark border-b border-navy-line bg-canvas py-16 lg:py-24">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                Start a Conversation
              </p>
              <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.75rem]">
                Have an idea? Let&apos;s build something meaningful.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg">
                Tell us what you&apos;re planning. We&apos;ll help you find the
                right technical approach to bring it to life.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
              <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                <ButtonLink
                  href="/contact"
                  variant="primary"
                  size="lg"
                  className="group"
                >
                  Start a Project
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover:translate-x-0.5" />
                </ButtonLink>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-md border border-navy-stroke bg-navy-raised/60 px-5 text-sm font-medium text-ink transition-colors duration-150 hover:border-gold hover:bg-navy-raised"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#4ADE80]" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
              <div className="flex items-center gap-4 text-xs text-ink-muted">
                <span>Response {SITE_CONFIG.responseSla.toLowerCase()}</span>
                <span>&middot;</span>
                <Link
                  href="/work"
                  className="underline underline-offset-4 transition-colors hover:text-ink"
                >
                  Browse Work
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
