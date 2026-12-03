export interface ComparisonRow {
  label: string;
  a: string;
  b: string;
}

export interface TrendData {
  quarters: string[];
  a: number[];
  b: number[];
}

export interface PerOrder {
  nov: number;
  contribution: number;
  overheads: number;
  ebitda: number;
}

export interface ScenarioPreset {
  name: string;
  ordersMn: number;
  contributionPerOrder: number;
  overheadsCr: number;
}

export interface Range {
  min: number;
  max: number;
  step: number;
}

export interface Teardown {
  slug: string;
  title: string;
  subtitle: string;
  period: string;
  asOf: string;
  nextUpdate: string;
  companies: {
    a: { name: string; brands: string[] };
    b: { name: string; brands: string[] };
  };
  verdict: { mainThing: string; biggestRisk: string; whatIdDo: string };
  snapshot: { rows: ComparisonRow[]; notes: string[] };
  foodDelivery: {
    table: ComparisonRow[];
    ebitdaTrend: TrendData;
    comparabilityNote: string;
    takeaway: string;
  };
  quickCommerce: {
    table: ComparisonRow[];
    perOrder: { a: PerOrder; b: PerOrder };
    ebitdaTrend: TrendData;
    shareNote: string;
    derivation: string[];
  };
  issueTree: {
    question: string;
    branches: { label: string; leaves: string[] }[];
  };
  scenarios: {
    presets: ScenarioPreset[];
    ranges: {
      ordersMn: Range;
      contributionPerOrder: Range;
      overheadsCr: Range;
    };
    disclaimer: string;
  };
  ceo: {
    perspective: string;
    recommendations: { title: string; body: string; tradeoff: string }[];
    otherSide: { title: string; body: string };
  };
  definitions: { term: string; text: string }[];
  sources: { title: string; date: string; url: string }[];
}
