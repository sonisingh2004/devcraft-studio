import Link from "next/link";
import { SITE_CONFIG } from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRightIcon } from "@/components/ui/Icons";

export function FinalCtaSection() {
  return (
    <section className="bg-canvas py-24 lg:py-32">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                Start a Conversation
              </p>
              <h2 className="mt-4 font-display text-4xl font-medium leading-[1.06] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.5rem]">
                Have an idea? Let&apos;s build something meaningful.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg">
                Tell us what you&apos;re planning. We&apos;ll help you find the
                right technical approach to bring it to life.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
              <ButtonLink href="/contact" variant="primary" size="lg">
                Start a Project
                <ArrowRightIcon className="h-4 w-4" />
              </ButtonLink>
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
