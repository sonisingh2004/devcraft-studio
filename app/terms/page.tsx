import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/agency";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms & Conditions",
  description: `Terms and Conditions governing use of the ${SITE_CONFIG.name} website.`,
};

export default function TermsPage() {
  return (
    <section className="bg-canvas py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="max-w-3xl">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-accent">
            Legal
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-[-0.025em] text-ink">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 font-sans text-xs text-ink-muted">
            Effective Date: December 2026 · {SITE_CONFIG.legalName}
          </p>

          <div className="mt-10 space-y-8 border-t border-border pt-8 text-sm leading-[1.75] text-ink-secondary sm:text-[15px]">
            <div>
              <h2 className="font-display text-2xl text-ink">
                1. Website Purpose
              </h2>
              <p className="mt-2.5">
                This website provides general information about{" "}
                {SITE_CONFIG.name}&apos;s software engineering services,
                development process, and internal reference architectures.
                Submitting an inquiry does not create a binding client-agency
                contract until a written Statement of Work (SOW) or Master
                Services Agreement is executed by both parties.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">
                2. Portfolio &amp; Concept Showcase
              </h2>
              <p className="mt-2.5">
                Unless explicitly noted otherwise, project previews and case
                studies presented on this site represent internal platform
                concepts and reference architectures developed to illustrate
                technical capability and interface design.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">
                3. Intellectual Property
              </h2>
              <p className="mt-2.5">
                All original copy, interface designs, architectural diagrams,
                and brand materials on this website remain the intellectual
                property of {SITE_CONFIG.legalName}. Ownership of custom client
                deliverables is governed by the executed project agreement.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">
                4. Limitation of Liability
              </h2>
              <p className="mt-2.5">
                Information on this website is provided on an &ldquo;as is&rdquo;
                basis for informational purposes. {SITE_CONFIG.legalName} is not
                liable for indirect or consequential damages arising from use of
                this website or reliance on general informational content.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-ink">5. Contact</h2>
              <p className="mt-2.5">
                For questions regarding these terms or project contracts, email{" "}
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
