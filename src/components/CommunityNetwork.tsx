const communityPillars = [
  {
    title: "Peer circles",
    description: "Join moderated groups of recent buyers, move-up sellers, and long-term investors to share playbooks and referrals.",
  },
  {
    title: "Expert office hours",
    description: "Drop into weekly Q&A sessions with SmartSell analysts, lenders, inspectors, and attorneys.",
  },
  {
    title: "Signal boosts",
    description: "Broadcast needs,bridge financing, contractor recs, off-market deals,and get introductions sourced by SmartSell concierges.",
  },
];

const spotlightMembers = [
  { name: "Alex & Priya M.", note: "Closed with SmartSell Direct · Hosting \"First Home Wins\" circle" },
  { name: "Jamie L.", note: "Investor turned mentor · Sharing BRRRR renovation checklists" },
  { name: "Omari & Jess R.", note: "Recent buyers · Offering co-buying agreement templates" },
];

export default function CommunityNetwork() {
  return (
    <section
      id="community"
      className="scroll-mt-28 bg-[var(--color-surface)] py-20"
    >
      <div className="mx-auto max-w-[90rem] px-6 lg:px-10 xl:px-16">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#556b2f]">
            SmartSell network
          </span>
          <h2 className="mt-3 text-3xl font-bold text-[var(--color-text)] md:text-4xl">
            A trusted community for every milestone
          </h2>
          <p className="mt-4 text-base text-[var(--color-text)] md:text-lg">
            Buying or selling is a big decision. SmartSell connects subscribers with a curated network of peers,
            alumni, and experts so they’re never navigating alone.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.05fr,0.95fr]">
          <div className="grid gap-5">
            {communityPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-3xl border border-[var(--color-sage)] bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-[var(--color-text)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-text)]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-[var(--color-sage)] bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#556b2f]">
              Member spotlight
            </p>
            <ul className="mt-4 space-y-4 text-sm text-[var(--color-text)]">
              {spotlightMembers.map((member) => (
                <li
                  key={member.name}
                  className="rounded-2xl border border-[var(--color-sage)]/60 bg-[var(--color-bg)] p-4"
                >
                  <p className="font-semibold">{member.name}</p>
                  <p className="text-xs text-[var(--color-text)]/80">{member.note}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl border border-dashed border-[#556b2f]/40 bg-[#556b2f]/10 p-4 text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#556b2f]">
                Coming soon: ask-to-match
              </p>
              <p className="mt-2 text-sm text-[var(--color-text)]">
                Sellers and buyers can request intros to mentors, co-buy partners, or service pros directly from the network directory.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

