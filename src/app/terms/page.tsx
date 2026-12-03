import { generatePageMetadata } from "@/lib/metadata";
import PageTransition from "@/components/layout/PageTransition";
import ScrollReveal from "@/components/ui/ScrollReveal";
import BackLink from "@/components/ui/BackLink";
import { profile } from "@/config/site";

export const metadata = generatePageMetadata({
  title: "Terms of Use",
  description:
    "Plain-language terms for using this website.",
});

export default function Page() {
  const lastUpdated = "December 3, 2026";

  return (
    <PageTransition>
      <div className="pt-32 pb-24 md:pb-40">
        <div className="max-w-4xl mx-auto px-6">
          <ScrollReveal>
            <div className="mb-10">
              <BackLink href="/" label="Back to Home" />
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="max-w-3xl mb-16 md:mb-24">
              <p className="text-xs uppercase tracking-[0.2em] text-content-tertiary mb-6">
                Legal
              </p>
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-content-primary mb-6">
                Terms of Use
              </h1>
              <p className="text-xs text-content-tertiary font-mono">
                Last updated: {lastUpdated}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="prose mb-16 md:mb-24">
              <p className="text-lg text-content-secondary leading-relaxed">
                By using this website you agree to the short terms below. They are written in plain language on purpose.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="prose">
              <section className="mb-12">
                <h3>About this site</h3>
                <p>This website shows the work, writing and background of Suraj Kumar. It is for information only. It is not professional, financial or legal advice.</p>
              </section>
              <section className="mb-12">
                <h3>Demo tools and AI output</h3>
                <p>Some tools on the site are experiments. They run on free hosting, so they can be slow to start, change or go offline without notice. AI-generated answers can be wrong or incomplete. Please check anything important before relying on it.</p>
              </section>
              <section className="mb-12">
                <h3>Content and ownership</h3>
                <p>Unless stated otherwise, the text, designs and code samples on this site belong to Suraj Kumar. You may quote short excerpts with credit and a link back. Please ask before copying larger parts or reusing them commercially.</p>
              </section>
              <section className="mb-12">
                <h3>Acceptable use</h3>
                <p>Please do not attack, overload or scrape the site, try to break the demo tools, or use the contact form to send spam or anything unlawful.</p>
              </section>
              <section className="mb-12">
                <h3>Links to other sites</h3>
                <p>The site links to other websites and services. I do not control them and I am not responsible for their content or practices.</p>
              </section>
              <section className="mb-12">
                <h3>No warranty</h3>
                <p>The site and its tools are provided as they are, without any promise that they are error-free or always available. To the extent the law allows, I am not liable for losses that come from using them.</p>
              </section>
              <section className="mb-12">
                <h3>Changes</h3>
                <p>I may update these terms. The date at the top shows the latest version. Continuing to use the site after a change means you accept it.</p>
              </section>
              <section className="mb-12 pt-12 border-t border-border">
                <h3>Contact</h3>
                <p>
                  Questions about this page? Email{" "}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                </p>
              </section>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </PageTransition>
  );
}
