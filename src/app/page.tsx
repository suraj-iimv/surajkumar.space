import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import FocusAreas from "@/components/home/FocusAreas";
import WritingPreview from "@/components/home/WritingPreview";
import ContactCTA from "@/components/home/ContactCTA";
import { getFeaturedProjects, getAllArticles } from "@/lib/mdx";

export default function Home() {
  const projects = getFeaturedProjects();
  const articles = getAllArticles();

  return (
    <>
      <Hero />
      <Intro />
      <FeaturedProjects projects={projects} />
      <FocusAreas />
      <WritingPreview articles={articles} />
      <ContactCTA />
    </>
  );
}
