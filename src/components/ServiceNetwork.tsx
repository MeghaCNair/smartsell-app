const services = [
  {
    title: "Maintenance & repair crews",
    description: "Dispatch vetted pros for tune-ups, punch lists, and emergency fixes,syncing schedules with sellers and your ops team.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M6 18v-6l6-3 6 3v6" />
        <path d="M6 14h12" />
        <path d="M9 21v-3M15 21v-3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Make-ready concierge",
    description: "Bundle cleaning, staging, landscaping, and photography into one service order with milestone tracking.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4.5 9h15l-1 10h-13z" />
        <path d="M8 9V5h8v4M6 9l2-4m8 0 2 4" strokeLinecap="round" />
        <path d="m10 13 2 2 2-2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Post-close loyalty offers",
    description: "Keep the relationship alive with ongoing maintenance plans, warranty upsells, and seasonal check-ins.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 21c-4.4-3.4-7-6.2-7-9.4a4.1 4.1 0 0 1 7-2.8 4.1 4.1 0 0 1 7 2.8c0 3.2-2.6 6-7 9.4Z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m10.4 12.6 1.6 1.6 3-3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function ServiceNetwork() {
  return (
    <section
      id="services"
      className="scroll-mt-28 bg-[var(--color-surface)] py-20"
    >
      <div className="mx-auto max-w-[90rem] px-6 lg:px-10 xl:px-16">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#556b2f]">
            Service marketplace
          </span>
          <h2 className="mt-3 text-3xl font-bold text-[var(--color-text)] md:text-4xl">
            A trusted network that keeps every property transaction-ready
          </h2>
          <p className="mt-4 text-base text-[var(--color-text)] md:text-lg">
            Book from a curated roster of contractors, concierge teams, and post-close specialists,negotiated using
            SmartSell volume, managed through your portal.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="flex h-full flex-col rounded-2xl border border-[var(--color-sage)] bg-[var(--color-bg)] p-6 text-left shadow-sm"
            >
              <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-[#556b2f]/10 p-3">
                {service.icon}
              </div>
              <h3 className="text-lg font-semibold text-[var(--color-text)]">
                {service.title}
              </h3>
              <p className="mt-3 text-sm text-[var(--color-text)]">
                {service.description}
              </p>
              <div className="mt-5 h-px w-full bg-gradient-to-r from-transparent via-[#556b2f]/40 to-transparent" />
              <p className="mt-5 text-xs uppercase tracking-widest text-[#556b2f]">
                Managed end-to-end by SmartSell Ops
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

