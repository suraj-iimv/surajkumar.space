import type { ComparisonRow } from "@/data/teardowns/types";
import EstimateTag from "./EstimateTag";

interface Props {
  rows: ComparisonRow[];
  aName: string;
  bName: string;
  caption: string;
}

const ESTIMATE = " (estimate)";

function Cell({ value }: { value: string }) {
  if (value.includes(ESTIMATE)) {
    return (
      <span className="inline-flex items-center gap-2 flex-wrap">
        {value.replace(ESTIMATE, "")}
        <EstimateTag />
      </span>
    );
  }
  return <>{value}</>;
}

export default function ComparisonTable({ rows, aName, bName, caption }: Props) {
  return (
    <>
      {/* Desktop / tablet table */}
      <div className="hidden md:block rounded-2xl border border-border bg-surface-elevated overflow-hidden">
        <table className="w-full text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-border text-left text-content-tertiary">
              <th scope="col" className="px-6 py-4 font-medium w-1/3">Metric</th>
              <th scope="col" className="px-6 py-4 font-medium">{aName}</th>
              <th scope="col" className="px-6 py-4 font-medium">{bName}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-border/60 last:border-0">
                <th scope="row" className="px-6 py-4 text-left font-medium text-content-secondary">
                  {row.label}
                </th>
                <td className="px-6 py-4 text-content-primary"><Cell value={row.a} /></td>
                <td className="px-6 py-4 text-content-primary"><Cell value={row.b} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: stacked cards, no horizontal overflow */}
      <ul className="md:hidden space-y-3" aria-label={caption}>
        {rows.map((row) => (
          <li key={row.label} className="rounded-xl border border-border bg-surface-elevated p-4">
            <p className="text-xs uppercase tracking-wider text-content-tertiary mb-3">
              {row.label}
            </p>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-content-tertiary shrink-0">{aName}</dt>
                <dd className="text-content-primary text-right"><Cell value={row.a} /></dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-content-tertiary shrink-0">{bName}</dt>
                <dd className="text-content-primary text-right"><Cell value={row.b} /></dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}
