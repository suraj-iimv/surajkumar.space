import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/config/site";

export default function FocusAreas() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <SectionHeading
            title="What I focus on"
            subtitle="The skills I'm building through my MBA and my projects."
          />
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-8">
          {profile.focusAreas.map((area, index) => (
            <ScrollReveal key={area.title} delay={index * 0.1}>
              <div className="h-full p-6 rounded-2xl border border-border bg-surface-elevated">
                <h3 className="text-lg font-medium text-content-primary mb-2">
                  {area.title}
                </h3>
                <p className="text-content-secondary leading-relaxed">
                  {area.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
