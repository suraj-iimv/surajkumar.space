import type { Teardown } from "@/data/teardowns/types";
import { formatDate } from "@/lib/utils";

const fmtDate = (d: string) => (d.length === 7 ? new Date(`${d}-01`).toLocaleDateString("en-US", { year: "numeric", month: "long" }) : formatDate(d));

export default function SourcesList({ data }: { data: Teardown }) {
  return (
    <div className="space-y-10">
      <div>
        <h3 className="text-sm uppercase tracking-[0.15em] text-content-tertiary mb-4">Sources</h3>
        <ul className="divide-y divide-border/60">
          {data.sources.map((s) => (
            <li key={s.url} className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-content-primary underline underline-offset-4 decoration-border-hover hover:decoration-content-primary transition-colors">
                {s.title} <span aria-hidden="true">↗</span>
              </a>
              <span className="text-sm text-content-tertiary shrink-0">{fmtDate(s.date)}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-sm uppercase tracking-[0.15em] text-content-tertiary mb-4">Definitions</h3>
        <dl className="space-y-3">
          {data.definitions.map((d) => (
            <div key={d.term} className="sm:flex gap-4">
              <dt className="font-medium text-content-primary sm:w-40 shrink-0">{d.term}</dt>
              <dd className="text-content-secondary leading-relaxed">{d.text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="space-y-2 text-sm text-content-secondary leading-relaxed">
        <p>Figures marked Estimate are derived by me from the reported numbers and are approximate. Reported figures come straight from the sources above.</p>
        <p>Next update: {data.nextUpdate}.</p>
      </div>
    </div>
  );
}
