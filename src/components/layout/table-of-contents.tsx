"use client";

import React, { useState, useEffect } from "react";

export interface TocItem {
  id: string;
  label: string;
  level?: number;
}

export interface TableOfContentsProps {
  items: TocItem[];
  title?: string;
}

export function TableOfContents({ items, title = "On This Page" }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id || "");

  useEffect(() => {
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0% -60% 0%",
        threshold: 0,
      }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
    }
  };

  if (!items.length) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="sticky top-20 p-space-md bg-surface-container-lowest border border-outline-variant rounded space-y-2 text-[12px] font-sans"
    >
      <div className="text-[11px] font-mono text-on-surface-variant font-medium uppercase tracking-wider">
        {title}
      </div>
      <ul className="space-y-1">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li
              key={item.id}
              style={{ paddingLeft: `${((item.level || 1) - 1) * 12}px` }}
            >
              <button
                type="button"
                onClick={() => scrollToId(item.id)}
                className={`text-left w-full py-1 px-2 rounded transition-all truncate block ${
                  isActive
                    ? "text-aurora font-semibold bg-aurora/10 border-l-2 border-aurora"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
                }`}
              >
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

