export interface TocItem { id: string; label: string }

export default function TeardownToc({ items }: { items: TocItem[] }) {
  return (
    <nav aria-label="On this page" className="hidden xl:block sticky top-32 self-start">
      <p className="text-xs uppercase tracking-[0.15em] text-content-tertiary mb-4">On this page</p>
      <ul className="space-y-2.5 text-sm">
        {items.map((it) => (
          <li key={it.id}>
            <a href={`#${it.id}`} className="text-content-tertiary hover:text-content-primary transition-colors duration-300">
              {it.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
