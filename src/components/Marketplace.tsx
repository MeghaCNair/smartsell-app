const marketplaceHighlights = [
  {
    title: "SmartSell Direct",
    description:
      "Serve homeowners who want speed with data-backed cash offers, flexible closing windows, and transparent fee structures.",
    metric: "4.6★",
    metricLabel: "seller satisfaction",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1v-7.5Z" />
        <path d="M9 21h6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "SmartSell Exchange",
    description:
      "List across a curated network of powered-by-SmartSell buyers, agents, and institutions without recreating marketing assets.",
    metric: "40%",
    metricLabel: "more qualified buyers",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="6.5" cy="7" r="2.5" />
        <circle cx="17.5" cy="7" r="2.5" />
        <circle cx="12" cy="16.5" r="2.5" />
        <path d="M8.7 8.8 10.7 14M15.3 8.8 13.3 14" strokeLinecap="round" />
        <path d="M8.5 7h7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "SmartSell Exclusives",
    description:
      "Unlock premium placement for high-intent listings, pairing concierge upgrades with dynamic pricing strategies.",
    metric: "12d",
    metricLabel: "average time to offer",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 5.5 14 10h4.5l-3.6 2.6 1.3 4.4L12 14.6l-4.2 2.4 1.3-4.4L5.5 10H10l2-4.5Z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Marketplace() {
  return (
    <section
      id="marketplace"
      className="scroll-mt-28 bg-[var(--color-surface)] py-20"
    >
      <div className="mx-auto max-w-[90rem] px-6 lg:px-10 xl:px-16">
        <div className="max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#556b2f]">
            Marketplace & distribution
          </span>
          <h2 className="mt-3 text-3xl font-bold text-[var(--color-text)] md:text-4xl">
            Tap into instant offers and expansive buyer demand,without switching platforms
          </h2>
          <p className="mt-4 text-lg text-[var(--color-text)]">
            SmartSell routes every property through a single underwriting pipeline, then activates the channels that make
            sense for you and the homeowner. Cash offer? Marketplace listing? Institutional bid? It all starts here.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {marketplaceHighlights.map((item) => (
            <div
              key={item.title}
              className="flex h-full flex-col justify-between rounded-2xl border border-[var(--color-sage)] bg-[var(--color-bg)] p-6 shadow-sm"
            >
              <div>
                <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-[#556b2f]/10 p-3">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold text-[var(--color-text)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-text)]">
                  {item.description}
                </p>
              </div>
              <div className="mt-6 flex items-baseline gap-2 text-[#556b2f]">
                <span className="text-3xl font-bold">{item.metric}</span>
                <span className="text-xs font-semibold uppercase tracking-wider">
                  {item.metricLabel}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

