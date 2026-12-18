import { Container } from "@/components/ui/Container";
import { ProcessInteractive } from "@/components/sections/ProcessInteractive";

export function ProcessSection() {
  return (
    <section id="process" className="border-b border-border bg-subtle/40 py-20 lg:py-28">
      <Container>
        <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
              Development Process
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium leading-[1.1] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.75rem]">
              Six disciplined stages from discovery to long-term stewardship.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-[1.7] text-ink-secondary sm:text-base">
              Every project follows a transparent sequence so scope, interface
              decisions, and deployment risks are clear before launch.
            </p>
          </div>
        </div>

        <ProcessInteractive />
      </Container>
    </section>
  );
}
