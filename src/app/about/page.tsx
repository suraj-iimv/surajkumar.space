import Link from "next/link";
import { generatePageMetadata } from "@/lib/metadata";
import Button from "@/components/ui/Button";
import PageTransition from "@/components/layout/PageTransition";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ProfilePhoto from "@/components/ui/ProfilePhoto";
import { profile } from "@/config/site";

export const metadata = generatePageMetadata({
  title: "About",
  description:
    "About Suraj Kumar: MBA student at IIM Visakhapatnam (2025–27) interested in consulting, strategy and AI.",
});

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-sm uppercase tracking-widest text-content-tertiary mb-8 font-normal">
      {children}
    </h2>
  );
}

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="pt-32 pb-24 md:pb-40">
        <div className="max-w-4xl mx-auto px-6">
          {/* Intro */}
          <ScrollReveal>
            <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-start mb-24 md:mb-32">
              <ProfilePhoto size={180} className="shrink-0" />
              <div className="max-w-2xl">
                <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-content-primary mb-6">
                  {profile.name}
                </h1>
                <p className="text-xl text-content-secondary leading-relaxed mb-4">
                  {profile.headline}
                </p>
                <p className="text-content-secondary leading-relaxed mb-8">
                  {profile.summary} I&apos;m based in {profile.location}.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button href="/contact">Get in Touch</Button>
                  {profile.resumeUrl && (
                    <Button href={profile.resumeUrl} variant="ghost">
                      Download Resume
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Education */}
          <ScrollReveal>
            <section className="mb-24 md:mb-32">
              <SectionLabel>Education</SectionLabel>
              <div className="space-y-8">
                {profile.education.map((item) => (
                  <div
                    key={`${item.school}-${item.period}`}
                    className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-border pb-8"
                  >
                    <div>
                      <h3 className="text-lg font-medium text-content-primary">
                        {item.degree}, {item.school}
                      </h3>
                      {item.note && (
                        <p className="text-content-secondary mt-1">{item.note}</p>
                      )}
                    </div>
                    <p className="text-sm text-content-tertiary shrink-0">
                      {item.period}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </ScrollReveal>

          {/* Experience (appears once entries are added in config/site.ts) */}
          {profile.experience.length > 0 && (
            <ScrollReveal>
              <section className="mb-24 md:mb-32">
                <SectionLabel>Experience</SectionLabel>
                <div className="space-y-8">
                  {profile.experience.map((item) => (
                    <div
                      key={`${item.organisation}-${item.period}`}
                      className="border-b border-border pb-8"
                    >
                      <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                        <h3 className="text-lg font-medium text-content-primary">
                          {item.role}, {item.organisation}
                        </h3>
                        <p className="text-sm text-content-tertiary shrink-0">
                          {item.period}
                        </p>
                      </div>
                      <p className="text-content-secondary mt-2 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </ScrollReveal>
          )}

          {/* What I focus on */}
          <ScrollReveal>
            <section className="mb-24 md:mb-32">
              <SectionLabel>What I focus on</SectionLabel>
              <div className="grid md:grid-cols-3 gap-10">
                {profile.focusAreas.map((area) => (
                  <div key={area.title}>
                    <h3 className="text-lg font-medium text-content-primary mb-2">
                      {area.title}
                    </h3>
                    <p className="text-content-secondary leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </ScrollReveal>

          {/* How this site was made */}
          <ScrollReveal>
            <section className="mb-24 md:mb-32">
              <SectionLabel>About this website</SectionLabel>
              <div className="prose">
                <p>
                  I came up with the idea and the design for this site, and I used AI
                  tools to build it. It&apos;s part of how I learn: I describe what I want,
                  review what comes back, and keep improving it. The{" "}
                  <Link href="/projects">projects</Link> were built the same way.
                </p>
              </div>
            </section>
          </ScrollReveal>

          {/* CTA */}
          <ScrollReveal>
            <div className="pt-20 border-t border-border text-center">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-content-primary mb-6">
                Let&apos;s talk.
              </h2>
              <p className="text-lg text-content-secondary mb-10 max-w-lg mx-auto leading-relaxed">
                I&apos;m looking for internships and consulting or freelance projects.
              </p>
              <Button href="/contact" size="large">Get in Touch</Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </PageTransition>
  );
}
