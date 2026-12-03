"use client";

import { useState } from "react";
import type { Teardown, ScenarioPreset } from "@/data/teardowns/types";

const inr = new Intl.NumberFormat("en-IN");
const signedCr = (n: number) =>
  `${n < 0 ? "−" : n > 0 ? "+" : ""}₹${inr.format(Math.abs(Math.round(n)))} cr`;
const money = (n: number) => `${n < 0 ? "−" : ""}₹${Math.abs(n)}`;

type Key = "ordersMn" | "contributionPerOrder" | "overheadsCr";

export default function ScenarioModel({ scenarios }: { scenarios: Teardown["scenarios"] }) {
  const { presets, ranges, disclaimer } = scenarios;
  const [v, setV] = useState<ScenarioPreset>(presets[0]);

  // orders (mn) × ₹ per order ÷ 10 = ₹ crore
  const ebitda = (v.ordersMn * v.contributionPerOrder) / 10 - v.overheadsCr;
  const canBreakEven = v.contributionPerOrder > 0;
  const breakEvenOrders = canBreakEven ? (v.overheadsCr * 10) / v.contributionPerOrder : null;
  const progress = breakEvenOrders ? Math.min(v.ordersMn / breakEvenOrders, 1) : 0;
  const status =
    Math.round(ebitda) === 0 ? "At breakeven" : ebitda > 0 ? "Profitable" : "Below breakeven";
  const activePreset = presets.find(
    (p) => p.ordersMn === v.ordersMn && p.contributionPerOrder === v.contributionPerOrder && p.overheadsCr === v.overheadsCr
  )?.name;

  const sliders: { key: Key; label: string; unit: string; text: (n: number) => string }[] = [
    { key: "ordersMn", label: "Orders per quarter", unit: "mn", text: (n) => `${n} mn` },
    { key: "contributionPerOrder", label: "Contribution per order", unit: "₹", text: (n) => `${money(n)} per order` },
    { key: "overheadsCr", label: "Overheads per quarter", unit: "₹ cr", text: (n) => `₹${inr.format(n)} cr` },
  ];

  return (
    <div className="rounded-2xl border border-border bg-surface-elevated p-6 md:p-8">
      <div className="flex flex-wrap items-center gap-2 mb-8" role="group" aria-label="Scenario presets">
        {presets.map((p) => (
          <button
            key={p.name}
            type="button"
            aria-pressed={activePreset === p.name}
            onClick={() => setV(p)}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-content-primary/50 ${
              activePreset === p.name
                ? "bg-content-primary text-surface-primary border-content-primary"
                : "border-border text-content-secondary hover:border-border-hover hover:text-content-primary"
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-7">
          {sliders.map((s) => {
            const r = ranges[s.key];
            const id = `scenario-${s.key}`;
            return (
              <div key={s.key}>
                <div className="flex justify-between items-baseline mb-2">
                  <label htmlFor={id} className="text-sm text-content-secondary">{s.label}</label>
                  <output htmlFor={id} className="text-sm font-medium text-content-primary tabular-nums">{s.text(v[s.key])}</output>
                </div>
                <input
                  id={id}
                  type="range"
                  min={r.min}
                  max={r.max}
                  step={r.step}
                  value={v[s.key]}
                  aria-label={`${s.label} (${s.unit})`}
                  aria-valuetext={s.text(v[s.key])}
                  onChange={(e) => setV({ ...v, [s.key]: Number(e.target.value) })}
                  className="w-full accent-accent cursor-pointer"
                />
                <div className="flex justify-between text-xs text-content-tertiary mt-1 tabular-nums">
                  <span>{s.text(r.min)}</span>
                  <span>{s.text(r.max)}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl bg-surface-secondary p-6 flex flex-col justify-between gap-6" aria-live="polite">
          <div>
            <p className="text-xs uppercase tracking-wider text-content-tertiary mb-2">
              Instamart adjusted EBITDA per quarter
            </p>
            <p className={`text-4xl font-semibold tracking-tight tabular-nums ${ebitda < 0 ? "text-status-experimental" : "text-content-primary"}`}>
              {signedCr(ebitda)}
            </p>
            <p className="mt-2 text-sm font-medium text-content-primary">{status}</p>
          </div>

          <div>
            {canBreakEven && breakEvenOrders ? (
              <>
                <p className="text-sm text-content-secondary mb-2">
                  Orders needed to break even at this contribution:{" "}
                  <span className="font-medium text-content-primary tabular-nums">
                    ~{Math.round(breakEvenOrders)} mn
                  </span>
                </p>
                <div
                  className="h-2 rounded-full bg-border overflow-hidden"
                  role="progressbar"
                  aria-label="Orders as a share of the breakeven volume"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(progress * 100)}
                >
                  <div className="h-full bg-content-primary rounded-full transition-all duration-300" style={{ width: `${progress * 100}%` }} />
                </div>
              </>
            ) : (
              <p className="text-sm text-content-secondary">
                No breakeven at this contribution: with zero or negative contribution, more orders do not cover overheads.
              </p>
            )}
          </div>
        </div>
      </div>

      <p className="mt-8 text-xs text-content-tertiary">
        {disclaimer} EBITDA = orders × contribution − overheads (orders in millions × ₹ ÷ 10 = ₹ crore).
      </p>
    </div>
  );
}
