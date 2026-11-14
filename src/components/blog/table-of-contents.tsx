"use client";

import React, { useEffect, useState, useMemo } from "react";
import { ChevronRight } from "lucide-react";

interface TableOfContentsProps {
  content: string;
  isMobileCollapsible?: boolean;
}

interface TocItem {
  id: string;
  title: string;
}

export function TableOfContents({ content, isMobileCollapsible = false }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("");

  // Extract all H2 headings from content with memoization
  const items: TocItem[] = useMemo(() => {
    return content
      .split("\n")
      .filter((line) => line.trim().startsWith("## "))
      .map((line) => {
        const title = line.replace("## ", "").trim();
        const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        return { id, title };
      });
  }, [content]);

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }
    if (items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-80px 0% -60% 0%" }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  // Mobile Collapsible View (< lg)
  if (isMobileCollapsible) {
    return (
      <details className="group rounded-lg border border-outline-variant bg-surface-container-lowest p-3 transition-all shadow-sm">
        <summary className="flex items-center justify-between cursor-pointer list-none font-mono text-xs font-semibold text-on-surface">
          <div className="flex items-center gap-2">
            <span className="text-primary font-bold">#</span>
            <span>Jump to Section ({items.length} topics)</span>
          </div>
          <ChevronRight className="w-4 h-4 text-outline transition-transform duration-200 group-open:rotate-90" />
        </summary>
        <ul className="mt-3 pt-2.5 border-t border-outline-variant/60 space-y-1.5 text-xs font-sans max-h-64 overflow-y-auto smooth-scroll">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`flex items-center gap-2 py-1.5 px-2 rounded transition-colors ${
                    isActive
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                  }`}
                >
                  <ChevronRight
                    className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                      isActive ? "text-primary translate-x-0.5" : "text-outline"
                    }`}
                  />
                  <span className="truncate">{item.title}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </details>
    );
  }

  // Desktop Sticky Sidebar View (>= lg)
  return (
    <nav className="p-4 rounded-lg border border-outline-variant bg-surface-container-lowest space-y-3">
      <div className="flex items-center gap-2 pb-2 border-b border-outline-variant font-mono text-xs uppercase tracking-wider text-on-surface font-semibold">
        <span>Contents</span>
      </div>
      <ul className="space-y-1.5 text-xs font-sans">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`flex items-center gap-1.5 py-1 px-2 rounded transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                }`}
              >
                <ChevronRight
                  className={`w-3.5 h-3.5 transition-transform ${
                    isActive ? "text-primary translate-x-0.5" : "text-outline"
                  }`}
                />
                <span className="truncate">{item.title}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
