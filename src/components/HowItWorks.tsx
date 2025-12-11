const steps = [
  {
    title: "Connect property & goals",
    description: "Pull property data, loan terms, and seller priorities to seed underwriting and education plans.",
  },
  {
    title: "Review offers & go-to-market plan",
    description: "Compare instant cash offers, marketplace distribution, and partner bids side-by-side.",
  },
  {
    title: "Activate services & guidance",
    description: "Book maintenance crews, deploy make-ready concierge, and assign educational playlists automatically.",
  },
  {
    title: "Monitor forecasts & close",
    description: "Track escrow, equity, and simulator metrics in real time until the homeowner chooses the best path.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-[var(--color-bg)] py-20 scroll-mt-28"
    >
      <div className="mx-auto max-w-[90rem] px-6 lg:px-10 xl:px-16">
        <h2 className="mb-12 text-center text-3xl font-bold text-[var(--color-text)] md:text-4xl">
          How SmartSell fits into your transaction workflow
        </h2>
        <div className="grid gap-6 md:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="flex h-full flex-col rounded-2xl border border-[var(--color-sage)] bg-[var(--color-surface)] p-6 text-left shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#556b2f] text-sm font-bold text-white">
                {index + 1}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[var(--color-text)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--color-text)]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
