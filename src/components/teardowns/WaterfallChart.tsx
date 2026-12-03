import type { PerOrder } from "@/data/teardowns/types";

interface Props {
  company: string;
  brand: string;
  perOrder: PerOrder;
  min: number;
  max: number;
}

const W = 320;
const H = 280;
const PAD = { t: 30, b: 44, l: 12, r: 12 };

const money = (n: number, signed = true) =>
  `${n < 0 ? "−" : signed && n > 0 ? "+" : ""}₹${Math.abs(n)}`;

export default function WaterfallChart({ company, brand, perOrder, min, max }: Props) {
  const { contribution, overheads, ebitda, nov } = perOrder;
  const y = (v: number) => PAD.t + ((max - v) * (H - PAD.t - PAD.b)) / (max - min);
  const slot = (W - PAD.l - PAD.r) / 3;
  const bw = slot * 0.56;
  const bx = (i: number) => PAD.l + slot * i + (slot - bw) / 2;
  const afterOverheads = contribution + overheads;

  // [label, from, to, value shown]
  const bars = [
    { label: "Contribution", from: 0, to: contribution, value: contribution },
    { label: "Overheads", from: contribution, to: afterOverheads, value: overheads },
    { label: "Adj. EBITDA", from: 0, to: ebitda, value: ebitda },
  ];

  const summary = `${brand} per order: net order value ₹${nov}. Contribution ${money(contribution)}, overheads ${money(overheads)}, adjusted EBITDA ${money(ebitda)}. Estimates.`;

  return (
    <figure className="rounded-2xl border border-border bg-surface-elevated p-4 md:p-6">
      <figcaption className="mb-2">
        <span className="block text-sm font-medium text-content-primary">{brand} <span className="text-content-tertiary font-normal">({company})</span></span>
        <span className="block text-xs text-content-tertiary mt-1">Net order value ₹{nov} per order</span>
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={summary}>
        <line x1={PAD.l} x2={W - PAD.r} y1={y(0)} y2={y(0)} className="stroke-content-tertiary" strokeWidth="1.5" />
        <text x={W - PAD.r} y={y(0) - 4} textAnchor="end" className="fill-content-tertiary" fontSize="10">₹0</text>

        {/* connectors */}
        <line x1={bx(0) + bw} x2={bx(1)} y1={y(contribution)} y2={y(contribution)} className="stroke-border-hover" strokeDasharray="3 3" />
        <line x1={bx(1) + bw} x2={bx(2)} y1={y(afterOverheads)} y2={y(afterOverheads)} className="stroke-border-hover" strokeDasharray="3 3" />

        {bars.map((b, i) => {
          const top = Math.min(y(b.from), y(b.to));
          const h = Math.max(Math.abs(y(b.from) - y(b.to)), 2);
          const negative = b.value < 0;
          const labelY = negative ? top + h + 15 : top - 7;
          return (
            <g key={b.label}>
              <rect x={bx(i)} y={top} width={bw} height={h} rx="3"
                className={negative ? "fill-status-experimental" : "fill-content-primary"} />
              <text x={bx(i) + bw / 2} y={labelY} textAnchor="middle" fontSize="13" fontWeight="600" strokeWidth="4" paintOrder="stroke" className="fill-content-primary stroke-surface-elevated">
                {money(b.value)}
              </text>
              <text x={bx(i) + bw / 2} y={H - 18} textAnchor="middle" fontSize="11" className="fill-content-secondary">
                {b.label}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
