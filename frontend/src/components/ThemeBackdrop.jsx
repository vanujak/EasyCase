export default function ThemeBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-slate-950">
      {/* Deep navy-slate layered gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 15% 15%, rgba(30, 64, 175, 0.32), transparent 60%), radial-gradient(ellipse 65% 55% at 88% 85%, rgba(217, 119, 6, 0.14), transparent 55%), linear-gradient(135deg, #020617 0%, #0f172a 50%, #091326 100%)",
        }}
      />

      {/* Subtle architectural grid with edge fade */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse 85% 75% at 50% 45%, black 35%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 85% 75% at 50% 45%, black 35%, transparent 100%)",
        }}
      />

      {/* Soft ambient light accents */}
      <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl" />
      <div className="absolute -bottom-32 right-1/5 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />
    </div>
  );
}
