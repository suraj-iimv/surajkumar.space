import type { Teardown } from "@/data/teardowns/types";

export default function Recommendations({ ceo }: { ceo: Teardown["ceo"] }) {
  return (
    <div>
      <ol className="space-y-8">
        {ceo.recommendations.map((rec, i) => (
          <li key={rec.title} className="flex gap-5">
            <span className="shrink-0 w-9 h-9 rounded-full border border-border-hover flex items-center justify-center text-sm font-medium text-content-primary" aria-hidden="true">
              {i + 1}
            </span>
            <div>
              <h3 className="text-lg font-medium text-content-primary mb-2">{rec.title}</h3>
              <p className="text-content-secondary leading-relaxed mb-3">{rec.body}</p>
              <p className="text-sm text-content-tertiary">
                <span className="font-medium text-content-secondary">Trade-off: </span>
                {rec.tradeoff}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-12 rounded-2xl border border-border bg-surface-secondary p-6 md:p-8">
        <h3 className="text-lg font-medium text-content-primary mb-2">{ceo.otherSide.title}</h3>
        <p className="text-content-secondary leading-relaxed">{ceo.otherSide.body}</p>
      </div>
    </div>
  );
}
