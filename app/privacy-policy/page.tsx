import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/agency";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy-policy" },
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name} regarding project inquiries and website visitors.`,
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-canvas py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="max-w-3xl">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Legal
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-[-0.025em] text-ink">
            Privacy Policy
          </h1>
          <p className="mt-3 font-sans text-xs text-ink-muted">
            Effective Date: December 2026 · {SITE_CONFIG.legalName}
          </p>

          <div className="mt-10 space-y-8 border-t border-border pt-8 text-sm leading-[1.75] text-ink-secondary sm:text-[15px]">
            <div>
              <h2 className="font-display text-2xl text-ink">
                1. Information We Collect
              </h2>
              <p className="mt-2.5">
                When you submit a project inquiry through our contact form, we
                collect the details you explicitly provide: your full name,
                business email address, company name, project category,
                estimated budget range, expected timeline, and project
                description.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">
                2. How We Use Your Information
              </h2>
              <p className="mt-2.5">
                Inquiry details are used solely to review your project scope,
                prepare technical recommendations, and communicate with you
                regarding a potential engagement. We do not sell, rent, or trade
                your contact details with third parties.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">
                3. Data Retention &amp; Confidentiality
              </h2>
              <p className="mt-2.5">
                Project descriptions and business context shared during
                discovery are treated as confidential. You may request deletion
                of your inquiry correspondence at any time by contacting{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-accent underline underline-offset-4"
                >
                  {SITE_CONFIG.email}
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">
                4. Third-Party Services &amp; Logs
              </h2>
              <p className="mt-2.5">
                Standard server hosting logs (such as IP address and request
                timestamps) may be processed by our hosting infrastructure for
                security and operational reliability. If an email delivery
                provider is configured for contact submissions, your inquiry
                payload is transmitted securely to our studio inbox.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">5. Contact</h2>
              <p className="mt-2.5">
                Questions about this policy can be directed to{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-accent underline underline-offset-4"
                >
                  {SITE_CONFIG.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
