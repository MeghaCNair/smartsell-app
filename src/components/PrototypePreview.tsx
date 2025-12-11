"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { homeownerSimulators, buyerSimulators } from "./ScenarioSimulators";

type PersonaKey = "seller" | "buyer";

const personas: Record<
  PersonaKey,
  {
    label: string;
    badge: string;
    description: string;
    checklist: string[];
    metrics: { value: string; label: string }[];
    timeline: { title: string; detail: string }[];
  }
> = {
  seller: {
    label: "Seller workspace",
    badge: "Homeowner view",
    description:
      "See instant offers, net proceeds forecasts, and concierge tasks in one command center designed for subscribers who are exploring a sale.",
    checklist: [
      "Offer tracker shows cash, marketplace, and agent bids side-by-side.",
      "Equity runway chart visualizes net proceeds under hold, sell, or refi paths.",
      "Make-ready checklist keeps tasks, vendors, and receipts organized.",
    ],
    metrics: [
      { value: "$762K", label: "Projected net proceeds" },
      { value: "3 offers", label: "Active bids awaiting review" },
      { value: "6 tasks", label: "Concierge actions in flight" },
    ],
    timeline: [
      { title: "Escrow pulse update", detail: "Taxes projected to increase 3.2% later this year" },
      { title: "Marketplace share", detail: "Listing syndicated to 9 powered-by-SmartSell buyers" },
      { title: "Offer expiring", detail: "iBuyer Offer #2 expires in 48 hours" },
    ],
  },
  buyer: {
    label: "Buyer workspace",
    badge: "Marketplace subscriber",
    description:
      "Curate move-in-ready homes, compare financing options, and coordinate co-buyers with an experience tailored to serious shoppers.",
    checklist: [
      "Personalized feed prioritizes verified, concierge-prepped homes.",
      "Financing lane locks rates and tracks approval status in real time.",
      "Shared tour plans keep agents, co-buyers, and inspectors aligned.",
    ],
    metrics: [
      { value: "$640K", label: "Buying power with current lock" },
      { value: "4 homes", label: "Shortlisted for weekend tours" },
      { value: "2 partners", label: "Collaborating on this purchase" },
    ],
    timeline: [
      { title: "Rate lock reminder", detail: "Lock holds for 9 more days" },
      { title: "Tour itinerary", detail: "SmartSell concierge scheduling Friday 2–5pm" },
      { title: "Disclosure packet", detail: "New inspection report uploaded for Maple Ave" },
    ],
  },
};

type Tone = "success" | "info" | "warning" | "neutral";

const toneClasses: Record<Tone, string> = {
  success: "border-emerald-100 bg-emerald-50 text-emerald-700",
  info: "border-sky-100 bg-sky-50 text-sky-700",
  warning: "border-amber-100 bg-amber-50 text-amber-700",
  neutral: "border-[var(--color-sage)]/60 bg-[var(--color-bg)] text-[var(--color-text)]",
};

const badgeClasses = (tone: Tone = "neutral") =>
  `inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold uppercase tracking-wider ${toneClasses[tone]}`;

const sellerEquityStats = [
  { label: "Estimated home value", value: "$1.12M", helper: "+4.2% vs last quarter" },
  { label: "Mortgage balance", value: "$358K", helper: "12 years remaining" },
  { label: "Unlockable equity", value: "$762K", helper: "68% loan-to-value" },
];

const sellerEscrowForecast = [
  { period: "Current payment", escrow: "$1,825/mo", taxes: "$1,210", insurance: "$415", reserve: "$200", delta: "Baseline" },
  { period: "Late 2025 projection", escrow: "$1,902/mo", taxes: "$1,268", insurance: "$414", reserve: "$220", delta: "+$77" },
  { period: "Refi scenario", escrow: "$1,710/mo", taxes: "$1,210", insurance: "$350", reserve: "$150", delta: "-$115" },
];

const sellerOffers = [
  { bidder: "SmartSell Direct", type: "Cash", amount: "$1.01M", status: "Evaluating", tone: "info" as Tone, expires: "48 hrs" },
  { bidder: "Compass Partner Team", type: "Listed", amount: "$1.06M", status: "Prep docs", tone: "success" as Tone, expires: "," },
  { bidder: "Maple Street Capital", type: "Leaseback", amount: "$985K", status: "Countered", tone: "warning" as Tone, expires: "23 hrs" },
];

const sellerVendors = [
  { vendor: "GreenPath Services", task: "HVAC tune & filter swap", status: "Scheduled", eta: "Apr 26, 9 AM" },
  { vendor: "Stagecraft Co.", task: "Light staging refresh", status: "In progress", eta: "Photo delivery in 2 days" },
  { vendor: "BrightView Roofing", task: "Inspection & patch", status: "Completed", eta: "Report filed" },
];

const sellerLearning = [
  { title: "Equity runway explained", runtime: "6 min video", status: "Watched • 92%" },
  { title: "Escrow & tax surprises to expect", runtime: "4 min video", status: "Next up" },
  { title: "Negotiating concurrent offers", runtime: "Interactive guide", status: "In progress" },
];

const buyerInventory = [
  { address: "1846 Maple Ave", price: "$689K", insight: "Concierge-upgraded; est. rent $3.1K/mo", next: "Request revised disclosure", status: "Priority" },
  { address: "62 Harbor View #14", price: "$612K", insight: "Smart energy retrofit; HOA $420", next: "Schedule 3D walkthrough", status: "Virtual" },
  { address: "915 Brookside Dr", price: "$735K", insight: "Price dropped $18K this week", next: "Share with co-buyer Alex", status: "Price drop" },
];

const buyerFinancing = [
  { product: "30-year fixed", rate: "5.68%", status: "Pre-approved", tone: "success" as Tone, note: "Lock active for 9 days" },
  { product: "10/6 ARM", rate: "5.21%", status: "Scenario", tone: "info" as Tone, note: "Saves $312/mo for first decade" },
  { product: "SmartSell bridge", rate: "6.05%", status: "Docs needed", tone: "warning" as Tone, note: "Upload W-2 + bank statements" },
];

const buyerTours = [
  { slot: "Fri • Apr 25 • 2:00 PM", property: "1846 Maple Ave", detail: "Concierge will meet & prep keybox", mode: "In-person" },
  { slot: "Fri • Apr 25 • 3:30 PM", property: "915 Brookside Dr", detail: "Inspector tagged to attend", mode: "In-person" },
  { slot: "Sat • Apr 26 • 10:00 AM", property: "62 Harbor View #14", detail: "Virtual walkthrough with agent Jess", mode: "Virtual" },
];

const buyerLearning = [
  { title: "Financing pathways for competitive offers", runtime: "7 min module", status: "Continue" },
  { title: "Comparing SmartSell-inspected homes", runtime: "3 min video", status: "Completed" },
  { title: "Co-buying agreements simplified", runtime: "Downloadable kit", status: "New" },
];

const buyerCommunity = [
  { title: "First Home Wins circle", detail: "Weekly huddle with recent SmartSell Direct alums.", availability: "Open seats: 4" },
  { title: "Ask the Inspector", detail: "Live AMA every Tuesday with SmartSell-certified inspectors.", availability: "Next session: Apr 29" },
  { title: "Deal desk introductions", detail: "Concierge matches you with partners for off-market opportunities.", availability: "Request invite" },
];

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const formatCurrency = (value: number) => currencyFormatter.format(Math.round(value));
const formatMonthly = (value: number) => `${formatCurrency(value)}/mo`;

type ModuleCardProps = {
  title: string;
  description?: string;
  className?: string;
  children: ReactNode;
};

function ModuleCard({ title, description, className, children }: ModuleCardProps) {
  return (
    <div
      className={`flex h-full flex-col rounded-3xl border border-[var(--color-sage)] bg-white p-6 shadow-sm ${className ?? ""}`}
    >
      <h4 className="text-lg font-semibold text-[var(--color-text)]">{title}</h4>
      {description && <p className="mt-2 text-sm text-[var(--color-text)]">{description}</p>}
      <div className="mt-4 flex-1 text-sm text-[var(--color-text)]">{children}</div>
    </div>
  );
}


export default function PrototypePreview() {
  const [activePersona, setActivePersona] = useState<PersonaKey>("seller");
  const persona = personas[activePersona];
  const [sellerSimInputs, setSellerSimInputs] = useState({
    holdYears: 5,
    refiRate: 5.6,
    renoBudget: 35,
  });
  const [buyerSimInputs, setBuyerSimInputs] = useState({
    downPayment: 12,
    offerBoost: 6,
    coBuySplit: 50,
  });

  const sellerSimOutputs = useMemo(() => {
    const { holdYears, refiRate, renoBudget } = sellerSimInputs;
    const holdROI = 20 + holdYears * 2.4;
    const holdNet = 700000 + (holdYears - 5) * 18000;
    const holdCashflow = 900 + (holdYears - 5) * 120;

    const payment = 1500 + (refiRate - 4) * 140;
    const cashOut = 60000 + Math.max(0, (6.5 - refiRate) * 9000);
    const breakeven = 18 + Math.round(Math.max(0, (refiRate - 4.5) * 4));

    const renoCost = renoBudget * 1000;
    const renoRoi = 10 + renoBudget * 0.45;
    const renoPayback = Math.max(12, Math.round(renoBudget * 0.6));
    const renoSavings = 80 + renoBudget * 4;

    return {
      holdROI,
      holdNet,
      holdCashflow,
      payment,
      cashOut,
      breakeven,
      renoRoi,
      renoPayback,
      renoSavings,
      renoBudget: renoBudget * 1000,
    };
  }, [sellerSimInputs]);

  const buyerSimOutputs = useMemo(() => {
    const { downPayment, offerBoost, coBuySplit } = buyerSimInputs;
    const buyingPower = 480000 + downPayment * 14000;
    const stretchTarget = buyingPower * 1.08;
    const planMonths = Math.max(2, Math.round((20 - downPayment) * 0.9));

    const winRate = Math.min(98, 65 + offerBoost * 1.8);
    const payment = 2600 + offerBoost * 45;
    const inspectionRisk =
      offerBoost >= 15 ? "Very low" : offerBoost >= 8 ? "Low" : offerBoost >= 4 ? "Moderate" : "Consider contingencies";

    const partnerShare = 100 - coBuySplit;
    const rentSavings = 500 + (coBuySplit - 40) * 12;
    const equityGain = 85000 + (coBuySplit - 50) * 1500;

    return {
      buyingPower,
      stretchTarget,
      planMonths,
      winRate,
      payment,
      inspectionRisk,
      partnerShare,
      rentSavings,
      equityGain,
    };
  }, [buyerSimInputs]);

  const sellerModuleCards = [
    (
      <ModuleCard
        key="seller-equity"
        title="Equity & mortgage overview"
        description="Track valuation, balance, and available equity with scenarios already modeled."
        className="xl:col-span-3"
      >
        <div className="grid gap-3 md:grid-cols-3">
          {sellerEquityStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-[var(--color-bg)]/90 p-4"
            >
              <p className="text-xs uppercase tracking-widest text-[var(--color-text)]">
                {stat.label}
              </p>
              <p className="mt-2 text-lg font-semibold text-[var(--color-text)]">
                {stat.value}
              </p>
              <p className="text-xs text-[var(--color-text)]">{stat.helper}</p>
            </div>
          ))}
        </div>
      </ModuleCard>
    ),
    (
      <ModuleCard
        key="seller-simulators"
        className="xl:col-span-3"
        title="Simulators · For homeowners"
        description="Run hold, sell, refinance, or renovation scenarios using sliders to see how the story changes."
      >
        <div className="space-y-6">
          <div className="rounded-2xl border border-[var(--color-sage)]/60 bg-white/90 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[var(--color-text)]">
                  {homeownerSimulators[0].title}
                </p>
                <p className="mt-1 text-xs text-[var(--color-text)]/80">
                  {homeownerSimulators[0].summary}
                </p>
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#556b2f]">
                Live data
              </span>
            </div>
            <label className="mt-4 block text-xs font-semibold uppercase tracking-widest text-[var(--color-text)]/70">
              Hold timeline , {sellerSimInputs.holdYears} yrs
            </label>
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={sellerSimInputs.holdYears}
              onChange={(event) =>
                setSellerSimInputs((prev) => ({ ...prev, holdYears: Number(event.target.value) }))
              }
              className="mt-2 w-full accent-[#556b2f]"
            />
            <div className="mt-4 grid gap-3 text-xs text-[var(--color-text)]/75 sm:grid-cols-3">
              <div className="rounded-xl bg-[var(--color-bg)] p-3">
                <p className="font-semibold text-[var(--color-text)]">{sellerSimOutputs.holdROI.toFixed(0)}%</p>
                <p>Projected ROI</p>
              </div>
              <div className="rounded-xl bg-[var(--color-bg)] p-3">
                <p className="font-semibold text-[var(--color-text)]">{formatCurrency(sellerSimOutputs.holdNet)}</p>
                <p>Net proceeds if sold</p>
              </div>
              <div className="rounded-xl bg-[var(--color-bg)] p-3">
                <p className="font-semibold text-[var(--color-text)]">{formatMonthly(sellerSimOutputs.holdCashflow)}</p>
                <p>Rent & refi option</p>
              </div>
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#556b2f]">
              {homeownerSimulators[0].highlight}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-sage)]/60 bg-white/90 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[var(--color-text)]">
                  {homeownerSimulators[1].title}
                </p>
                <p className="mt-1 text-xs text-[var(--color-text)]/80">
                  {homeownerSimulators[1].summary}
                </p>
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#556b2f]">
                Live rate
              </span>
            </div>
            <label className="mt-4 block text-xs font-semibold uppercase tracking-widest text-[var(--color-text)]/70">
              Target refinance rate , {sellerSimInputs.refiRate.toFixed(1)}%
            </label>
            <input
              type="range"
              min={3.5}
              max={7}
              step={0.1}
              value={sellerSimInputs.refiRate}
              onChange={(event) =>
                setSellerSimInputs((prev) => ({ ...prev, refiRate: Number(event.target.value) }))
              }
              className="mt-2 w-full accent-[#556b2f]"
            />
            <div className="mt-4 grid gap-3 text-xs text-[var(--color-text)]/75 sm:grid-cols-3">
              <div className="rounded-xl bg-[var(--color-bg)] p-3">
                <p className="font-semibold text-[var(--color-text)]">{formatMonthly(sellerSimOutputs.payment)}</p>
                <p>New payment</p>
              </div>
              <div className="rounded-xl bg-[var(--color-bg)] p-3">
                <p className="font-semibold text-[var(--color-text)]">{formatCurrency(sellerSimOutputs.cashOut)}</p>
                <p>Cash-out available</p>
              </div>
              <div className="rounded-xl bg-[var(--color-bg)] p-3">
                <p className="font-semibold text-[var(--color-text)]">{sellerSimOutputs.breakeven} months</p>
                <p>Breakeven window</p>
              </div>
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#556b2f]">
              {homeownerSimulators[1].highlight}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-sage)]/60 bg-white/90 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[var(--color-text)]">
                  {homeownerSimulators[2].title}
                </p>
                <p className="mt-1 text-xs text-[var(--color-text)]/80">
                  {homeownerSimulators[2].summary}
                </p>
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#556b2f]">
                Concierge-ready
              </span>
            </div>
            <label className="mt-4 block text-xs font-semibold uppercase tracking-widest text-[var(--color-text)]/70">
              Renovation budget , {formatCurrency(sellerSimInputs.renoBudget * 1000)} plan
            </label>
            <input
              type="range"
              min={10}
              max={100}
              step={5}
              value={sellerSimInputs.renoBudget}
              onChange={(event) =>
                setSellerSimInputs((prev) => ({ ...prev, renoBudget: Number(event.target.value) }))
              }
              className="mt-2 w-full accent-[#556b2f]"
            />
            <div className="mt-4 grid gap-3 text-xs text-[var(--color-text)]/75 sm:grid-cols-3">
              <div className="rounded-xl bg-[var(--color-bg)] p-3">
                <p className="font-semibold text-[var(--color-text)]">{sellerSimOutputs.renoRoi.toFixed(0)}%</p>
                <p>Projected ROI</p>
              </div>
              <div className="rounded-xl bg-[var(--color-bg)] p-3">
                <p className="font-semibold text-[var(--color-text)]">{sellerSimOutputs.renoPayback} months</p>
                <p>Payback period</p>
              </div>
              <div className="rounded-xl bg-[var(--color-bg)] p-3">
                <p className="font-semibold text-[var(--color-text)]">{formatMonthly(sellerSimOutputs.renoSavings)}</p>
                <p>Estimated savings</p>
              </div>
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#556b2f]">
              {homeownerSimulators[2].highlight}
            </p>
          </div>
        </div>
      </ModuleCard>
    ),
    (
      <ModuleCard
        key="seller-escrow"
        className="xl:col-span-3"
        title="Escrow forecast"
        description="SmartSell projects taxes, insurance, and reserve adjustments so homeowners know how payments evolve."
      >
        <div className="overflow-hidden rounded-2xl border border-[var(--color-sage)]/60">
          <table className="w-full min-w-full divide-y divide-[var(--color-sage)]/60 text-sm">
            <thead className="bg-[var(--color-bg)] text-xs uppercase tracking-widest text-[var(--color-text)]">
              <tr>
                <th className="px-4 py-3 text-left">Period</th>
                <th className="px-4 py-3 text-left">Payment</th>
                <th className="px-4 py-3 text-left">Taxes</th>
                <th className="px-4 py-3 text-left">Insurance</th>
                <th className="px-4 py-3 text-left">Reserve</th>
                <th className="px-4 py-3 text-left">Change</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-sage)]/40 bg-white/80">
              {sellerEscrowForecast.map((row) => (
                <tr key={row.period}>
                  <td className="px-4 py-3 font-medium text-[var(--color-text)]">{row.period}</td>
                  <td className="px-4 py-3 text-[var(--color-text)]">{row.escrow}</td>
                  <td className="px-4 py-3 text-[var(--color-text)]">{row.taxes}</td>
                  <td className="px-4 py-3 text-[var(--color-text)]">{row.insurance}</td>
                  <td className="px-4 py-3 text-[var(--color-text)]">{row.reserve}</td>
                  <td className="px-4 py-3">
                    <span className={badgeClasses(row.delta.startsWith("+") ? ("warning" as Tone) : row.delta.startsWith("-") ? ("success" as Tone) : "neutral")}>
                      {row.delta}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ModuleCard>
    ),
    (
      <ModuleCard
        key="seller-offers"
        className="lg:col-span-1 lg:col-start-1 xl:col-span-1 xl:col-start-1"
        title="Active offers"
        description="Every bid,cash, marketplace, or partnership,stays visible with status and next action."
      >
        <div className="space-y-3">
          {sellerOffers.map((offer) => (
            <div
              key={offer.bidder}
              className="rounded-2xl border border-[var(--color-sage)]/60 bg-[var(--color-bg)] p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[var(--color-text)]">{offer.bidder}</p>
                  <p className="text-xs text-[var(--color-text)]">{offer.type}</p>
                </div>
                <span className={badgeClasses(offer.tone)}>{offer.status}</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[var(--color-text)]">
                <span>Offer: <span className="font-semibold text-[var(--color-text)]">{offer.amount}</span></span>
                <span>Expires: {offer.expires}</span>
              </div>
            </div>
          ))}
        </div>
      </ModuleCard>
    ),
    (
      <ModuleCard
        key="seller-services"
        title="Concierge & maintenance marketplace"
        description="Sellers launch and track work orders without leaving the workspace."
      >
        <ul className="space-y-2">
          {sellerVendors.map((vendor) => (
            <li
              key={vendor.vendor}
              className="rounded-2xl border border-[var(--color-sage)]/60 bg-[var(--color-bg)]/90 p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[var(--color-text)]">{vendor.vendor}</p>
                  <p className="text-xs text-[var(--color-text)]">{vendor.task}</p>
                </div>
                <span className={badgeClasses("info")}>{vendor.status}</span>
              </div>
              <p className="mt-2 text-xs text-[var(--color-text)]">Update: {vendor.eta}</p>
            </li>
          ))}
        </ul>
      </ModuleCard>
    ),
    (
      <ModuleCard
        key="seller-learning"
        title="Education playlist"
        description="Curated SmartSell Studio content keeps the homeowner confident at every step."
      >
        <ul className="space-y-3">
          {sellerLearning.map((lesson) => (
            <li
              key={lesson.title}
              className="rounded-2xl border border-[var(--color-sage)]/60 bg-white/90 p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[var(--color-text)]">{lesson.title}</p>
                  <p className="text-xs text-[var(--color-text)]">{lesson.runtime}</p>
                </div>
                <span className={badgeClasses("neutral")}>{lesson.status}</span>
              </div>
            </li>
          ))}
        </ul>
      </ModuleCard>
    ),
  ];

  const buyerModuleCards = [
    (
      <ModuleCard
        key="buyer-inventory"
        title="Shortlisted homes"
        description="Stay synced with concierge-prepped properties, insights, and next steps."
      >
        <div className="space-y-3">
          {buyerInventory.map((home) => (
            <div
              key={home.address}
              className="rounded-2xl border border-[var(--color-sage)]/60 bg-[var(--color-bg)] p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[var(--color-text)]">{home.address}</p>
                  <p className="text-xs text-[var(--color-text)]">{home.insight}</p>
                </div>
                <span className={badgeClasses("info")}>{home.status}</span>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[var(--color-text)]">
                <span>Price: <span className="font-semibold text-[var(--color-text)]">{home.price}</span></span>
                <span>Next: {home.next}</span>
              </div>
            </div>
          ))}
        </div>
      </ModuleCard>
    ),
    (
      <ModuleCard
        key="buyer-financing"
        title="Financing lane"
        description="Compare loan scenarios, locks, and document status managed by SmartSell partners."
      >
        <ul className="space-y-3">
          {buyerFinancing.map((product) => (
            <li
              key={product.product}
              className="rounded-2xl border border-[var(--color-sage)]/60 bg-white/90 p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[var(--color-text)]">{product.product}</p>
                  <p className="text-xs text-[var(--color-text)]">Rate: {product.rate}</p>
                </div>
                <span className={badgeClasses(product.tone)}>{product.status}</span>
              </div>
              <p className="mt-2 text-xs text-[var(--color-text)]">{product.note}</p>
            </li>
          ))}
        </ul>
      </ModuleCard>
    ),
    (
      <ModuleCard
        key="buyer-tours"
        className="xl:col-span-3"
        title="Tour schedule & coordination"
        description="Concierge keeps in-person and virtual walkthroughs aligned across agents, inspectors, and co-buyers."
      >
        <div className="grid gap-3 md:grid-cols-3">
          {buyerTours.map((tour) => (
            <div
              key={`${tour.slot}-${tour.property}`}
              className="rounded-2xl border border-[var(--color-sage)]/60 bg-[var(--color-bg)]/90 p-4"
            >
              <p className="text-xs uppercase tracking-widest text-[var(--color-text)]">{tour.mode}</p>
              <p className="mt-2 text-sm font-semibold text-[var(--color-text)]">{tour.property}</p>
              <p className="text-xs text-[var(--color-text)]">{tour.slot}</p>
              <p className="mt-2 text-xs text-[var(--color-text)]">{tour.detail}</p>
            </div>
          ))}
        </div>
      </ModuleCard>
    ),
    (
      <ModuleCard
        key="buyer-learning"
        title="Guidance hub"
        description="Bite-sized modules and kits help buyers stay confident through financing, inspections, and negotiations."
      >
        <ul className="space-y-3">
          {buyerLearning.map((lesson) => (
            <li
              key={lesson.title}
              className="rounded-2xl border border-[var(--color-sage)]/60 bg-white/90 p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[var(--color-text)]">{lesson.title}</p>
                  <p className="text-xs text-[var(--color-text)]">{lesson.runtime}</p>
                </div>
                <span className={badgeClasses("neutral")}>{lesson.status}</span>
              </div>
            </li>
          ))}
        </ul>
      </ModuleCard>
    ),
    (
      <ModuleCard
        key="buyer-community"
        className="xl:col-span-3"
        title="Community & support"
        description="Tap into SmartSell’s subscriber network for mentorship, accountability, and fast answers."
      >
        <div className="space-y-3">
          {buyerCommunity.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-[var(--color-sage)]/60 bg-[var(--color-bg)]/90 p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-[var(--color-text)]">{group.title}</p>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#556b2f]">
                  {group.availability}
                </span>
              </div>
              <p className="mt-2 text-xs text-[var(--color-text)]">{group.detail}</p>
            </div>
          ))}
        </div>
      </ModuleCard>
    ),
    (
      <ModuleCard
        key="buyer-simulators"
        className="xl:col-span-3"
        title="Simulators · For buyers & co-buy partners"
        description="Adjust these sliders to see how affordability, offer strength, and co-buy splits evolve."
      >
        <div className="space-y-6">
          <div className="rounded-2xl border border-[var(--color-sage)]/60 bg-white/90 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[var(--color-text)]">
                  {buyerSimulators[0].title}
                </p>
                <p className="mt-1 text-xs text-[var(--color-text)]/80">
                  {buyerSimulators[0].summary}
                </p>
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#556b2f]">
                Buying power
              </span>
            </div>
            <label className="mt-4 block text-xs font-semibold uppercase tracking-widest text-[var(--color-text)]/70">
              Down payment , {buyerSimInputs.downPayment}% saved
            </label>
            <input
              type="range"
              min={5}
              max={30}
              step={1}
              value={buyerSimInputs.downPayment}
              onChange={(event) =>
                setBuyerSimInputs((prev) => ({ ...prev, downPayment: Number(event.target.value) }))
              }
              className="mt-2 w-full accent-[#556b2f]"
            />
            <div className="mt-4 grid gap-3 text-xs text-[var(--color-text)]/75 sm:grid-cols-3">
              <div className="rounded-xl bg-[var(--color-bg)] p-3">
                <p className="font-semibold text-[var(--color-text)]">{formatCurrency(buyerSimOutputs.buyingPower)}</p>
                <p>Buying power today</p>
              </div>
              <div className="rounded-xl bg-[var(--color-bg)] p-3">
                <p className="font-semibold text-[var(--color-text)]">{formatCurrency(buyerSimOutputs.stretchTarget)}</p>
                <p>Stretch target</p>
              </div>
              <div className="rounded-xl bg-[var(--color-bg)] p-3">
                <p className="font-semibold text-[var(--color-text)]">{buyerSimOutputs.planMonths} months</p>
                <p>Plan to reach target</p>
              </div>
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#556b2f]">
              {buyerSimulators[0].highlight}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-sage)]/60 bg-white/90 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[var(--color-text)]">
                  {buyerSimulators[1].title}
                </p>
                <p className="mt-1 text-xs text-[var(--color-text)]/80">
                  {buyerSimulators[1].summary}
                </p>
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#556b2f]">
                Offer ready
              </span>
            </div>
            <label className="mt-4 block text-xs font-semibold uppercase tracking-widest text-[var(--color-text)]/70">
              SmartSell boost , ${buyerSimInputs.offerBoost}K
            </label>
            <input
              type="range"
              min={0}
              max={20}
              step={1}
              value={buyerSimInputs.offerBoost}
              onChange={(event) =>
                setBuyerSimInputs((prev) => ({ ...prev, offerBoost: Number(event.target.value) }))
              }
              className="mt-2 w-full accent-[#556b2f]"
            />
            <div className="mt-4 grid gap-3 text-xs text-[var(--color-text)]/75 sm:grid-cols-3">
              <div className="rounded-xl bg-[var(--color-bg)] p-3">
                <p className="font-semibold text-[var(--color-text)]">{buyerSimOutputs.winRate.toFixed(0)}%</p>
                <p>Win rate vs. cash offers</p>
              </div>
              <div className="rounded-xl bg-[var(--color-bg)] p-3">
                <p className="font-semibold text-[var(--color-text)]">{formatMonthly(buyerSimOutputs.payment)}</p>
                <p>Estimated payment</p>
              </div>
              <div className="rounded-xl bg-[var(--color-bg)] p-3">
                <p className="font-semibold text-[var(--color-text)]">{buyerSimOutputs.inspectionRisk}</p>
                <p>Inspection risk level</p>
              </div>
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#556b2f]">
              {buyerSimulators[1].highlight}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-sage)]/60 bg-white/90 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[var(--color-text)]">
                  {buyerSimulators[2].title}
                </p>
                <p className="mt-1 text-xs text-[var(--color-text)]/80">
                  {buyerSimulators[2].summary}
                </p>
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#556b2f]">
                Co-buy ready
              </span>
            </div>
            <label className="mt-4 block text-xs font-semibold uppercase tracking-widest text-[var(--color-text)]/70">
              Your equity share , {buyerSimInputs.coBuySplit}% / Partner {buyerSimOutputs.partnerShare}%
            </label>
            <input
              type="range"
              min={30}
              max={70}
              step={1}
              value={buyerSimInputs.coBuySplit}
              onChange={(event) =>
                setBuyerSimInputs((prev) => ({ ...prev, coBuySplit: Number(event.target.value) }))
              }
              className="mt-2 w-full accent-[#556b2f]"
            />
            <div className="mt-4 grid gap-3 text-xs text-[var(--color-text)]/75 sm:grid-cols-3">
              <div className="rounded-xl bg-[var(--color-bg)] p-3">
                <p className="font-semibold text-[var(--color-text)]">{formatCurrency(buyerSimOutputs.equityGain)}</p>
                <p>5-year equity gain</p>
              </div>
              <div className="rounded-xl bg-[var(--color-bg)] p-3">
                <p className="font-semibold text-[var(--color-text)]">{formatMonthly(buyerSimOutputs.rentSavings)}</p>
                <p>Estimated rent savings</p>
              </div>
              <div className="rounded-xl bg-[var(--color-bg)] p-3">
                <p className="font-semibold text-[var(--color-text)]">{buyerSimInputs.coBuySplit}%</p>
                <p>Your ownership share</p>
              </div>
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#556b2f]">
              {buyerSimulators[2].highlight}
            </p>
          </div>
        </div>
      </ModuleCard>
    ),
  ];

  return (
    <section
      id="prototype"
      className="scroll-mt-28 bg-[var(--color-bg)] py-20"
    >
      <div className="mx-auto max-w-[90rem] px-6 lg:px-10 xl:px-16">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#556b2f]">
            Prototype preview
          </span>
          <h2 className="mt-3 text-3xl font-bold text-[var(--color-text)] md:text-4xl">
            Peek inside the SmartSell subscriber experience
          </h2>
          <p className="mt-4 text-base text-[var(--color-text)] md:text-lg">
            Toggle between seller and buyer workspaces to see how SmartSell keeps every stakeholder informed with live
            insights, clear tasks, and concierge support.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {(
            [
              ["seller", "Seller view"],
              ["buyer", "Buyer view"],
            ] as [PersonaKey, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setActivePersona(key)}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${
                activePersona === key
                  ? "border-[#556b2f] bg-[#556b2f] text-white shadow"
                  : "border-[#556b2f]/30 bg-white text-[var(--color-text)] hover:border-[#556b2f]/60"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-12 space-y-10">
          <div className="relative overflow-hidden rounded-[44px] border border-[#556b2f]/35 bg-gradient-to-br from-[#1b260d] via-[#111907] to-[#070c03] p-10 text-white shadow-[0_30px_70px_rgba(10,18,4,0.4)]">
            <div className="pointer-events-none absolute inset-0 opacity-80">
              <div className="absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#5a7624]/20 blur-3xl" />
              <div className="absolute bottom-[-25%] right-[-10%] h-80 w-80 rounded-full bg-[#c2d79b]/10 blur-[100px]" />
            </div>
            <div className="relative grid gap-10 lg:grid-cols-[1.15fr,1fr]">
              <div className="space-y-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-[#dbe8c6]">
                      {persona.badge}
                    </span>
                    <h3 className="mt-4 text-3xl font-semibold text-white md:text-4xl">
                      {persona.label}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75">
                      {persona.description}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/20 bg-white/10 px-5 py-4 text-left text-white shadow-lg backdrop-blur">
                    <p className="text-xs uppercase tracking-[0.4em] text-white/70">Live sentiment</p>
                    <p className="mt-2 text-lg font-semibold">Green • Confident</p>
                    <p className="text-xs text-white/70">Concierge team actively monitoring engagement</p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {persona.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-white/20 bg-white/10 p-4 shadow-lg backdrop-blur"
                    >
                      <p className="text-2xl font-semibold text-white">{metric.value}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.3em] text-white/70">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#dbe8c6]">
                    Highlights
                  </p>
                  <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                    {persona.checklist.map((item) => (
                      <div
                        key={item}
                        className="rounded-2xl border border-white/20 bg-white/10 p-4 text-sm leading-relaxed text-white/80 shadow-sm backdrop-blur"
                      >
                        <span className="mr-2 text-[#c7dfa0]">•</span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#dbe8c6]">
                    Activity timeline
                  </p>
                  <div className="mt-4 space-y-3">
                    {persona.timeline.map((event) => (
                      <div
                        key={event.title}
                        className="rounded-2xl border border-white/10 bg-black/10 p-4 shadow-sm"
                      >
                        <p className="text-sm font-semibold text-white">
                          {event.title}
                        </p>
                        <p className="mt-1 text-xs text-white/70">
                          {event.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-dashed border-white/20 bg-white/5 p-5 text-center text-white/80 backdrop-blur">
                  <p className="text-sm font-semibold text-white">
                    Want a live walkthrough?
                  </p>
                  <p className="mt-2 text-xs">
                    Co-browse with SmartSell guides, annotate offers, and launch service orders together in real time.
                  </p>
                  <div className="mt-4 flex justify-center gap-3">
                    <a
                      href="#contact"
                      className="inline-flex items-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#1a250c] shadow transition hover:bg-[#f2f7e7]"
                    >
                      Book a session
                    </a>
                    <a
                      href="#education"
                      className="inline-flex items-center rounded-full border border-white/40 px-5 py-2 text-sm font-semibold text-white transition hover:border-white/70"
                    >
                      Preview content
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2 lg:grid-flow-row-dense xl:grid-cols-3">
            {(activePersona === "seller" ? sellerModuleCards : buyerModuleCards).map((card) => card)}
          </div>
        </div>
      </div>
    </section>
  );
}

