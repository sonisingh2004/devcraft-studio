export function HeroAmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-[14%] top-0 overflow-hidden bg-gradient-to-b from-[#14283b] to-[#0f2030] sm:bottom-[19%] lg:bottom-[23%]"
    >
      {/* Dual-tone ambient glow: cool steel-blue + warm terracotta */}
      <div className="hero-glow-drift absolute -top-20 left-1/4 h-[520px] w-[740px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(72,130,184,0.34),transparent_65%)] blur-2xl will-change-transform" />
      <div className="hero-glow-drift-reverse absolute right-[6%] top-[10%] h-[460px] w-[620px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(214,134,102,0.22),transparent_65%)] blur-2xl will-change-transform" />

      {/* Subtle architectural grid: soft blurred halo layer + faint crisp lines + gentle nodes */}
      <div
        className="absolute inset-0 blur-[2px]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(124,179,232,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(124,179,232,0.06) 1px, transparent 1px)",
          backgroundSize: "96px 96px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 40%, black 25%, transparent 95%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 40%, black 25%, transparent 95%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(190,220,250,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(190,220,250,0.04) 1px, transparent 1px), radial-gradient(circle at 0 0, rgba(214,134,102,0.16) 1px, transparent 2px)",
          backgroundSize: "96px 96px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 40%, black 25%, transparent 95%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 40%, black 25%, transparent 95%)",
        }}
      />

      {/* Subtle traveling light beams aligned to the 96px grid tracks */}
      <div className="grid-beam-x absolute left-0 top-[96px] h-px w-40 bg-gradient-to-r from-transparent via-[#d68666]/40 to-transparent shadow-[0_0_8px_rgba(214,134,102,0.28)]" />
      <div className="grid-beam-x-delayed absolute left-0 top-[288px] h-px w-52 bg-gradient-to-r from-transparent via-[#7cb3e8]/35 to-transparent shadow-[0_0_8px_rgba(124,179,232,0.25)]" />
      <div className="grid-beam-y absolute left-[384px] top-0 h-36 w-px bg-gradient-to-b from-transparent via-[#d68666]/35 to-transparent shadow-[0_0_8px_rgba(214,134,102,0.25)]" />
    </div>
  );
}
