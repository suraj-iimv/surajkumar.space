"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  title: string;
  quarters: string[];
  a: number[];
  b: number[];
  aLabel: string;
  bLabel: string;
  unit?: string;
}

const H = 300;
const PAD = { l: 56, r: 28, t: 28, b: 40 };

const fmt = (n: number) =>
  `${n < 0 ? "−" : ""}${new Intl.NumberFormat("en-IN").format(Math.abs(n))}`;

function niceStep(raw: number) {
  const pow = Math.pow(10, Math.floor(Math.log10(raw)));
  const f = raw / pow;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * pow;
}

export default function TrendChart({ title, quarters, a, b, aLabel, bLabel, unit = "₹ cr" }: Props) {
  const [active, setActive] = useState<number | null>(null);
  // Draw at the real pixel width so text stays readable on phones.
  const box = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(640);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(280, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const all = [...a, ...b, 0];
  const step = niceStep((Math.max(...all) - Math.min(...all)) / 4);
  const lo = Math.floor(Math.min(...all) / step) * step;
  const hi = Math.ceil(Math.max(...all) / step) * step;
  const x = (i: number) => PAD.l + (i * (W - PAD.l - PAD.r)) / (quarters.length - 1);
  const y = (v: number) => PAD.t + ((hi - v) * (H - PAD.t - PAD.b)) / (hi - lo);
  const ticks: number[] = [];
  for (let t = lo; t <= hi + 1e-6; t += step) ticks.push(t);
  const path = (s: number[]) => s.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join(" ");
  const last = quarters.length - 1;
  const shown = (i: number) => i === last || i === active;

  const summary = `${title}. ${aLabel}: ${a.map((v, i) => `${quarters[i]} ${fmt(v)}`).join(", ")}. ${bLabel}: ${b.map((v, i) => `${quarters[i]} ${fmt(v)}`).join(", ")}. Values in ${unit}.`;

  return (
    <figure className="rounded-2xl border border-border bg-surface-elevated p-4 md:p-6">
      <figcaption className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <span className="text-sm font-medium text-content-primary">{title}</span>
        <span className="flex items-center gap-4 text-xs text-content-secondary">
          <span className="inline-flex items-center gap-2 text-content-primary">
            <svg width="22" height="8" aria-hidden="true"><line x1="0" y1="4" x2="22" y2="4" stroke="currentColor" strokeWidth="2.5" /></svg>
            {aLabel}
          </span>
          <span className="inline-flex items-center gap-2 text-accent-muted">
            <svg width="22" height="8" aria-hidden="true"><line x1="0" y1="4" x2="22" y2="4" stroke="currentColor" strokeWidth="2.5" strokeDasharray="5 3" /></svg>
            <span className="text-content-secondary">{bLabel}</span>
          </span>
        </span>
      </figcaption>

      <div ref={box} className="w-full">
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="block max-w-full" role="img" aria-label={summary}>
        {/* grid + y labels */}
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)}
              className={t === 0 ? "stroke-content-tertiary" : "stroke-border"}
              strokeWidth={t === 0 ? 1.5 : 1} />
            <text x={PAD.l - 8} y={y(t) + 4} textAnchor="end" className="fill-content-tertiary" fontSize="11">
              {fmt(t)}
            </text>
          </g>
        ))}
        <text x={PAD.l - 8} y={12} textAnchor="end" className="fill-content-tertiary" fontSize="10">{unit}</text>

        {/* x labels */}
        {quarters.map((q, i) => (
          <text key={q} x={x(i)} y={H - 14} textAnchor="middle" className="fill-content-tertiary" fontSize="11">{q}</text>
        ))}

        {/* active guide */}
        {active !== null && (
          <line x1={x(active)} x2={x(active)} y1={PAD.t} y2={H - PAD.b} className="stroke-border-hover" strokeDasharray="3 3" />
        )}

        {/* series B (dashed, square markers) */}
        <g className="text-accent-muted">
          <path d={path(b)} fill="none" stroke="currentColor" strokeWidth="2.5" strokeDasharray="6 4" strokeLinejoin="round" />
          {b.map((v, i) => (
            <rect key={i} x={x(i) - 4} y={y(v) - 4} width="8" height="8" fill="currentColor" />
          ))}
        </g>
        {/* series A (solid, round markers) */}
        <g className="text-content-primary">
          <path d={path(a)} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          {a.map((v, i) => (
            <circle key={i} cx={x(i)} cy={y(v)} r="4.5" fill="currentColor" />
          ))}
        </g>

        {/* value labels */}
        {quarters.map((_, i) =>
          shown(i) ? (
            <g key={i} fontSize="12" fontWeight="600" strokeWidth="4" paintOrder="stroke" className="fill-content-primary stroke-surface-elevated" pointerEvents="none">
              <text x={x(i)} y={a[i] >= b[i] ? y(a[i]) - 12 : y(a[i]) + 22} textAnchor={i === last ? "end" : "middle"}>{fmt(a[i])}</text>
              <text x={x(i)} y={b[i] > a[i] ? y(b[i]) - 12 : y(b[i]) + 22} textAnchor={i === last ? "end" : "middle"} className="fill-content-secondary">{fmt(b[i])}</text>
            </g>
          ) : null
        )}

        {/* hover / focus targets (keyboard accessible) */}
        {quarters.map((q, i) => {
          const w = (W - PAD.l - PAD.r) / (quarters.length - 1);
          return (
            <rect key={q} x={x(i) - w / 2} y={PAD.t} width={w} height={H - PAD.t - PAD.b}
              fill="transparent" tabIndex={0}
              aria-label={`${q}: ${aLabel} ${fmt(a[i])}, ${bLabel} ${fmt(b[i])} ${unit}`}
              className="outline-none focus-visible:stroke-content-primary"
              onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)} onBlur={() => setActive(null)} />
          );
        })}
      </svg>
      </div>

      <div className="sr-only"><table>
        <caption>{title} ({unit})</caption>
        <thead><tr><th>Quarter</th><th>{aLabel}</th><th>{bLabel}</th></tr></thead>
        <tbody>
          {quarters.map((q, i) => (<tr key={q}><td>{q}</td><td>{fmt(a[i])}</td><td>{fmt(b[i])}</td></tr>))}
        </tbody>
      </table></div>
    </figure>
  );
}
