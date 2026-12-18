import { WHY_CHOOSE_US } from "@/data/agency";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function WhyChooseUsSection() {
  return (
    <section className="bg-charcoal py-20 text-canvas lg:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#97A8FF]">
                Why DevCraft Studio
              </p>
              <h2 className="mt-4 font-serif text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.75rem]">
                Software built to outlast trends and agency handoffs.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-[1.7] text-white/70 sm:text-base">
                We skip account-manager layers and superficial polish. Every
                engagement is judged by how cleanly the product serves your
                users and your engineering roadmap.
              </p>
            </div>
          </div>

          <div className="divide-y divide-white/12 border-y border-white/12 lg:col-span-7">
            {WHY_CHOOSE_US.map((strength, idx) => (
              <Reveal key={strength.title} delayMs={idx * 35}>
                <div className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6">
                  <span className="font-mono text-xs text-white/45 sm:col-span-1">
                    0{idx + 1}
                  </span>
                  <div className="sm:col-span-11">
                    <h3 className="font-serif text-2xl font-normal tracking-[-0.015em] text-white">
                      {strength.title}
                    </h3>
                    <p className="mt-2 text-sm leading-[1.7] text-white/72">
                      {strength.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
