"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, FileText, ChevronLeft, ChevronRight } from "lucide-react";
import { SubHeaderBar } from "@/components/layout/sub-header-bar";
import { queryPublicPastes, ExploreResult } from "@/data/explore";
import { SUPPORTED_LANGUAGES } from "@/lib/languages";
import { formatDateRel, formatBytes } from "@/lib/utils";

export interface ExploreScreenProps {
  initialResult?: ExploreResult;
  initialQuery?: string;
  initialLanguage?: string;
  initialSort?: "recent" | "views" | "forks" | "size";
}

export function ExploreScreen({
  initialResult,
  initialQuery = "",
  initialLanguage = "all",
  initialSort = "recent",
}: ExploreScreenProps = {}) {
  const [query, setQuery] = useState(initialQuery);
  const [language, setLanguage] = useState(initialLanguage);
  const [sort, setSort] = useState<"recent" | "views" | "forks" | "size">(initialSort);
  const [page, setPage] = useState(initialResult?.page || 1);
  const [result, setResult] = useState<ExploreResult>(
    initialResult || {
      pastes: [],
      total: 0,
      page: 1,
      totalPages: 1,
    }
  );
  const [loading, setLoading] = useState(false);
  const isFirstRender = React.useRef(Boolean(initialResult));

  const fetchPastes = async () => {
    setLoading(true);
    const data = await queryPublicPastes({
      query,
      language: language === "all" ? undefined : language,
      sort,
      page,
      limit: 10,
    });
    setResult(data);
    setLoading(false);
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("focus") === "1") {
        document.getElementById("explore-search-input")?.focus();
      }
    }
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    fetchPastes();
  }, [query, language, sort, page]);

  return (
    <>
      <SubHeaderBar
        breadcrumbs={[{ label: "pastes", href: "/" }, { label: "explore" }]}
        tag="Public Stream"
        tagVariant="success"
      />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-space-lg md:px-margin-lg py-space-xl">
        <div className="mb-space-lg">
          <h1 className="text-headline-lg font-bold text-on-surface tracking-tight">
            Explore Public Pastes
          </h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            Discover, inspect, and fork open-source snippets, configuration files, and community scripts shared publicly.
          </p>
        </div>

        {/* Search & Filter Controls Matrix */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded p-space-md mb-space-lg space-y-space-md">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-space-sm">
            {/* Search Input */}
            <div className="md:col-span-6 relative">
              <label htmlFor="explore-search-input" className="sr-only">
                Filter public pastes
              </label>
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-outline">
                <Search className="w-4 h-4" />
              </span>
              <input
                id="explore-search-input"
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Filter by title, slug, or keyword... (/)"
                className="w-full pl-9 pr-8 py-1.5 bg-surface-container-lowest border border-outline-variant rounded text-base md:text-body-md text-on-surface placeholder:text-outline focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
              />
            </div>

            {/* Language Selector */}
            <div className="md:col-span-3">
              <label htmlFor="explore-language-select" className="sr-only">Filter by language</label>
              <select
                id="explore-language-select"
                value={language}
                onChange={(e) => {
                  setLanguage(e.target.value);
                  setPage(1);
                }}
                className="w-full px-2.5 py-1.5 min-h-[44px] md:min-h-[36px] bg-surface-container-lowest border border-outline-variant rounded text-base md:text-body-sm text-on-surface focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <option value="all">All Languages</option>
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Select */}
            <div className="md:col-span-3">
              <label htmlFor="explore-sort-select" className="sr-only">Sort public pastes</label>
              <select
                id="explore-sort-select"
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as any);
                  setPage(1);
                }}
                className="w-full px-2.5 py-1.5 min-h-[44px] md:min-h-[36px] bg-surface-container-lowest border border-outline-variant rounded text-base md:text-body-sm text-on-surface focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <option value="recent">Sort: Most Recent</option>
                <option value="views">Sort: Most Viewed</option>
                <option value="size">Sort: Largest Size</option>
              </select>
            </div>
          </div>

          {/* Quick Syntax Pill Tags */}
          <div className="pt-space-xs border-t border-outline-variant flex items-center gap-1.5 overflow-x-auto font-mono text-[11px] smooth-scroll touch-pan-x pb-1">
            {["all", "typescript", "python", "go", "rust", "sql", "bash", "json", "yaml"].map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => {
                  setLanguage(l);
                  setPage(1);
                }}
                className={`px-2.5 py-1 rounded capitalize transition-colors whitespace-nowrap min-h-[30px] flex items-center ${language === l
                    ? "bg-primary-container text-on-primary font-semibold shadow-sm"
                    : "bg-surface-container-low hover:bg-surface-container border border-outline-variant text-on-surface"
                  }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        {/* Public Pastes Stream */}
        <section className="border border-outline-variant rounded bg-surface-container-lowest overflow-hidden">
          {/* Mobile Card View (< md) */}
          <div className="md:hidden divide-y divide-outline-variant">
            {result.pastes.map((p) => (
              <div key={p.slug} className="p-3.5 space-y-2 hover:bg-surface-container-low transition-colors">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    href={`/p/${p.slug}`}
                    rel="ugc nofollow"
                    className="font-medium text-sm text-on-surface hover:text-primary hover:underline flex items-center gap-1.5 min-w-0"
                  >
                    <FileText className="w-4 h-4 text-outline shrink-0" />
                    <span className="truncate">{p.title}</span>
                  </Link>
                  <span className="px-1.5 py-0.5 rounded border border-outline-variant text-[10px] bg-surface font-mono shrink-0">
                    {p.syntax}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-on-surface-variant font-mono">
                  <div className="flex items-center gap-2 text-secondary">
                    <span>{formatBytes(p.byteSize)}</span>
                    <span>•</span>
                    <span>{formatDateRel(p.createdAt)}</span>
                  </div>
                  <span className="text-primary font-medium">
                    /p/{p.slug}
                  </span>
                </div>
              </div>
            ))}
            {result.pastes.length === 0 && (
              <div className="text-center py-8 text-outline text-sm">
                {loading ? "Loading stream..." : "No matching public pastes discovered."}
              </div>
            )}
          </div>

          {/* Desktop Table View (>= md) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse text-[12px]">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container text-on-surface-variant text-[11px] font-medium font-sans">
                  <th className="py-2.5 px-space-md">Title</th>
                  <th className="py-2.5 px-space-md">Language</th>
                  <th className="py-2.5 px-space-md">Author</th>
                  <th className="py-2.5 px-space-md">Size</th>
                  <th className="py-2.5 px-space-md">Created</th>
                  <th className="py-2.5 px-space-md">Views</th>
                  <th className="py-2.5 px-space-md text-right">Quick Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {result.pastes.map((p) => (
                  <tr key={p.slug} className="hover:bg-surface-container-low transition-colors">
                    <td className="py-2.5 px-space-md font-medium text-on-surface flex items-center gap-1.5 font-sans">
                      <FileText className="w-3.5 h-3.5 text-outline shrink-0" />
                      <Link href={`/p/${p.slug}`} rel="ugc nofollow" className="hover:text-primary hover:underline">
                        {p.title}
                      </Link>
                    </td>
                    <td className="py-2.5 px-space-md text-on-surface-variant font-mono">
                      <span className="px-1.5 py-0.5 rounded border border-outline-variant text-[11px] bg-surface">
                        {p.syntax}
                      </span>
                    </td>
                    <td className="py-2.5 px-space-md text-on-surface font-sans">{p.author}</td>
                    <td className="py-2.5 px-space-md text-on-surface-variant font-sans">{formatBytes(p.byteSize)}</td>
                    <td className="py-2.5 px-space-md text-on-surface-variant font-sans">{formatDateRel(p.createdAt)}</td>
                    <td className="py-2.5 px-space-md text-on-surface-variant font-mono tabular-nums">{p.viewCount} views</td>
                    <td className="py-2.5 px-space-md text-right font-mono">
                      <Link href={`/p/${p.slug}`} rel="ugc nofollow" className="text-primary hover:underline text-[11px]">
                        /p/{p.slug}
                      </Link>
                    </td>
                  </tr>
                ))}
                {result.pastes.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center py-8 text-outline">
                      {loading ? "Loading stream..." : "No matching public pastes discovered."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-3 bg-surface-container-low border-t border-outline-variant flex items-center justify-between text-body-sm">
            <span className="text-outline font-mono text-[11px]">
              Page {result.page} of {result.totalPages} ({result.total} total)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
                className="min-w-[44px] min-h-[44px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center rounded border border-outline-variant disabled:opacity-40 hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={page >= result.totalPages}
                onClick={() => setPage((p) => p + 1)}
                aria-label="Next page"
                className="min-w-[44px] min-h-[44px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center rounded border border-outline-variant disabled:opacity-40 hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default ExploreScreen;
