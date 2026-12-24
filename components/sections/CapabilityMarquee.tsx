const MARQUEE_ITEMS = [
  "Custom Web Applications",
  "Operational Dashboards",
  "SaaS Platforms",
  "Core Banking & FinTech",
  "Compliance & Workflow Portals",
  "Full Code Ownership",
  "Weekly Working Demos",
] as const;

export function CapabilityMarquee() {
  return (
    <div
      aria-label="Core engineering capabilities"
      className="marquee-wrapper relative overflow-hidden border-y border-border bg-ivory py-3.5"
    >
      <div className="marquee-track">
        {[0, 1].map((copyIdx) => (
          <div
            key={copyIdx}
            aria-hidden={copyIdx === 1}
            className="flex shrink-0 items-center"
          >
            {MARQUEE_ITEMS.map((item) => (
              <div key={`${copyIdx}-${item}`} className="flex items-center">
                <span className="whitespace-nowrap px-5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-ink-secondary">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full bg-terracotta/70"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
