"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/cn";
import type { LegalSection } from "@/types";

interface TableOfContentsProps {
  sections: LegalSection[];
}

export function TableOfContents({ sections }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-100px 0px -65% 0px" }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav
      aria-label="Table of Content"
      className="w-full min-w-0 rounded-[16px] border border-neutral-200/80 bg-white p-4 shadow-xs lg:sticky lg:top-8"
    >
      <p className="pb-2.5 text-[11px] font-medium uppercase tracking-wider text-neutral-400">
        Table of Content
      </p>
      <ul className="space-y-1 pr-1 lg:max-h-[75vh] lg:overflow-y-auto">
        {sections.map((section) => {
          const isActive = activeId === section.id;
          return (
            <li key={section.id} className="min-w-0">
              <a
                href={`#${section.id}`}
                className={cn(
                  "flex min-w-0 items-baseline gap-1.5 rounded-[8px] px-2.5 py-1.5 text-xs leading-snug transition-colors",
                  isActive
                    ? "bg-neutral-100 font-medium text-neutral-900"
                    : "text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900"
                )}
              >
                <span className="shrink-0 text-[11px] text-neutral-400">
                  {section.number}.
                </span>
                <span className="min-w-0 flex-1 truncate">{section.title}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
