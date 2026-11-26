"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, FileText, Copy, Check, Terminal } from "lucide-react";
import { SubHeaderBar } from "@/components/layout/sub-header-bar";
import { Button } from "@/components/ui/button";
import { BlogArticle, BLOG_ARTICLES } from "@/data/blog";
import { ArticleHeader } from "@/components/blog/article-header";
import { KeyTakeaways } from "@/components/blog/key-takeaways";
import { MarkdownContent } from "@/components/blog/markdown-content";
import { TableOfContents } from "@/components/blog/table-of-contents";
import { AuthorBioCard } from "@/components/blog/author-bio-card";
import { copyToClipboard } from "@/lib/utils";

interface BlogArticleScreenProps {
  article?: BlogArticle;
}

export function BlogArticleScreen({ article = BLOG_ARTICLES[0] }: BlogArticleScreenProps) {
  const [feedbackGiven, setFeedbackGiven] = useState<boolean>(false);
  const [copiedSnippet, setCopiedSnippet] = useState<boolean>(false);

  // Find other related articles
  const otherArticles = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  const handleCopyQuickCurl = async () => {
    const ok = await copyToClipboard("cat main.py | curl -s --data-binary @- https://ipasteit.bond/api/pastes");
    if (ok) {
      setCopiedSnippet(true);
      setTimeout(() => setCopiedSnippet(false), 2000);
    }
  };

  const hasInlineFaqHeading = /##\s+Frequently Asked Questions/i.test(article.content);
  const visibleFaqs = !hasInlineFaqHeading && article.faqs && article.faqs.length > 0 ? article.faqs : [];

  return (
    <>
      <SubHeaderBar
        breadcrumbs={[
          { label: "blog", href: "/blog" },
          { label: article.category.toLowerCase(), href: "/blog" },
          { label: article.slug },
        ]}
        tag={article.category}
        tagVariant="success"
      />

      <main className="w-full max-w-[1360px] mx-auto px-4 sm:px-space-lg md:px-margin-lg py-6 sm:py-space-xl flex-1 space-y-6 sm:space-y-space-xl">
        {/* Editorial Article Header */}
        <ArticleHeader article={article} />

        {/* Article-Specific Key Takeaways */}
        <KeyTakeaways category={article.category} takeaways={article.keyTakeaways} />

        {/* Mobile Collapsible Table of Contents (< lg) */}
        <div className="block lg:hidden">
          <TableOfContents content={article.content} isMobileCollapsible />
        </div>

        {/* 2-Column Responsive Reader Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Main Article Reading Column (8 cols) */}
          <article className="lg:col-span-8 space-y-8 min-w-0">
            {/* Rich Markdown Parser & Syntax Renderer */}
            <MarkdownContent content={article.content} />

            {/* Visible Q&A Section for Schema Parity & AEO */}
            {visibleFaqs.length > 0 && (
              <section className="pt-6 border-t border-outline-variant space-y-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-on-surface tracking-tight">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {visibleFaqs.map((faq, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-lg border border-outline-variant bg-surface-container-lowest space-y-1.5"
                    >
                      <h3 className="text-sm sm:text-base font-bold text-on-surface">
                        {faq.question}
                      </h3>
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Reader Feedback & Helpful Bar */}
            <div className="p-4 rounded-lg border border-outline-variant bg-surface-container flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
              <span className="text-on-surface-variant text-center sm:text-left">
                Was this architectural breakdown helpful?
              </span>
              <div className="flex items-center gap-2">
                {feedbackGiven ? (
                  <span className="text-primary font-semibold">Thank you for your feedback!</span>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setFeedbackGiven(true)}
                      className="px-3 py-1.5 rounded bg-surface-container-high hover:bg-outline-variant text-on-surface transition-colors"
                    >
                      Yes, clear & detailed
                    </button>
                    <button
                      type="button"
                      onClick={() => setFeedbackGiven(true)}
                      className="px-3 py-1.5 rounded bg-surface-container-high hover:bg-outline-variant text-on-surface-variant transition-colors"
                    >
                      Needs more code
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Author Profile Card */}
            <AuthorBioCard author={article.author} />

            {/* Related Technical Articles */}
            {otherArticles.length > 0 && (
              <section className="pt-6 border-t border-outline-variant space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-mono uppercase tracking-wider text-on-surface font-semibold">
                    Related Engineering Guides
                  </h3>
                  <Link href="/blog" className="text-xs font-mono text-primary hover:underline">
                    View all posts →
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {otherArticles.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/blog/${rel.slug}`}
                      className="group p-4 rounded-lg border border-outline-variant bg-surface-container-lowest hover:border-primary/50 transition-colors space-y-2"
                    >
                      <div className="text-[11px] font-mono text-primary">{rel.category}</div>
                      <h4 className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                        {rel.title}
                      </h4>
                      <p className="text-xs text-on-surface-variant line-clamp-2">
                        {rel.excerpt}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </article>

          {/* Sticky Reader Sidebar (4 cols) */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Table of Contents Navigation */}
            <TableOfContents content={article.content} />

            {/* Terminal CLI Quickstart Card */}
            <div className="p-4 rounded-lg border border-outline-variant bg-surface-container-lowest space-y-3 font-mono">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-on-surface font-semibold">
                  <Terminal className="w-3.5 h-3.5 text-primary" />
                  <span>Terminal Pipe</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyQuickCurl}
                  className="text-primary hover:underline text-[11px] flex items-center gap-1"
                >
                  {copiedSnippet ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedSnippet ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="p-2.5 rounded bg-surface-container text-[11px] text-on-surface overflow-x-auto whitespace-pre">
                <code>cat main.py | curl -s --data-binary @- https://ipasteit.bond/api/pastes</code>
              </div>
              <p className="text-[11px] font-sans text-on-surface-variant">
                Direct stdin curl piping without accounts or CAPTCHA walls.
              </p>
            </div>

            {/* Utilitarian CTA Box */}
            <div className="p-5 rounded-lg border border-primary/30 bg-primary/5 space-y-3">
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold tracking-wider text-primary uppercase">
                  Zero Friction Utility
                </span>
                <h4 className="text-sm font-bold text-on-surface">
                  Share Encrypted Code in 1 Second
                </h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Experience client-side WebCrypto encryption and atomic burn-after-reading.
                </p>
              </div>

              <Link href="/" className="block">
                <Button variant="primary" className="w-full gap-2 font-mono text-xs">
                  <FileText className="w-4 h-4" />
                  <span>Open IPasteIt Editor</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}

export default BlogArticleScreen;
