"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, BookOpen, Copy, Check, Terminal } from "lucide-react";
import { SubHeaderBar } from "@/components/layout/sub-header-bar";
import { TableOfContents } from "@/components/layout/table-of-contents";
import { DOC_SECTIONS, DocSection } from "@/data/docs";
import { copyToClipboard } from "@/lib/utils";

export function DocsScreen() {
  const [selectedId, setSelectedId] = useState(DOC_SECTIONS[0].id);
  const [copied, setCopied] = useState(false);
  const activeSection = DOC_SECTIONS.find((s) => s.id === selectedId) || DOC_SECTIONS[0];

  const handleCopy = async () => {
    const ok = await copyToClipboard(activeSection.content);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <>
      <SubHeaderBar
        breadcrumbs={[{ label: "docs", href: "/docs" }, { label: activeSection.id }]}
        tag="REST & CLI"
        tagVariant="default"
      />

      <div className="w-full flex-1 flex flex-col md:flex-row max-w-[1720px] mx-auto min-h-screen">
        {/* Mobile Topic Selector (< md) */}
        <div className="md:hidden border-b border-outline-variant bg-surface-container-lowest p-3.5 space-y-1.5">
          <label htmlFor="mobile-doc-topic" className="block text-[11px] font-mono text-primary font-semibold uppercase tracking-wider">
            Documentation Section
          </label>
          <select
            id="mobile-doc-topic"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full bg-surface-container-low border border-outline-variant rounded px-3 py-2 font-sans text-sm text-on-surface focus:outline-none focus:border-primary min-h-[42px]"
          >
            {DOC_SECTIONS.map((sec) => (
              <option key={sec.id} value={sec.id}>
                [{sec.category}] {sec.title}
              </option>
            ))}
          </select>
        </div>

        {/* Left Navigation Sidebar (Desktop >= md) */}
        <aside className="hidden md:flex w-full md:w-64 lg:w-72 shrink-0 border-r border-outline-variant bg-surface-container-lowest flex-col">
          <div className="p-space-md border-b border-outline-variant">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 absolute left-2.5 text-secondary" />
              <input
                type="text"
                placeholder="Filter docs... (⌘K)"
                className="w-full bg-surface-container-low border border-outline-variant pl-8 pr-3 py-1 font-mono text-[12px] text-on-surface rounded focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <nav className="p-space-md space-y-space-md flex-1">
            {["GETTING STARTED", "CORE API", "CLI & SDKs"].map((cat) => {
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
                        <button
                          type="button"
                          onClick={() => setSelectedId(sec.id)}
                          className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-left transition-colors ${
                            selectedId === sec.id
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
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Center / Main Content Area */}
        <main className="flex-1 max-w-4xl p-space-md md:p-space-xl space-y-space-lg">
          <div className="border-b border-outline-variant pb-4">
            <span className="text-[12px] font-sans text-primary font-medium">
              {activeSection.category}
            </span>
            <h1 className="text-headline-lg font-bold text-on-surface tracking-tight mt-1">
              {activeSection.title}
            </h1>
            <p className="text-body-md text-on-surface-variant mt-2 leading-relaxed">
              {activeSection.summary}
            </p>
          </div>

          <div className="prose max-w-none text-on-surface space-y-4 leading-relaxed font-sans">
            <h2 className="text-headline-sm font-semibold text-on-surface">
              Technical Implementation & Examples
            </h2>
            <div className="p-4 bg-surface-container-low border border-outline-variant rounded font-mono text-[13px] leading-[22px] whitespace-pre-wrap">
              {activeSection.content}
            </div>
          </div>

          <div className="pt-4 border-t border-outline-variant flex items-center justify-between">
            <span className="text-[12px] font-sans text-on-surface-variant">Version 1.0 (REST & cURL)</span>
            <button
              onClick={handleCopy}
              className="text-primary text-[12px] font-sans flex items-center gap-1.5 hover:underline font-medium"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied" : "Copy section"}</span>
            </button>
          </div>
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
