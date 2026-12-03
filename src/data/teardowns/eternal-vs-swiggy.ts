import type { Teardown } from "./types";

export const eternalVsSwiggy: Teardown = {
  slug: "eternal-vs-swiggy",
  title: "Eternal vs Swiggy: who is winning India's delivery war?",
  subtitle:
    "Blinkit is ahead of Instamart mainly because of scale, not because each order earns much more.",
  period: "Q2 FY27 (July–September 2026)",
  asOf: "2026-12-04",
  nextUpdate: "After Q3 FY27 results (late January 2027)",
  companies: {
    a: { name: "Eternal", brands: ["Zomato", "Blinkit"] },
    b: { name: "Swiggy", brands: ["Swiggy", "Instamart"] },
  },

  // DRAFT — Suraj to rewrite
  verdict: {
    mainThing:
      "Eternal has won the first round of quick commerce. Blinkit sells about 3.2× more than Instamart and is already profitable, while Instamart loses about ₹69 on every order.",
    biggestRisk:
      "For Swiggy, trying to match Blinkit store-for-store with a third of the volume. For Eternal, opening stores faster than demand fills them.",
    whatIdDo:
      "As Swiggy: concentrate Instamart where it can reach Blinkit-level density, and use the profitable food business to lower customer acquisition cost.",
  },

  snapshot: {
    rows: [
      { label: "Revenue from operations", a: "₹24,138 cr", b: "₹7,571 cr" },
      { label: "Adjusted EBITDA", a: "+₹666 cr", b: "−₹760 cr" },
      { label: "Net profit / loss", a: "+₹125 cr", b: "−₹922 cr" },
      { label: "Cash balance", a: "₹16,475 cr", b: "₹13,662 cr" },
      { label: "Quarterly cash burn", a: "Profitable", b: "₹708 cr" },
    ],
    notes: [
      "Revenue is not a fair size comparison: Blinkit owns its inventory, so Eternal books the full value of goods sold. Order value is the better comparison.",
      "At ₹708 cr burn per quarter, Swiggy's ₹13,662 cr of cash lasts about 19 quarters. It has time to fix Instamart.",
    ],
  },

  foodDelivery: {
    table: [
      { label: "Order value", a: "NOV ₹11,445 cr (+21.5% YoY)", b: "GOV ₹10,054 cr (+17.7% YoY)" },
      { label: "Adjusted EBITDA", a: "₹627 cr", b: "₹341 cr" },
      { label: "EBITDA margin", a: "5.5% of NOV", b: "3.4% of GOV" },
      { label: "Contribution margin", a: "10.3% of NOV", b: "7.7% of GOV" },
      { label: "Monthly transacting users", a: "28.0 mn", b: "19.8 mn" },
      { label: "Take rate", a: "Not disclosed", b: "26.1% of GOV" },
    ],
    ebitdaTrend: {
      quarters: ["Q2 FY26", "Q3 FY26", "Q4 FY26", "Q1 FY27", "Q2 FY27"],
      a: [503, 531, 532, 606, 627], // Zomato, ₹ cr
      b: [240, 272, 297, 292, 341], // Swiggy food delivery, ₹ cr
    },
    comparabilityNote:
      "Zomato reports margins on NOV (after discounts); Swiggy on GOV (before discounts). The percentages are not directly comparable; the absolute EBITDA figures are.",
    takeaway:
      "Both food businesses are healthy cash engines. Food delivery is not where this battle is decided.",
  },

  quickCommerce: {
    table: [
      { label: "Net order value (NOV)", a: "₹20,940 cr (+79.3% YoY)", b: "₹6,594 cr (+34.8% YoY)" },
      { label: "Orders", a: "398.9 mn", b: "130.3 mn" },
      { label: "Net average order value", a: "₹525", b: "₹506" },
      { label: "Monthly transacting users", a: "37.0 mn", b: "14.8 mn" },
      { label: "Dark stores (end of quarter)", a: "2,751", b: "1,240" },
      { label: "Orders per store per day", a: "~1,667 (estimate)", b: "1,192" },
      { label: "Adjusted EBITDA", a: "+₹184 cr (0.9% of NOV)", b: "−₹895 cr (−9.7% of GOV)" },
    ],
    // Per-order waterfall, ₹ per order. All derived = estimates.
    perOrder: {
      a: { nov: 525, contribution: 28, overheads: -23, ebitda: 5 },   // Blinkit
      b: { nov: 506, contribution: -7, overheads: -62, ebitda: -69 }, // Instamart
    },
    ebitdaTrend: {
      quarters: ["Q2 FY26", "Q3 FY26", "Q4 FY26", "Q1 FY27", "Q2 FY27"],
      a: [-156, 4, 37, 102, 184],      // Blinkit, ₹ cr
      b: [-849, -908, -858, -778, -895], // Instamart, ₹ cr
    },
    shareNote:
      "Between the two, Blinkit has about 76% of quick-commerce order value and Instamart about 24% (excludes Zepto and others).",
    derivation: [
      "Blinkit contribution: ₹1,118 cr ÷ 398.9 mn orders ≈ ₹28 per order.",
      "Instamart contribution: −1.0% of ₹9,230 cr GOV ≈ −₹92 cr ÷ 130.3 mn orders ≈ −₹7 per order.",
      "Overheads = contribution − adjusted EBITDA. Blinkit ≈ ₹934 cr (₹23/order); Instamart ≈ ₹803 cr (₹62/order).",
      "Sanity check: at Swiggy's target of ₹30 contribution per order, ₹803 cr of overheads needs ≈ 268 mn orders per quarter to break even. Swiggy's own guidance is 250–300 mn orders per quarter.",
    ],
  },

  issueTree: {
    question: "Why does Instamart lose ₹69 per order while Blinkit makes ₹5?",
    branches: [
      {
        label: "Fixed costs per order (~₹39 of the ₹74 gap)",
        leaves: [
          "3.1× fewer orders to spread tech, brand and corporate costs over",
          "Lower store density: 1,192 vs ~1,667 orders per store per day",
        ],
      },
      {
        label: "Contribution per order (~₹35 of the gap)",
        leaves: [
          "Heavier discounting: Instamart's NOV is only ~71% of GOV",
          "Still a marketplace model; the inventory-owned model (from mid-Q3 FY27) could add ~0.8 points of margin",
          "Festive-season growth spending in Q2",
        ],
      },
    ],
  },

  scenarios: {
    // ordersMn: millions per quarter; contributionPerOrder: ₹; overheadsCr: ₹ crore per quarter
    presets: [
      { name: "Today", ordersMn: 130, contributionPerOrder: -7, overheadsCr: 803 },
      { name: "Bear", ordersMn: 180, contributionPerOrder: 10, overheadsCr: 900 },
      { name: "Base", ordersMn: 230, contributionPerOrder: 25, overheadsCr: 850 },
      { name: "Bull", ordersMn: 280, contributionPerOrder: 30, overheadsCr: 850 },
    ],
    ranges: {
      ordersMn: { min: 100, max: 320, step: 10 },
      contributionPerOrder: { min: -20, max: 40, step: 1 },
      overheadsCr: { min: 600, max: 1100, step: 25 },
    },
    disclaimer: "These are scenarios built on my assumptions, not forecasts.",
  },

  // DRAFT — Suraj to rewrite
  ceo: {
    perspective: "If I were Swiggy's CEO",
    recommendations: [
      {
        title: "Win cities, not the country",
        body: "Pause store additions where Instamart is far behind Blinkit and concentrate on cities where it can reach ~1,600 orders per store per day. Density lowers fixed cost per order, which is the biggest part of the gap.",
        tradeoff: "Giving up some cities to Blinkit.",
      },
      {
        title: "Use food delivery to lower Instamart's acquisition cost",
        body: "Swiggy has 19.8 mn food users vs 14.8 mn Instamart users. Bundle membership, cross-sell at checkout, and use Toing's new users as an entry point.",
        tradeoff: "Could reduce food margins in the short term.",
      },
      {
        title: "Move fast on the inventory model and advertising",
        body: "The inventory-owned model could add ~0.8 points of contribution margin, and brand advertising is how Blinkit improved its per-order economics.",
        tradeoff: "Working-capital needs and execution risk during a 2–3 quarter transition.",
      },
    ],
    otherSide: {
      title: "What Eternal should watch",
      body: "Going from 2,751 to ~5,000 stores by March 2028 is aggressive. If new stores open faster than orders arrive, Blinkit's density advantage and its profit shrink. Gate new openings on store-level orders per day.",
    },
  },

  definitions: [
    { term: "GOV", text: "Gross order value: total value of orders before discounts." },
    { term: "NOV", text: "Net order value: order value after discounts." },
    { term: "Contribution", text: "What an order earns after direct costs such as delivery, discounts and store operations, before overheads." },
    { term: "Adjusted EBITDA", text: "Company-defined operating profit measure, excluding items such as share-based pay. Definitions differ slightly between the two companies." },
  ],

  sources: [
    {
      title: "Eternal Q2 FY27 shareholders' letter",
      date: "2026-10-21",
      url: "https://b.zmtcdn.com/investor-relations/Eternal_Limited_Shareholders_Letter_Q2FY27_Results.pdf",
    },
    {
      title: "Swiggy Q2 FY27 shareholders' letter",
      date: "2026-10-22",
      url: "https://www.swiggy.com/corporate/wp-content/uploads/2026/10/Q2-FY2027-Shareholder-letter.pdf",
    },
    {
      title: "Swiggy Q2 FY27 press release",
      date: "2026-10-22",
      url: "https://www.swiggy.com/corporate/wp-content/uploads/2026/10/Press-release_Q2FY2027.pdf",
    },
    {
      title: "Swiggy Q1 FY27 shareholders' letter (breakeven guidance)",
      date: "2026-07",
      url: "https://www.swiggy.com/corporate/wp-content/uploads/2026/07/Covering-Letter_Letter-to-Shareholders-signed.pdf",
    },
    {
      title: "JRK Group, Eternal Q2 FY27 result update (five-quarter KPI tables)",
      date: "2026-10",
      url: "https://www.jrkgroup.in/files/researchfile/639283743469275856_Eternal_Ltd_Q2FY27_Result_Update.pdf",
    },
  ],
};
