import Link from "next/link";
import { generatePageMetadata } from "@/lib/metadata";
import { getAllProjects } from "@/lib/mdx";
import ProjectCard from "@/components/projects/ProjectCard";
import PageTransition from "@/components/layout/PageTransition";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata = generatePageMetadata({
  title: "Projects",
  description:
    "Small AI tools I built to learn how they work, with notes on what each one taught me.",
});

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <PageTransition>
      <div className="pt-32 pb-24 md:pb-32">
        <div className="max-w-6xl mx-auto px-6">
          {/* Header */}
          <ScrollReveal>
            <div className="max-w-2xl mb-16 md:mb-20">
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-content-primary mb-4">
                Projects
              </h1>
              <p className="text-lg text-content-secondary leading-relaxed">
                Small tools I built to learn how AI works. Each page explains the
                problem, how it works and what I learned. Projects marked
                Archived no longer have a live demo.
              </p>
            </div>
          </ScrollReveal>

          {/* Project Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ScrollReveal key={project.slug} delay={index * 0.1}>
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>

          <p className="mt-16 text-sm text-content-tertiary">
            Looking for early experiments? See the{" "}
            <Link href="/lab" className="underline underline-offset-4 hover:text-content-primary">
              Lab
            </Link>
            .
          </p>

          {projects.length === 0 && (
            <p className="text-content-tertiary text-center py-20">
              Projects coming soon.
            </p>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
