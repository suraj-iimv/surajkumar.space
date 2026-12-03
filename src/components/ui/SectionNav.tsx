"use client";

import { useEffect, useState } from "react";

export interface SectionItem {
  id: string;
  label: string;
}

interface Props {
  /** Fixed list of sections. If omitted, headings inside [data-toc-root] are used. */
  items?: SectionItem[];
  className?: string;
  title?: string;
}

/**
 * Sidebar "on this page" list that highlights the section currently being read.
 */
export default function SectionNav({ items, className = "", title = "On this page" }: Props) {
  const [found, setFound] = useState<SectionItem[]>([]);
  const [active, setActive] = useState<string>("");
  const list = items ?? found;
  const key = list.map((i) => i.id).join("|");

  // Collect headings from the page when no fixed list is given
  useEffect(() => {
    if (items) return;
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-toc-root] section[id], [data-toc-root] h2[id]")
    );
    queueMicrotask(() =>
      setFound(
        nodes.map((n) => ({
          id: n.id,
          label:
            (n.tagName === "SECTION" ? n.querySelector("h2")?.textContent : n.textContent)?.trim() ?? n.id,
        }))
      )
    );
  }, [items]);

  // Track which section is at the top of the viewport
  useEffect(() => {
    const ids = key ? key.split("|") : [];
    if (!ids.length) return;
    let raf = 0;
    const calc = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = ids[ids.length - 1];
      }
      setActive(current);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(calc);
    };
    raf = requestAnimationFrame(calc);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [key]);

  if (list.length < 3) return null;

  return (
    <nav aria-label={title} className={className}>
      <p className="text-xs uppercase tracking-[0.15em] text-content-tertiary mb-4">{title}</p>
      <ul className="space-y-1 border-l border-border">
        {list.map((it) => {
          const on = it.id === active;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={on ? "location" : undefined}
                className={`block -ml-px border-l-2 pl-4 py-1.5 text-sm leading-snug transition-colors duration-300 ${
                  on
                    ? "border-content-primary text-content-primary font-medium"
                    : "border-transparent text-content-tertiary hover:text-content-primary"
                }`}
              >
                {it.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
