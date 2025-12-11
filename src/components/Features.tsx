const features = [
  {
    title: "Instant cash offers",
    text: "Underwrite properties in minutes with AI-assisted comps, risk flags, and configurable profit guardrails.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-10 w-10 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
        <path d="M7 9h10M7 13h6" />
        <path d="M15.5 13.5 17 15l3-3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Marketplace syndication",
    text: "Publish to our buyer network, partner agents, and institutional investors with one click while tracking engagement.",
    comingSoon: true,
    icon: (
      <svg viewBox="0 0 24 24" className="h-10 w-10 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="3.5" />
        <path d="M12 3v5M12 16v5M3 12h5M16 12h5" strokeLinecap="round" />
        <path d="M6.3 6.3 9.7 9.7M14.3 14.3 17.7 17.7M6.3 17.7l3.4-3.4M14.3 9.7l3.4-3.4" />
      </svg>
    ),
  },
  {
    title: "Education studio",
    text: "Point sellers to bingeable, branded video explainers covering escrow, renovations, financing, and more.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-10 w-10 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3.5" y="5" width="17" height="12" rx="1.5" />
        <path d="M10 9.5 14 12l-4 2.5V9.5Z" fill="currentColor" stroke="none" />
        <path d="M6 19h12" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Service marketplace",
    text: "Book vetted maintenance crews, stagers, and inspectors that keep the property transaction-ready.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-10 w-10 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M5 17v-6a1 1 0 0 1 .7-.95l6.3-2a1 1 0 0 1 1.3.95V17" />
        <path d="M5 14h8M9 11v6" />
        <path d="M15 8.5 19.5 7l1 5.5-4.5 1.5z" />
        <path d="m16.8 9.1 2.4 2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Escrow forecasting",
    text: "Model taxes, insurance, and HOA changes so you can surface accurate net proceeds and holding costs.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-10 w-10 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 18c1.5-2 3.5-3 6-3 2.2 0 3.4.7 5 1.6a6.7 6.7 0 0 0 5 1.4" strokeLinecap="round" />
        <path d="M6 10a2 2 0 1 1 0-4 2 2 0 0 1 0 4Zm6.5-1.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0Z" />
      </svg>
    ),
  },
  {
    title: "Scenario simulators",
    text: "Compare hold vs. sell vs. refinance paths with live rates, incentives, and renovation ROI assumptions.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-10 w-10 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M5 17h3.5V7H5zM10.5 17h3.5V4h-3.5zM16 17h3.5v-9H16z" />
        <path d="M4 21h16" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="bg-[var(--color-bg)] py-20 scroll-mt-28"
    >
      <div className="mx-auto max-w-[90rem] px-6 lg:px-10 xl:px-16">
        <div className="mb-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#556b2f]">
            SmartSell Platform Stack
          </span>
          <h2 className="mt-3 text-3xl font-bold text-[var(--color-text)] md:text-4xl">
            More than an offer engine,it's a full growth ecosystem
          </h2>
          <p className="mt-4 text-base text-[var(--color-text)] md:text-lg">
            Each pillar works together so your team can convert, educate, and service homeowners without stitching together
            disconnected point solutions.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex h-full flex-col rounded-2xl border border-[var(--color-sage)] bg-[var(--color-surface)]/90 p-6 shadow-sm backdrop-blur"
            >
              <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-[#556b2f]/10 p-3">
                {feature.icon}
              </div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold text-[var(--color-text)]">
                  {feature.title}
                </h3>
                {feature.comingSoon && (
                  <span className="rounded-full bg-[#556b2f]/10 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-[#556b2f]">
                    Coming soon
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-[var(--color-text)]">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
