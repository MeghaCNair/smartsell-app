const buyerHighlights = [
  {
    heading: "Curated, move-in-ready inventory",
    copy: "Discover homes upgraded through SmartSell concierge crews, complete with transparency on every improvement and warranty coverage.",
    badge: "Verified quality",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M5 11.5 12 6l7 5.5V19a1 1 0 0 1-1 1h-4.5v-4h-3v4H6a1 1 0 0 1-1-1v-7.5Z" />
        <path d="m9 13.5 3 3 3-3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    heading: "Financing guidance that keeps you competitive",
    copy: "Get matched with lender partners, rate locks, and buying power calculators so your offers win without guesswork.",
    badge: "Buyer boost",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M5 6h6l2 3h6v9H5z" />
        <path d="M9 15h6M9 11.5h3" strokeLinecap="round" />
        <path d="M7 6V3h4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    heading: "Data-rich tours & instant disclosures",
    copy: "Walk through interactive listings with 3D scans, inspection summaries, and renovation ROI notes before you ever schedule a visit.",
    badge: "See before you step in",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 7h16v10H4z" />
        <path d="M12 9.5 15 12l-3 2.5V9.5Z" fill="currentColor" stroke="none" />
        <path d="M6 17v2h12v-2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function BuyerExperience() {
  return (
    <section
      id="buyers"
      className="scroll-mt-28 bg-gradient-to-br from-white via-[var(--color-bg)] to-white py-20"
    >
      <div className="mx-auto max-w-[90rem] px-6 lg:px-10 xl:px-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-10">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-[#556b2f]">
              For marketplace buyers
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[var(--color-text)] md:text-4xl">
              Buyers get transparency, speed, and confidence too
            </h2>
            <p className="mt-4 text-lg text-[var(--color-text)]">
              SmartSell isn’t just for homeowners. Our buyer experience surfaces curated homes, proactive financing support,
              and a concierge follow-through so shoppers can move quickly with complete context.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--color-sage)] bg-white p-4 text-sm text-[var(--color-text)]">
                • Favorite listings sync with maintenance schedules and status updates in real time.
              </div>
              <div className="rounded-2xl border border-[var(--color-sage)] bg-white p-4 text-sm text-[var(--color-text)]">
                • Co-buying toolkits make it easy to invite partners, agents, or family into the decision.
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {buyerHighlights.map((highlight) => (
              <div
                key={highlight.heading}
                className="flex h-full flex-col rounded-2xl border border-[var(--color-sage)] bg-[var(--color-surface)] p-6 shadow-sm backdrop-blur"
              >
                <span className="inline-flex rounded-full bg-[#556b2f]/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#556b2f]">
                  {highlight.badge}
                </span>
                <div className="mt-4 inline-flex items-center justify-center rounded-xl bg-[#556b2f]/10 p-3">
                  {highlight.icon}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-[var(--color-text)]">
                  {highlight.heading}
                </h3>
                <p className="mt-2 flex-1 text-sm text-[var(--color-text)]">
                  {highlight.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

