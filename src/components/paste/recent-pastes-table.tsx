"use client";

import React from "react";
import Link from "next/link";
import { Terminal, ArrowRight, FileText } from "lucide-react";
import { ExploreResult } from "@/data/explore";
import { formatDateRel } from "@/lib/utils";

export interface RecentPastesTableProps {
  pastes: ExploreResult["pastes"];
}

export function RecentPastesTable({ pastes }: RecentPastesTableProps) {
  if (pastes.length === 0) {
    return null;
  }

  return (
    <section className="mt-space-lg border border-outline-variant rounded bg-surface-container-lowest overflow-hidden">
      <div className="p-space-md bg-surface-container-low border-b border-outline-variant flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-primary" />
          <h2 className="text-headline-sm font-semibold text-on-surface">Recent Public Pastes</h2>
        </div>
        <Link
          href="/explore"
          className="text-[12px] text-primary hover:underline flex items-center gap-1 font-medium"
        >
          <span>Explore all</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Mobile Card List (< sm) */}
      <div className="sm:hidden divide-y divide-outline-variant">
        {pastes.map((p) => (
          <div key={p.slug} className="p-3 space-y-1.5 hover:bg-surface-container-low transition-colors">
            <div className="flex items-start justify-between gap-2">
              <Link
                href={`/p/${p.slug}`}
                rel="ugc nofollow"
                className="font-medium text-xs text-on-surface hover:text-primary hover:underline flex items-center gap-1.5 min-w-0"
              >
                <FileText className="w-3.5 h-3.5 text-outline shrink-0" />
                <span className="truncate">{p.title}</span>
              </Link>
              <span className="px-1.5 py-0.2 rounded border border-outline-variant text-[10px] bg-surface font-mono shrink-0">
                {p.syntax}
              </span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-secondary font-mono">
              <span>{formatDateRel(p.createdAt)}</span>
              <span className="text-primary font-medium">/p/{p.slug}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table (>= sm) */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-left border-collapse text-[12px]">
          <thead>
            <tr className="border-b border-outline-variant bg-surface-container text-on-surface-variant text-[11px] font-medium font-sans">
              <th className="py-2.5 px-space-md">Title</th>
              <th className="py-2.5 px-space-md">Language</th>
              <th className="py-2.5 px-space-md">Created</th>
              <th className="py-2.5 px-space-md">Views</th>
              <th className="py-2.5 px-space-md text-right">Direct Link</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {pastes.map((p) => (
              <tr key={p.slug} className="hover:bg-surface-container-low transition-colors">
                <td className="py-2.5 px-space-md font-medium text-on-surface flex items-center gap-1.5 font-sans">
                  <FileText className="w-3.5 h-3.5 text-outline shrink-0" />
                  <Link href={`/p/${p.slug}`} rel="ugc nofollow" className="hover:text-primary hover:underline truncate max-w-[200px] md:max-w-none inline-block">
                    {p.title}
                  </Link>
                </td>
                <td className="py-2.5 px-space-md text-on-surface-variant">
                  <span className="px-1.5 py-0.5 rounded border border-outline-variant text-[11px] bg-surface font-mono">
                    {p.syntax}
                  </span>
                </td>
                <td className="py-2.5 px-space-md text-on-surface-variant font-sans">{formatDateRel(p.createdAt)}</td>
                <td className="py-2.5 px-space-md text-on-surface-variant font-mono tabular-nums">{p.viewCount} views</td>
                <td className="py-2.5 px-space-md text-right font-mono">
                  <Link href={`/p/${p.slug}`} rel="ugc nofollow" className="text-primary hover:underline text-[11px]">
                    /p/{p.slug}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
