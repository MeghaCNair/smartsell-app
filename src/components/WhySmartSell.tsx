const highlights = [
  {
    title: "Sell instantly or list strategically",
    body: "Keep every option on the table with instant iBuyer offers, on-market syndication, and agent co-selling tools powered by the same data.",
  },
  {
    title: "Financial clarity at every decision point",
    body: "Equity, escrow, tax, and rate projections surface the true cost of holding, refinancing, or selling before you decide.",
  },
  {
    title: "Operate as a trusted guide, not just a bidder",
    body: "Deliver education, simulations, and concierge services so homeowners stay with you long after an offer is made.",
  },
];

export default function WhySmartSell() {
  return (
    <section
      id="solutions"
      className="bg-[var(--color-bg)] py-20 scroll-mt-28"
    >
      <div className="mx-auto grid max-w-[90rem] grid-cols-1 items-center gap-12 px-6 lg:px-10 xl:px-16 md:grid-cols-2">
        <div>
          <span className="text-sm font-semibold uppercase tracking-widest text-[#556b2f]">
            Comprehensive iBuyer platform
          </span>
          <h2 className="mt-3 text-3xl font-bold text-[var(--color-text)] md:text-4xl">
            Everything you need to win,and keep,today’s sellers
          </h2>
          <p className="mt-4 text-lg text-[var(--color-text)]">
            SmartSell extends the traditional iBuyer motion with a marketplace engine, education studio, and service
            network. That means you capture the transaction, delight the homeowner, and monetize the relationship long
            after closing.
          </p>
        </div>

        <div className="grid gap-5">
          {highlights.map((highlight) => (
            <div
              key={highlight.title}
              className="rounded-2xl border border-[var(--color-sage)] bg-white p-6 shadow-sm backdrop-blur"
            >
              <h3 className="text-lg font-semibold text-[var(--color-text)]">
                {highlight.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--color-text)]">
                {highlight.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
