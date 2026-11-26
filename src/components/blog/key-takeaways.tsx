"use client";

import React from "react";
import { Terminal } from "lucide-react";

interface KeyTakeawaysProps {
  category: string;
  takeaways?: Array<{ title: string; detail: string }>;
}

export function KeyTakeaways({ category, takeaways }: KeyTakeawaysProps) {
  if (!takeaways || takeaways.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Article key takeaways"
      className="p-4 sm:p-5 rounded-lg border border-outline-variant bg-surface-container-lowest space-y-3"
    >
      <div className="flex items-center gap-2 font-mono text-xs font-semibold text-primary uppercase tracking-wider">
        <Terminal className="w-4 h-4 text-primary" aria-hidden="true" />
        <span>Key Takeaways — {category}</span>
      </div>

      <dl className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1 border-t border-outline-variant/60">
        {takeaways.map((item, idx) => (
          <div key={idx} className="pt-2 space-y-1">
            <dt className="text-xs font-mono font-semibold text-on-surface">
              {item.title}
            </dt>
            <dd className="text-xs text-on-surface-variant leading-relaxed">
              {item.detail}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
