import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/contact/ContactForm";
import { MailIcon, WhatsAppIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Start a Project — Contact",
  description:
    "Share your software project requirements with DevCraft Studio. We review every inquiry directly and respond within one business day.",
};

export default function ContactPage() {
  return (
    <section className="bg-canvas py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-accent">
              Start a Project
            </p>
            <h1 className="mt-4 font-display text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-ink sm:text-5xl">
              Tell us what you&apos;re planning to build.
            </h1>
            <p className="mt-5 text-base leading-[1.7] text-ink-secondary">
              Share your business context, goals, and rough timeline. We will
              review your requirements and follow up with practical technical
              questions or suggest a discovery call.
            </p>

            <div className="mt-10 space-y-5 border-t border-border pt-8">
              <div>
                <div className="font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  Direct Email
                </div>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  <MailIcon className="h-4 w-4 text-accent" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </div>

              <div>
                <div className="font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  WhatsApp
                </div>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  <WhatsAppIcon className="h-4 w-4 text-accent" />
                  <span>{SITE_CONFIG.whatsappNumber}</span>
                </a>
              </div>

              <div className="rounded-[5px] border border-border bg-surface p-5">
                <div className="font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  What Happens Next
                </div>
                <ol className="mt-3 space-y-2 text-xs leading-[1.6] text-ink-secondary">
                  <li>1. A senior engineer reviews your brief directly.</li>
                  <li>
                    2. We respond within {SITE_CONFIG.responseSla.toLowerCase()} to schedule a 30-minute scoping call.
                  </li>
                  <li>
                    3. You receive a clear milestone plan, architecture recommendation, and estimate.
                  </li>
                </ol>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[6px] border border-border-strong bg-surface p-6 sm:p-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
