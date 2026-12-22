import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/contact/ContactForm";
import { ArrowRightIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Start a Project — Contact",
  description:
    "Share your software project requirements with DevCraft Studio. We review every inquiry directly and respond within one business day.",
};

export default function ContactPage() {
  return (
    <section className="bg-canvas pb-20 pt-12 sm:pt-14 lg:pb-28 lg:pt-16">
      <Container>
        <div className="max-w-3xl">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
            Start a Project
          </p>
          <h1 className="mt-4 font-display text-4xl font-medium leading-[1.04] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem]">
            Tell us what you&apos;re planning to build.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg">
            Share your business context, goals, and rough timeline. We will
            review your requirements and follow up with practical technical
            questions or suggest a discovery call.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 border-t border-ink/15 pt-10 lg:grid-cols-12 lg:gap-16 lg:pt-14">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="lg:col-span-5 lg:border-l lg:border-border lg:pl-12 xl:pl-16">
            <div className="space-y-9 lg:sticky lg:top-28">
              <div>
                <h2 className="font-display text-xl font-medium tracking-[-0.015em] text-ink">
                  Prefer to reach out directly?
                </h2>
                <p className="mt-2.5 text-sm leading-[1.7] text-ink-secondary">
                  Skip the form and send us a message by email or WhatsApp.
                  Every inquiry is reviewed directly by a senior engineer.
                </p>
                <div className="mt-5 border-t border-border">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="group flex items-center justify-between gap-4 border-b border-border py-3.5"
                  >
                    <span className="min-w-0">
                      <span className="block font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                        Email
                      </span>
                      <span className="mt-0.5 block break-all text-sm font-medium text-ink transition-colors group-hover:text-accent">
                        {SITE_CONFIG.email}
                      </span>
                    </span>
                    <ArrowRightIcon className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ease-brand group-hover:translate-x-0.5 group-hover:text-accent" />
                  </a>
                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 border-b border-border py-3.5"
                  >
                    <span className="min-w-0">
                      <span className="block font-sans text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                        WhatsApp
                      </span>
                      <span className="mt-0.5 block text-sm font-medium text-ink transition-colors group-hover:text-accent">
                        {SITE_CONFIG.whatsappNumber}
                      </span>
                    </span>
                    <ArrowRightIcon className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ease-brand group-hover:translate-x-0.5 group-hover:text-accent" />
                  </a>
                </div>
              </div>

              <div>
                <h2 className="font-display text-xl font-medium tracking-[-0.015em] text-ink">
                  What happens next
                </h2>
                <p className="mt-2.5 text-sm leading-[1.75] text-ink-secondary">
                  A senior engineer reviews your brief directly. We respond{" "}
                  {SITE_CONFIG.responseSla.toLowerCase()} to schedule a
                  30-minute scoping call, then follow up with a clear milestone
                  plan, architecture recommendation, and estimate.
                </p>
              </div>

              <div className="border-t border-border pt-6">
                <p className="text-xs leading-[1.7] text-ink-muted">
                  {SITE_CONFIG.location}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
