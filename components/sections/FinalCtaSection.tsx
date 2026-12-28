import Link from "next/link";
import { SITE_CONFIG } from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/Icons";

export function FinalCtaSection() {
  return (
    <section className="theme-dark relative overflow-hidden border-b border-navy-line bg-gradient-to-b from-[#0f2030] to-[#14283b] py-16 lg:py-24">
      {/* Subtle architectural bookend matching the hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -bottom-24 right-[10%] h-[380px] w-[540px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(214,134,102,0.16),transparent_68%)] blur-2xl" />
        <div className="absolute -top-24 left-[12%] h-[360px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(72,130,184,0.18),transparent_68%)] blur-2xl" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(246,244,239,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(246,244,239,0.055) 1px, transparent 1px)",
            backgroundSize: "96px 96px",
            maskImage:
              "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)",
          }}
        />
      </div>

      <Container className="relative">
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

            <div className="flex w-full flex-col items-start gap-4 lg:col-span-5 lg:items-end">
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center lg:justify-end">
                <ButtonLink
                  href="/contact"
                  variant="primary"
                  size="lg"
                  className="group w-full justify-center sm:w-auto"
                >
                  Start a Project
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-brand group-hover:translate-x-0.5" />
                </ButtonLink>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/wa inline-flex h-12 w-full items-center justify-center gap-2 rounded-md border border-navy-stroke bg-navy-raised/60 px-5 text-sm font-medium text-ink transition-colors duration-150 hover:border-[#d68666]/70 hover:bg-navy-raised sm:w-auto"
                >
                  <WhatsAppIcon className="h-4 w-4 text-ivory-muted transition-colors duration-150 group-hover/wa:text-[#d68666]" />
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
