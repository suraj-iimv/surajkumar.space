import type { Teardown } from "@/data/teardowns/types";

export default function VerdictCard({ verdict }: { verdict: Teardown["verdict"] }) {
  const items = [
    { label: "The main thing", text: verdict.mainThing },
    { label: "The biggest risk", text: verdict.biggestRisk },
    { label: "What I'd do", text: verdict.whatIdDo },
  ];
  return (
    <div className="rounded-2xl border border-border bg-surface-elevated p-6 md:p-8 space-y-6">
      {items.map((item) => (
        <div key={item.label}>
          <p className="text-xs uppercase tracking-[0.15em] text-content-tertiary mb-2">
            {item.label}
          </p>
          <p className="text-content-primary leading-relaxed">{item.text}</p>
        </div>
      ))}
    </div>
  );
}
