import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/contact/ContactForm";
import {
  ArrowRightIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Start a Project — Contact",
  description:
    "Tell us what website or business software you need. We review every inquiry directly and respond within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <section className="theme-dark relative -mt-[var(--header-height)] overflow-hidden border-b border-navy-line bg-gradient-to-b from-[#14283b] to-[#0f2030] pb-10 pt-[calc(var(--header-height)+2rem)] lg:pb-12 lg:pt-[calc(var(--header-height)+2.5rem)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 left-1/4 h-[360px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(72,130,184,0.22),transparent_68%)] blur-2xl" />
          <div className="absolute right-[8%] top-0 h-[320px] w-[460px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(214,134,102,0.14),transparent_68%)] blur-2xl" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(220,232,245,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(220,232,245,0.06) 1px, transparent 1px)",
              backgroundSize: "96px 96px",
              maskImage:
                "radial-gradient(ellipse 85% 80% at 50% 45%, black 20%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 85% 80% at 50% 45%, black 20%, transparent 100%)",
            }}
          />
        </div>

        <Container className="relative">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <p className="flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-gold-light">
              <span aria-hidden="true" className="h-px w-8 bg-gold/80" />
              Start a Project
            </p>
            <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-slate-muted">
              Reply within 1 business day
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="font-display text-3xl font-medium leading-[1.04] tracking-[-0.035em] text-ivory sm:text-4xl lg:text-[3.25rem]">
                Tell us what you&apos;re{" "}
                <span className="serif-accent text-[1.12em] leading-[0.9] text-[#d68666]">
                  planning to build.
                </span>
              </h1>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-white/12 lg:pl-8">
              <p className="text-sm leading-[1.68] text-ivory-muted sm:text-[15px]">
                Share what your business needs, your timeline, and rough budget.
                We&apos;ll reply with a clear plan and next steps.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-canvas pb-20 pt-10 lg:pb-28 lg:pt-12">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="rounded-[12px] border border-border bg-surface p-6 shadow-[0_14px_40px_-18px_rgba(20,40,59,0.14)] sm:p-8">
                <div className="mb-6 border-b border-border pb-5">
                  <h2 className="font-display text-xl font-medium tracking-[-0.015em] text-ink">
                    Project Details
                  </h2>
                  <p className="mt-1 text-sm text-ink-secondary">
                    Fill in a few quick details below and we&apos;ll get back
                    to you.
                  </p>
                </div>
                <ContactForm />
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-[12px] border border-border bg-surface p-6 shadow-[0_14px_40px_-18px_rgba(20,40,59,0.14)] sm:p-7">
                <h2 className="font-display text-xl font-medium tracking-[-0.015em] text-ink">
                  Prefer to reach out directly?
                </h2>
                <p className="mt-2 text-sm leading-[1.65] text-ink-secondary">
                  Skip the form and message us directly on WhatsApp or email.
                </p>

                <div className="mt-5 divide-y divide-border border-t border-border">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${SITE_CONFIG.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-3.5"
                  >
                    <span className="flex min-w-0 items-center gap-3.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-border bg-canvas/70 text-ink-secondary transition-colors group-hover:border-terracotta/40 group-hover:text-accent">
                        <MailIcon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                          Email
                        </span>
                        <span className="mt-0.5 block break-all text-sm font-medium text-ink transition-colors group-hover:text-accent">
                          {SITE_CONFIG.email}
                        </span>
                      </span>
                    </span>
                    <ArrowRightIcon className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ease-brand group-hover:translate-x-0.5 group-hover:text-accent" />
                  </a>

                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-3.5"
                  >
                    <span className="flex min-w-0 items-center gap-3.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-border bg-canvas/70 text-ink-secondary transition-colors group-hover:border-terracotta/40 group-hover:text-accent">
                        <WhatsAppIcon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                          WhatsApp
                        </span>
                        <span className="mt-0.5 block text-sm font-medium text-ink transition-colors group-hover:text-accent">
                          {SITE_CONFIG.whatsappNumber}
                        </span>
                      </span>
                    </span>
                    <ArrowRightIcon className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ease-brand group-hover:translate-x-0.5 group-hover:text-accent" />
                  </a>

                  <a
                    href={SITE_CONFIG.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-3.5"
                  >
                    <span className="flex min-w-0 items-center gap-3.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-border bg-canvas/70 text-ink-secondary transition-colors group-hover:border-terracotta/40 group-hover:text-accent">
                        <InstagramIcon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                          Instagram
                        </span>
                        <span className="mt-0.5 block text-sm font-medium text-ink transition-colors group-hover:text-accent">
                          @devcraftstudio.official
                        </span>
                      </span>
                    </span>
                    <ArrowRightIcon className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ease-brand group-hover:translate-x-0.5 group-hover:text-accent" />
                  </a>

                  <a
                    href={SITE_CONFIG.facebookHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-3.5"
                  >
                    <span className="flex min-w-0 items-center gap-3.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-border bg-canvas/70 text-ink-secondary transition-colors group-hover:border-terracotta/40 group-hover:text-accent">
                        <FacebookIcon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                          Facebook
                        </span>
                        <span className="mt-0.5 block text-sm font-medium text-ink transition-colors group-hover:text-accent">
                          DevCraft Studio
                        </span>
                      </span>
                    </span>
                    <ArrowRightIcon className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ease-brand group-hover:translate-x-0.5 group-hover:text-accent" />
                  </a>
                </div>
              </div>

              <div className="rounded-[12px] border border-border bg-surface p-6 shadow-[0_14px_40px_-18px_rgba(20,40,59,0.14)] sm:p-7">
                <h2 className="font-display text-xl font-medium tracking-[-0.015em] text-ink">
                  What happens next
                </h2>
                <ol className="mt-4 space-y-3 text-sm leading-[1.65] text-ink-secondary">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 font-sans text-xs font-medium text-accent">
                      01
                    </span>
                    <span>
                      We review your requirements and reply within 1 business
                      day.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 font-sans text-xs font-medium text-accent">
                      02
                    </span>
                    <span>
                      You get a clear timeline, feature list, and fixed quote.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 font-sans text-xs font-medium text-accent">
                      03
                    </span>
                    <span>
                      We start building with weekly progress demos until launch.
                    </span>
                  </li>
                </ol>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
