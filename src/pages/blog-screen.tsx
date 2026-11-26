"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Rss, Search, ArrowRight } from "lucide-react";
import { SubHeaderBar } from "@/components/layout/sub-header-bar";
import { BLOG_ARTICLES } from "@/data/blog";

export function BlogScreen() {
  const [activeCategory, setActiveCategory] = useState("All Articles");
  const [search, setSearch] = useState("");

  const filtered = BLOG_ARTICLES.filter((a) => {
    if (activeCategory !== "All Articles" && a.category !== activeCategory) return false;
    if (search && !a.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const isDefaultView = activeCategory === "All Articles" && !search;
  const featured = isDefaultView ? (filtered.find((a) => a.featured) || filtered[0]) : null;
  const listArticles = featured ? filtered.filter((a) => a.slug !== featured.slug) : filtered;

  return (
    <>
      <SubHeaderBar
        breadcrumbs={[{ label: "blog", href: "/blog" }, { label: "engineering" }]}
        tag="Engineering"
        tagVariant="default"
      />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-space-lg md:px-margin-lg py-6 sm:py-space-xl flex-1">
        {/* Editorial Header */}
        <section className="mb-6 sm:mb-space-xl border-b border-outline-variant pb-4 sm:pb-space-lg">
          <div className="max-w-3xl space-y-2">
            <h1 className="text-2xl sm:text-3xl md:text-headline-lg font-bold text-on-surface tracking-tight">
              Engineering Blog
            </h1>
            <p className="text-sm sm:text-base md:text-body-lg text-on-surface-variant leading-relaxed">
              Technical articles on 96-bit entropy generation, zero-knowledge encryption, and high-throughput paste architectures.
            </p>
          </div>
        </section>

        {/* Filter and Category Toolbar */}
        <section className="mb-6 sm:mb-space-xl space-y-3 sm:space-y-space-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3 top-3 sm:top-2.5 text-outline" />
              <input
                type="text"
                placeholder="Search engineering articles... (/)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant pl-9 pr-3 py-2 sm:py-1.5 text-sm sm:text-body-sm rounded-lg sm:rounded text-on-surface focus:outline-none focus:border-primary transition-colors min-h-[40px] sm:min-h-0"
              />
            </div>
          </div>

          {/* Smooth Touch Scrolling Category Chips */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-2 border-b border-outline-variant font-mono text-xs sm:text-[11px] smooth-scroll touch-pan-x">
            {["All Articles", "Cryptography & Security", "Architecture & Edge", "Developer Tools"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 sm:px-2.5 sm:py-1 rounded-md sm:rounded transition-colors whitespace-nowrap min-h-[34px] sm:min-h-0 flex items-center ${
                  activeCategory === cat
                    ? "bg-on-surface text-surface-container-lowest font-semibold shadow-sm"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* 2-Pane Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-gutter-lg">
          {/* Left Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6 sm:space-y-space-xl">
            {/* Featured Article Card */}
            {featured && (
              <article className="border border-outline-variant bg-surface-container-lowest p-4 sm:p-space-lg md:p-space-xl relative rounded-lg shadow-sm hover:border-primary/40 transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-space-xs text-[11px] sm:text-[12px] font-sans text-on-surface-variant mb-space-sm border-b border-outline-variant pb-space-xs">
                  <div className="flex items-center space-x-2">
                    <span className="bg-primary-container text-on-primary px-2 py-0.5 font-medium text-[10px] sm:text-[11px] rounded">
                      Featured
                    </span>
                    <span>•</span>
                    <span>{featured.publishedAt}</span>
                    <span>•</span>
                    <span>{featured.readingTime}</span>
                  </div>
                  <div className="text-primary font-medium font-mono">{featured.author.handle}</div>
                </div>

                <h2 className="text-xl sm:text-2xl md:text-headline-md font-bold text-on-surface mb-2 sm:mb-space-sm hover:text-primary transition-colors leading-snug">
                  <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
                </h2>

                <p className="text-sm sm:text-base text-secondary mb-4 sm:mb-space-md leading-relaxed line-clamp-3 sm:line-clamp-none">
                  {featured.excerpt}
                </p>

                <Link
                  href={`/blog/${featured.slug}`}
                  className="font-mono text-primary text-xs sm:text-[12px] font-medium inline-flex items-center gap-1.5 hover:underline py-1"
                >
                  <span>Read full architectural specification</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </article>
            )}

            {/* Other Articles Feed */}
            <div className="space-y-3">
              <h2 className="text-xs sm:text-body-md font-mono uppercase tracking-wider text-primary font-bold">
                {isDefaultView ? "Engineering Dispatches" : `Articles (${listArticles.length})`}
              </h2>
              <div className="space-y-3 sm:space-y-4">
                {listArticles.map((article) => (
                  <article
                    key={article.slug}
                    className="border border-outline-variant bg-surface-container-lowest p-3.5 sm:p-space-md rounded-lg space-y-2 hover:border-primary/40 transition-colors"
                  >
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 font-mono text-[10px] sm:text-[11px] text-secondary">
                      <span className="px-1.5 py-0.5 bg-surface-container text-on-surface rounded font-semibold">
                        {article.category}
                      </span>
                      <span>•</span>
                      <span>{article.publishedAt}</span>
                      <span>•</span>
                      <span>{article.readingTime}</span>
                    </div>
                    <h3 className="text-base sm:text-lg md:text-headline-sm font-semibold text-on-surface hover:text-primary transition-colors leading-snug">
                      <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="text-xs sm:text-sm text-secondary leading-relaxed line-clamp-2">
                      {article.excerpt}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Topics & Changelog (4 cols) */}
          <aside className="lg:col-span-4 space-y-4 sm:space-y-space-lg">
            <div className="border border-outline-variant bg-surface-container-lowest p-4 sm:p-space-md rounded-lg space-y-3 shadow-sm">
              <h2 className="text-sm sm:text-headline-sm font-semibold text-on-surface">Core Infrastructure Topics</h2>
              <div className="flex flex-wrap gap-1.5 font-mono text-[10px] sm:text-[11px]">
                {["Zero-Knowledge", "PBKDF2-SHA256", "AES-256-GCM", "Curl Pipes", "Secret Scrubber", "Atomic Burn"].map((t) => (
                  <span key={t} className="px-2 py-1 bg-surface-container-low border border-outline-variant rounded">
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            <div className="border border-outline-variant bg-surface-container-lowest p-4 sm:p-space-md rounded-lg space-y-2 font-mono text-xs shadow-sm">
              <div className="font-semibold text-on-surface flex items-center gap-1.5 text-xs">
                <Rss className="w-4 h-4 text-primary shrink-0" />
                <span>RSS & ATOM FEED</span>
              </div>
              <p className="text-secondary font-sans text-xs leading-relaxed">
                Subscribe directly to raw RFC-compliant engineering updates in your favorite feed reader.
              </p>
              <div className="bg-surface-container-low p-2 rounded border border-outline-variant select-all text-[11px] break-all">
                https://ipasteit.bond/blog/feed.xml
              </div>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}

export default BlogScreen;
