const modules = [
  {
    title: "Escrow decoded",
    description: "Animated explainers and checklists help clients understand fees, reserves, and timelines in plain language.",
    duration: "6 micro-courses",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M6 5h12v14H6z" />
        <path d="M9 5V3h6v2M9 9h6M9 13h6M9 17h4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Renovation ROI studio",
    description: "Before-and-after case studies and calculators prove why the recommended upgrades matter.",
    duration: "5 guided simulations",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 17h16M6 17V9l6-5 6 5v8" />
        <path d="M10 17v-4h4v4" />
        <path d="M8 17v3M16 17v3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Financing pathways",
    description: "Teach homeowners when to refinance, secure bridge loans, or explore HELOC options with lender-ready outputs.",
    duration: "8 decision trees",
    icon: (
      <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#556b2f]" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 4v16" strokeLinecap="round" />
        <path d="M6 9h12l-3 3 3 3H6l3-3-3-3Z" />
        <path d="M8 20h8" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-28 bg-[var(--color-bg)] py-20"
    >
      <div className="mx-auto max-w-[90rem] px-6 lg:px-10 xl:px-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-10">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-[#556b2f]">
              Education & content
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[var(--color-text)] md:text-4xl">
              Branded, bingeable guidance that keeps homeowners loyal
            </h2>
            <p className="mt-4 text-lg text-[var(--color-text)]">
              SmartSell Studio publishes bite-sized videos, interactive walkthroughs, and ready-to-share scripts
              calibrated to every milestone. Your team looks like the expert, while the platform automates delivery and
              tracking.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[var(--color-text)]">
              <li>• Personalize learning paths based on property profile and seller goals.</li>
              <li>• Track watch-through rates and trigger nurture steps automatically.</li>
              <li>• Co-brand assets with partners or sponsor services without extra production work.</li>
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((module) => (
              <div
                key={module.title}
                className="flex h-full flex-col rounded-2xl border border-[var(--color-sage)] bg-[var(--color-surface)] p-6 shadow-sm"
              >
                <div className="mb-4 inline-flex items-center justify-center rounded-xl bg-[#556b2f]/10 p-3">
                  {module.icon}
                </div>
                <h3 className="text-lg font-semibold text-[var(--color-text)]">
                  {module.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-[var(--color-text)]">
                  {module.description}
                </p>
                <span className="mt-4 inline-flex items-center rounded-full bg-[#556b2f]/10 px-3 py-1 text-xs font-semibold text-[#556b2f]">
                  {module.duration}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

