export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden scroll-mt-28 bg-gradient-to-br from-[#3a4c1a] via-[#2f3a16] to-[#1c230d] py-28 text-center text-white"
    >
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#5a7624,transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,#1f2d12,transparent_60%)]" />
      </div>
      <div className="relative mx-auto max-w-3xl px-6">
        <p className="mb-4 text-xs uppercase tracking-widest text-white/90">
          Instant offers · Marketplace reach · Lifetime guidance
        </p>
        <h1 className="mb-6 text-4xl font-bold text-white md:text-5xl">
        Smarter buying and selling starts with clarity, not guesswork.
        </h1>
        <p className="mb-8 text-lg text-white/95">
          SmartSell delivers competitive cash offers, syndicates your listing across
          our marketplace, and guides every decision,from maintenance to refinance,
          using live equity, escrow, and market intelligence.
        </p>
        <div className="mb-6 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            href="#marketplace"
            className="inline-flex items-center justify-center rounded-lg bg-white px-7 py-3 font-semibold text-[#2f3a16] shadow transition hover:bg-[#f3f7ea]"
          >
            Explore instant offers
          </a>
          <a
            href="#education"
            className="inline-flex items-center justify-center rounded-lg border border-white/60 bg-white/10 px-7 py-3 font-semibold text-white transition hover:border-white hover:bg-white/20"
          >
            Watch the guidance library
          </a>
        </div>
        <p className="text-sm text-white/90">
          No automatic account access. You choose what to share.
        </p>
      </div>
    </section>
  );
}
