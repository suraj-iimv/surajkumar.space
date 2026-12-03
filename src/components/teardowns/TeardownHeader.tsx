import type { Teardown } from "@/data/teardowns/types";
import { formatDate } from "@/lib/utils";

export default function TeardownHeader({ data }: { data: Teardown }) {
  return (
    <header className="mb-16 md:mb-20">
      <p className="text-xs uppercase tracking-[0.2em] text-content-tertiary mb-6">
        Teardown · {data.period.split(" (")[0]}
      </p>
      <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-content-primary mb-6 leading-[1.1]">
        {data.title}
      </h1>
      <p className="text-lg text-content-secondary leading-relaxed max-w-2xl">
        {data.subtitle}
      </p>
      <p className="mt-6 text-sm text-content-tertiary">
        {data.period} · Data as of{" "}
        <time dateTime={data.asOf}>{formatDate(data.asOf)}</time> ·{" "}
        <a
          href="#sources"
          className="underline underline-offset-4 hover:text-content-primary transition-colors"
        >
          Sources
        </a>
      </p>
    </header>
  );
}
