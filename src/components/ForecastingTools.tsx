const tools = [
  {
    title: "Escrow pulse",
    detail: "Live forecasts for taxes, insurance, HOA dues, and utility estimates,tied to upcoming renewal cycles.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 12h3l2-4 3 8 2-4h6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 19h16" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Equity runway",
    detail: "Track principal reduction, appreciation scenarios, and target net proceeds with sensitivity controls.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M5 17.5 10.5 11l4 3 4.5-5.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 6h16M4 20h16" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Decision simulator",
    detail: "Model hold vs. sell vs. refinance with rate scenarios, renovation inputs, rental income, and timeline sliders.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M6 6h12" strokeLinecap="round" />
        <path d="M6 10h6l-6 8h6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 10h4l-4 5h4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Portfolio command",
    detail: "Roll everything up across Geo, asset type, or investor to manage exposure and capital deployment.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="7" cy="8" r="2.5" />
        <circle cx="17" cy="8" r="2.5" />
        <circle cx="12" cy="17" r="2.5" />
        <path d="M9.2 9.4 11 15M14.8 9.4 13 15" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function ForecastingTools() {
  return (
    <section
      id="tools"
      className="scroll-mt-28 bg-[var(--color-bg)] py-20"
    >
      <div className="mx-auto max-w-[90rem] px-6 lg:px-10 xl:px-16">
        <div className="grid gap-10 md:grid-cols-[1.1fr,1fr]">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-[#556b2f]">
              Forecasts & simulations
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[var(--color-text)] md:text-4xl">
              Clarity before every decision, powered by SmartSell intelligence
            </h2>
            <p className="mt-4 text-lg text-[var(--color-text)]">
              Layer proprietary comps, tax data, renovation cost benchmarks, and rate feeds to create scenarios your team
              can trust,and your homeowners can understand.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--color-sage)] bg-[var(--color-surface)] p-4 text-sm text-[var(--color-text)]">
                • Export lender-ready packages and pull-through refinance requests directly from the experience.
              </div>
              <div className="rounded-xl border border-[var(--color-sage)] bg-[var(--color-surface)] p-4 text-sm text-[var(--color-text)]">
                • Share interactive snapshots that keep homeowners engaged between offers and closings.
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            {tools.map((tool) => (
              <div
                key={tool.title}
                className="rounded-2xl border border-[var(--color-sage)] bg-[var(--color-surface)] p-5 shadow-sm"
              >
                <div className="mb-3 inline-flex items-center justify-center rounded-xl bg-[#556b2f]/10 p-3">
                  {tool.icon}
                </div>
                <h3 className="text-lg font-semibold text-[var(--color-text)]">
                  {tool.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-text)]">
                  {tool.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

