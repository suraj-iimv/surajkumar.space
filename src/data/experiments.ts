export interface Experiment {
  id: string;
  title: string;
  description: string;
  category: "ai-prototype" | "automation" | "interaction" | "concept";
  status: "active" | "archived" | "concept";
  tags: string[];
  url?: string;
  relatedArticles?: string[];
}

export const experiments: Experiment[] = [
  {
    id: "semantic-search-playground",
    title: "Semantic Search Playground",
    description:
      "An interactive system for exploring vector embeddings and semantic similarity across different text inputs.",
    category: "ai-prototype",
    status: "active",
    tags: ["Embeddings", "Vector DB", "Search"],
    url: "/lab/semantic-search-playground",
  },
  {
    id: "content-pipeline-agent",
    title: "Content Pipeline Agent",
    description:
      "Automated content discovery, synthesis, and formatting pipeline powered by multi-step AI agents.",
    category: "automation",
    status: "active",
    tags: ["Agents", "Automation", "LLM"],
    url: "/lab/content-pipeline-agent",
  },
];

export const categories = [
  { key: "all", label: "All" },
  { key: "ai-prototype", label: "AI Prototypes" },
  { key: "automation", label: "Automation" },
] as const;
