import PrototypePreview from "@/components/PrototypePreview";
import CommunityNetwork from "@/components/CommunityNetwork";

export default function PrototypePage() {
  return (
    <div className="bg-[var(--color-bg)]">
      <div className="mx-auto max-w-5xl px-6 py-16 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#556b2f]">
          SmartSell demo
        </span>
        <h1 className="mt-3 text-4xl font-bold text-[var(--color-text)] md:text-5xl">
          Experience the subscriber workspaces
        </h1>
        <p className="mt-4 text-base text-[var(--color-text)] md:text-lg">
          Switch between seller and buyer journeys to see how SmartSell keeps every customer informed,
          confident, and ready to act. This prototype illustrates the core workflows your team can give
          subscribers on day one.
        </p>
      </div>
      <PrototypePreview />
      <CommunityNetwork />
    </div>
  );
}

