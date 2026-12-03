import { generatePageMetadata } from "@/lib/metadata";
import PageTransition from "@/components/layout/PageTransition";
import ScrollReveal from "@/components/ui/ScrollReveal";
import BackLink from "@/components/ui/BackLink";
import { profile } from "@/config/site";

export const metadata = generatePageMetadata({
  title: "Privacy Policy",
  description:
    "What this website collects, why, and who else handles it.",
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
                Privacy Policy
              </h1>
              <p className="text-xs text-content-tertiary font-mono">
                Last updated: {lastUpdated}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="prose mb-16 md:mb-24">
              <p className="text-lg text-content-secondary leading-relaxed">
                This is a personal portfolio website run by Suraj Kumar. It collects very little. This page explains exactly what, and who else handles it.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="prose">
              <section className="mb-12">
                <h3>What I collect</h3>
                <p><strong>Contact form.</strong> If you use the contact form, I receive your name, email address and message. I use them only to reply to you. The message is sent by email through Resend. I do not add you to any list.</p>
              </section>
              <section className="mb-12">
                <h3>Analytics</h3>
                <p>The site uses Vercel Analytics to count page views and see roughly which country and device type visitors use. It does not use advertising cookies and is not used to identify you personally.</p>
              </section>
              <section className="mb-12">
                <h3>Data stored in your browser</h3>
                <p>The light or dark theme you choose is saved in your browser. The Usage Pace tool saves your entries in your browser&apos;s local storage only. Nothing from it is sent to me or to any server. Clearing your site data removes it.</p>
              </section>
              <section className="mb-12">
                <h3>Demo tools that use AI</h3>
                <p>The Country Capital and Movie App demos send what you type to a small backend hosted on Render. It passes the text to an AI provider (OpenRouter) to generate a reply. Please do not enter personal or sensitive information into these tools. I do not keep the text on purpose, but the hosting and AI providers may log requests under their own policies.</p>
              </section>
              <section className="mb-12">
                <h3>Advertising</h3>
                <p>No ads are shown on this site at the moment. The site contains a Google AdSense verification tag only. If I turn ads on later, I will update this page first to explain what changes.</p>
              </section>
              <section className="mb-12">
                <h3>Other services</h3>
                <p>The site is hosted by Vercel. These providers have their own privacy policies: Vercel, Resend, Render and OpenRouter.</p>
              </section>
              <section className="mb-12">
                <h3>Your choices</h3>
                <p>You can ask me to delete a message you sent through the contact form, or ask what I hold about you, by emailing me.</p>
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
