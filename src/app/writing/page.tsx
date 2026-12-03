import { generatePageMetadata } from "@/lib/metadata";
import { getAllArticles } from "@/lib/mdx";
import ArticleCard from "@/components/writing/ArticleCard";
import PageTransition from "@/components/layout/PageTransition";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata = generatePageMetadata({
  title: "Writing",
  description:
    "Short notes on building with AI, simplifying products and thinking through problems.",
});

export default function WritingPage() {
  const articles = getAllArticles();

  return (
    <PageTransition>
      <div className="pt-32 pb-24 md:pb-32">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal>
            <div className="mb-16">
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-content-primary mb-4">
                Writing
              </h1>
              <p className="text-lg text-content-secondary leading-relaxed max-w-2xl">
                Short notes on building with AI, simplifying things and how I
                think about problems.
              </p>
            </div>
          </ScrollReveal>

          <div className="divide-y divide-border/50">
            {articles.map((article, index) => (
              <ScrollReveal key={article.slug} delay={index * 0.05}>
                <ArticleCard article={article} />
              </ScrollReveal>
            ))}
          </div>

          {articles.length === 0 && (
            <p className="text-content-tertiary text-center py-20">
              Articles coming soon.
            </p>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
