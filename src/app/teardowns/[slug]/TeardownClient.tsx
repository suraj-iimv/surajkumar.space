"use client";

import type { Teardown } from "@/data/teardowns/types";
import BackLink from "@/components/ui/BackLink";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TeardownHeader from "@/components/teardowns/TeardownHeader";
import TeardownSection from "@/components/teardowns/TeardownSection";
import SectionNav, { type SectionItem } from "@/components/ui/SectionNav";
import VerdictCard from "@/components/teardowns/VerdictCard";
import ComparisonTable from "@/components/teardowns/ComparisonTable";
import TrendChart from "@/components/teardowns/TrendChart";
import WaterfallChart from "@/components/teardowns/WaterfallChart";
import IssueTree from "@/components/teardowns/IssueTree";
import ScenarioModel from "@/components/teardowns/ScenarioModel";
import Recommendations from "@/components/teardowns/Recommendations";
import SourcesList from "@/components/teardowns/SourcesList";
import EstimateTag from "@/components/teardowns/EstimateTag";

const toc: SectionItem[] = [
  { id: "verdict", label: "The verdict" },
  { id: "snapshot", label: "Snapshot" },
  { id: "food", label: "Food delivery" },
  { id: "quick-commerce", label: "Quick commerce" },
  { id: "gap", label: "What drives the gap" },
  { id: "scenarios", label: "Scenario model" },
  { id: "ceo", label: "If I were CEO" },
  { id: "sources", label: "Sources and method" },
];

export default function TeardownClient({ data }: { data: Teardown }) {
  const { a, b } = data.companies;
  const qc = data.quickCommerce;
  const poA = qc.perOrder.a;
  const poB = qc.perOrder.b;
  // shared scale for both waterfall charts
  const pts = [poA, poB].flatMap((p) => [0, p.contribution, p.contribution + p.overheads, p.ebitda]);
  const pad = (Math.max(...pts) - Math.min(...pts)) * 0.12;
  const min = Math.min(...pts) - pad;
  const max = Math.max(...pts) + pad;
  const sanity = qc.derivation[qc.derivation.length - 1];
  const steps = qc.derivation.slice(0, -1);

  return (
    <div className="pt-32 pb-24 md:pb-32">
      <div className="max-w-6xl mx-auto px-6 xl:grid xl:grid-cols-[170px_minmax(0,1fr)] xl:gap-12">
        <SectionNav items={toc} className="hidden xl:block sticky top-32 self-start" />

        <div className="max-w-4xl min-w-0">
          <ScrollReveal>
            <div className="mb-10"><BackLink href="/teardowns" label="All teardowns" /></div>
          </ScrollReveal>

          <TeardownHeader data={data} />

          <TeardownSection id="verdict" number={1} title="The verdict">
            <VerdictCard verdict={data.verdict} />
          </TeardownSection>

          <TeardownSection id="snapshot" number={2} title="Snapshot">
            <ComparisonTable rows={data.snapshot.rows} aName={a.name} bName={b.name} caption={`${a.name} and ${b.name} headline numbers, ${data.period}`} />
            <ul className="mt-6 space-y-3 text-sm text-content-secondary leading-relaxed">
              {data.snapshot.notes.map((n) => (<li key={n} className="flex gap-2"><span aria-hidden="true" className="text-content-tertiary">–</span><span>{n}</span></li>))}
            </ul>
          </TeardownSection>

          <TeardownSection id="food" number={3} title="Food delivery">
            <ComparisonTable rows={data.foodDelivery.table} aName={`${a.brands[0]} (${a.name})`} bName={`${b.brands[0]} (${b.name})`} caption="Food delivery comparison" />
            <div className="mt-8">
              <TrendChart title="Food delivery adjusted EBITDA, five quarters" quarters={data.foodDelivery.ebitdaTrend.quarters} a={data.foodDelivery.ebitdaTrend.a} b={data.foodDelivery.ebitdaTrend.b} aLabel={a.brands[0]} bLabel={b.brands[0]} />
            </div>
            <div role="note" className="mt-6 rounded-xl border border-status-experimental/40 bg-status-experimental/5 p-4 text-sm text-content-secondary leading-relaxed">
              <span className="font-medium text-content-primary">Not like for like. </span>
              {data.foodDelivery.comparabilityNote}
            </div>
            <p className="mt-6 text-lg text-content-primary leading-relaxed">{data.foodDelivery.takeaway}</p>
          </TeardownSection>

          <TeardownSection id="quick-commerce" number={4} title="Quick commerce">
            <ComparisonTable rows={qc.table} aName={a.brands[1]} bName={b.brands[1]} caption="Quick commerce comparison" />
            <p className="mt-4 text-sm text-content-secondary">{qc.shareNote}</p>

            <div className="mt-12">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <h3 className="text-lg font-medium text-content-primary">What one order earns</h3>
                <EstimateTag />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <WaterfallChart company={a.name} brand={a.brands[1]} perOrder={poA} min={min} max={max} />
                <WaterfallChart company={b.name} brand={b.brands[1]} perOrder={poB} min={min} max={max} />
              </div>
              <p className="mt-3 text-xs text-content-tertiary">₹ per order, shared scale. Contribution minus overheads leaves adjusted EBITDA.</p>
            </div>

            <div className="mt-12">
              <h3 className="text-lg font-medium text-content-primary mb-4">Five quarters of adjusted EBITDA</h3>
              <TrendChart title="Quick commerce adjusted EBITDA, five quarters" quarters={qc.ebitdaTrend.quarters} a={qc.ebitdaTrend.a} b={qc.ebitdaTrend.b} aLabel={a.brands[1]} bLabel={b.brands[1]} />
            </div>

            <details className="group mt-10 rounded-2xl border border-border bg-surface-elevated">
              <summary className="cursor-pointer list-none px-6 py-5 flex items-center justify-between gap-4 text-content-primary font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-content-primary/50 rounded-2xl">
                <span className="flex items-center gap-3 flex-wrap">How I derived this <EstimateTag /></span>
                <span aria-hidden="true" className="text-content-tertiary transition-transform duration-300 group-open:rotate-45 text-xl leading-none">+</span>
              </summary>
              <div className="px-6 pb-6 space-y-3 text-sm text-content-secondary leading-relaxed">
                <ol className="space-y-3 list-decimal pl-5">
                  {steps.map((s) => (<li key={s}>{s}</li>))}
                </ol>
                <p className="pt-3 border-t border-border/60"><span className="font-medium text-content-primary">Sanity check. </span>{sanity.replace(/^Sanity check:\s*/, "")}</p>
              </div>
            </details>
          </TeardownSection>

          <TeardownSection id="gap" number={5} title="What drives the gap">
            <IssueTree tree={data.issueTree} />
          </TeardownSection>

          <TeardownSection id="scenarios" number={6} title="Scenario model">
            <p className="text-content-secondary mb-6">Change the assumptions and see what Instamart&apos;s quarterly adjusted EBITDA would be.</p>
            <ScenarioModel scenarios={data.scenarios} />
          </TeardownSection>

          <TeardownSection id="ceo" number={7} title={data.ceo.perspective}>
            <Recommendations ceo={data.ceo} />
          </TeardownSection>

          <TeardownSection id="sources" number={8} title="Sources and method">
            <SourcesList data={data} />
          </TeardownSection>

          <ScrollReveal>
            <div className="pt-10 border-t border-border flex flex-wrap items-center justify-between gap-4">
              <BackLink href="/teardowns" label="All teardowns" />
              <Button href="/contact" variant="ghost">Discuss this teardown</Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
