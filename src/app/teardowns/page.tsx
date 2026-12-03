import Link from "next/link";
import { generatePageMetadata } from "@/lib/metadata";
import { teardowns } from "@/data/teardowns";
import PageTransition from "@/components/layout/PageTransition";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Tag from "@/components/ui/Tag";

export const metadata = generatePageMetadata({
  title: "Teardowns",
  description:
    "Interactive, consultant-style breakdowns of how companies make money — and what I'd do about it.",
});

export default function TeardownsPage() {
  return (
    <PageTransition>
      <div className="pt-32 pb-24 md:pb-32">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <div className="mb-16">
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-content-primary mb-4">
                Teardowns
              </h1>
              <p className="text-lg text-content-secondary leading-relaxed max-w-2xl">
                Interactive, consultant-style breakdowns of how companies make
                money — and what I&apos;d do about it.
              </p>
            </div>
          </ScrollReveal>

          <ul className="space-y-6">
            {teardowns.map((t, i) => (
              <li key={t.slug}>
                <ScrollReveal delay={i * 0.05}>
                  <Link
                    href={`/teardowns/${t.slug}`}
                    className="group block rounded-2xl border border-border bg-surface-elevated p-6 md:p-8 transition-all duration-500 hover:shadow-lg hover:shadow-black/[0.03] hover:border-border-hover"
                  >
                    <Tag className="mb-4">{t.period}</Tag>
                    <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-content-primary mb-3">
                      {t.title}
                    </h2>
                    <p className="text-content-secondary leading-relaxed mb-5">{t.subtitle}</p>
                    <span className="text-sm text-content-tertiary group-hover:text-content-primary transition-colors">
                      Read the teardown →
                    </span>
                  </Link>
                </ScrollReveal>
              </li>
            ))}
          </ul>

          <p className="mt-16 text-sm text-content-tertiary">
            Coming next: more companies, updated every quarter.
          </p>
        </div>
      </div>
    </PageTransition>
  );
}
