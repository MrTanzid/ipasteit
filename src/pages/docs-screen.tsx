"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Copy, Check } from "lucide-react";
import { SubHeaderBar } from "@/components/layout/sub-header-bar";
import { TableOfContents } from "@/components/layout/table-of-contents";
import { DOC_SECTIONS } from "@/data/docs";
import { copyToClipboard } from "@/lib/utils";
import { MarkdownContent } from "@/components/blog/markdown-content";

export interface DocsScreenProps {
  initialSectionId?: string;
}

export function DocsScreen({ initialSectionId }: DocsScreenProps = {}) {
  const [search, setSearch] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeSection =
    DOC_SECTIONS.find((s) => s.id === initialSectionId) || null;

  const visibleSections = activeSection
    ? [activeSection]
    : DOC_SECTIONS.filter(
        (s) =>
          !search.trim() ||
          s.title.toLowerCase().includes(search.toLowerCase()) ||
          s.summary.toLowerCase().includes(search.toLowerCase())
      );

  const handleCopy = async (id: string, content: string) => {
    const ok = await copyToClipboard(content);
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <>
      <SubHeaderBar
        breadcrumbs={
          activeSection
            ? [
                { label: "docs", href: "/docs" },
                { label: activeSection.id },
              ]
            : [{ label: "docs", href: "/docs" }, { label: "all" }]
        }
        tag="REST & CLI"
        tagVariant="default"
      />

      <div className="w-full flex-1 flex flex-col md:flex-row max-w-[1720px] mx-auto min-h-screen">
        {/* Mobile Topic Links (< md) */}
        <div className="md:hidden border-b border-outline-variant bg-surface-container-lowest p-3.5 flex flex-wrap gap-1.5">
          <Link
            href="/docs"
            className={`px-2.5 py-1 rounded text-xs font-mono border ${
              !activeSection
                ? "bg-primary text-on-primary border-primary"
                : "bg-surface-container-low border-outline-variant text-on-surface"
            }`}
          >
            All Docs
          </Link>
          {DOC_SECTIONS.map((sec) => (
            <Link
              key={sec.id}
              href={`/docs/${sec.id}`}
              className={`px-2.5 py-1 rounded text-xs font-mono border ${
                activeSection?.id === sec.id
                  ? "bg-primary text-on-primary border-primary"
                  : "bg-surface-container-low border-outline-variant text-on-surface"
              }`}
            >
              {sec.title}
            </Link>
          ))}
        </div>

        {/* Left Navigation Sidebar (Desktop >= md) */}
        <aside className="hidden md:flex w-full md:w-64 lg:w-72 shrink-0 border-r border-outline-variant bg-surface-container-lowest flex-col">
          <div className="p-space-md border-b border-outline-variant">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 absolute left-2.5 text-secondary" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter docs..."
                className="w-full bg-surface-container-low border border-outline-variant pl-8 pr-3 py-1 font-mono text-[12px] text-on-surface rounded focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <nav className="p-space-md space-y-space-md flex-1">
            <div>
              <Link
                href="/docs"
                className={`block px-2 py-1.5 rounded text-body-sm font-medium ${
                  !activeSection
                    ? "bg-surface-container-high text-primary font-semibold border-l-2 border-primary"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
                }`}
              >
                Complete Reference
              </Link>
            </div>

            {["GETTING STARTED", "CORE API", "SECURITY"].map((cat) => {
              const items = DOC_SECTIONS.filter((s) => s.category === cat);
              if (items.length === 0) return null;
              return (
                <div key={cat}>
                  <div className="font-mono text-secondary uppercase tracking-wider mb-space-xs px-2 text-[11px] font-semibold">
                    {cat}
                  </div>
                  <ul className="space-y-0.5 text-body-sm">
                    {items.map((sec) => (
                      <li key={sec.id}>
                        <Link
                          href={`/docs/${sec.id}`}
                          className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-left transition-colors ${
                            activeSection?.id === sec.id
                              ? "bg-surface-container-high text-primary font-semibold border-l-2 border-primary"
                              : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
                          }`}
                        >
                          <span>{sec.title}</span>
                          {sec.badge && (
                            <span className="font-mono text-[9px] px-1 bg-surface-container-high text-primary font-semibold rounded">
                              {sec.badge}
                            </span>
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Main Content Area — Renders full visible documentation for crawlers & users */}
        <main className="flex-1 max-w-4xl p-space-md md:p-space-xl space-y-10">
          {!activeSection && (
            <div className="border-b border-outline-variant pb-5">
              <h1 className="text-headline-lg font-bold text-on-surface tracking-tight">
                IPasteIt Developer Documentation & REST / cURL API
              </h1>
              <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
                Complete technical reference for anonymous paste creation, 1-line curl piping, raw plaintext streaming, client-side AES-256-GCM encryption, and atomic burn-after-reading.
              </p>
            </div>
          )}

          {visibleSections.map((section) => (
            <section key={section.id} id={section.id} className="space-y-4 pb-8 border-b border-outline-variant last:border-b-0">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono text-primary font-semibold uppercase tracking-wider">
                    {section.category}
                  </span>
                  {activeSection ? (
                    <h1 className="text-headline-lg font-bold text-on-surface tracking-tight mt-1">
                      {section.title}
                    </h1>
                  ) : (
                    <h2 className="text-2xl font-bold text-on-surface tracking-tight mt-1">
                      <Link href={`/docs/${section.id}`} className="hover:text-primary transition-colors">
                        {section.title}
                      </Link>
                    </h2>
                  )}
                  <p className="text-body-md text-on-surface-variant mt-1.5 leading-relaxed">
                    {section.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(section.id, section.content)}
                  className="text-primary text-[12px] font-mono flex items-center gap-1.5 hover:underline font-medium shrink-0 mt-1"
                >
                  {copiedId === section.id ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedId === section.id ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <MarkdownContent content={section.content} />
            </section>
          ))}
        </main>

        {/* Right Sticky Table of Contents */}
        <aside className="hidden xl:block w-64 shrink-0 p-space-md">
          <TableOfContents
            title="Doc Topics"
            items={DOC_SECTIONS.map((sec) => ({
              id: sec.id,
              label: sec.title,
            }))}
          />
        </aside>
      </div>
    </>
  );
}

export default DocsScreen;
