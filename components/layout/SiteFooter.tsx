import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS, SITE_CONFIG } from "@/data/agency";
import { SERVICES } from "@/data/services";
import { Container } from "@/components/ui/Container";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";

export function SiteFooter() {
  return (
    <footer className="theme-dark border-t border-navy-line bg-canvas text-ink">
      <Container className="py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label={`${SITE_CONFIG.name}, home`} className="inline-flex">
              <Image
                src="/brand/devcraft-logo.png"
                alt=""
                width={1000}
                height={191}
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-[1.65] text-ink-secondary">
              {SITE_CONFIG.description}
            </p>
            <div className="mt-6 flex flex-col gap-2.5 text-sm">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 text-ink-secondary transition-colors hover:text-accent"
              >
                <MailIcon className="h-4 w-4 text-ink-muted" />
                <span>{SITE_CONFIG.email}</span>
              </a>
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ink-secondary transition-colors hover:text-accent"
              >
                <WhatsAppIcon className="h-4 w-4 text-ink-muted" />
                <span>WhatsApp: {SITE_CONFIG.whatsappNumber}</span>
              </a>
              <div className="mt-1 flex flex-wrap items-center gap-4">
                <a
                  href={SITE_CONFIG.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-accent"
                >
                  <LinkedInIcon className="h-3.5 w-3.5 text-ink-muted" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={SITE_CONFIG.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-accent"
                >
                  <InstagramIcon className="h-3.5 w-3.5 text-ink-muted" />
                  <span>Instagram</span>
                </a>
                <a
                  href={SITE_CONFIG.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-accent"
                >
                  <FacebookIcon className="h-3.5 w-3.5 text-ink-muted" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-ink-secondary transition-colors hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/services#${service.id}`}
                      className="text-ink-secondary transition-colors hover:text-ink"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-ink-muted">
                Legal & Direct
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/contact"
                    className="font-medium text-accent transition-colors hover:text-accent-hover"
                  >
                    Start a Project
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="text-ink-secondary transition-colors hover:text-ink"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="text-ink-secondary transition-colors hover:text-ink"
                  >
                    Terms &amp; Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <p>{SITE_CONFIG.location}</p>
        </div>
      </Container>
    </footer>
  );
}
