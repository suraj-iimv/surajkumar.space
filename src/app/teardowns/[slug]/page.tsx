import { notFound } from "next/navigation";
import { generatePageMetadata } from "@/lib/metadata";
import { teardowns, getTeardown } from "@/data/teardowns";
import PageTransition from "@/components/layout/PageTransition";
import TeardownClient from "./TeardownClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return teardowns.map((t) => ({ slug: t.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const data = getTeardown(slug);
  if (!data) return {};
  return generatePageMetadata({
    title: data.title,
    description: data.subtitle,
    type: "article",
  });
}

export default async function TeardownPage({ params }: PageProps) {
  const { slug } = await params;
  const data = getTeardown(slug);
  if (!data) notFound();

  return (
    <PageTransition>
      <TeardownClient data={data} />
    </PageTransition>
  );
}
