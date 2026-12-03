import ScrollReveal from "@/components/ui/ScrollReveal";

interface Props {
  id: string;
  number: number;
  title: string;
  children: React.ReactNode;
}

export default function TeardownSection({ id, number, title, children }: Props) {
  return (
    <section id={id} className="scroll-mt-28 mb-20 md:mb-28">
      <ScrollReveal>
        <p className="text-xs font-mono text-content-tertiary mb-2">
          {String(number).padStart(2, "0")}
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-content-primary mb-8">
          {title}
        </h2>
      </ScrollReveal>
      <ScrollReveal>{children}</ScrollReveal>
    </section>
  );
}
