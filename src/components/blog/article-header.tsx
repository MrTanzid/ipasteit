"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Share2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BlogArticle } from "@/data/blog";
import { copyToClipboard } from "@/lib/utils";

interface ArticleHeaderProps {
  article: BlogArticle;
}

export function ArticleHeader({ article }: ArticleHeaderProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (typeof window !== "undefined") {
      const ok = await copyToClipboard(window.location.href);
      if (ok) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  const initials = article.author.handle.replace("@", "").slice(0, 2).toUpperCase();

  return (
    <header className="space-y-6 border-b border-outline-variant pb-space-lg">
      {/* Top back navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-on-surface-variant hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>cd .. /blog</span>
        </Link>

        <Button
          variant="secondary"
          size="sm"
          onClick={handleShare}
          className="h-8 gap-1.5 font-mono text-xs"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-primary" />
              <span className="text-primary">Copied URL</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </>
          )}
        </Button>
      </div>

      {/* Meta tags line */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-on-surface-variant">
        <span className="px-2.5 py-0.5 rounded bg-surface-container border border-outline-variant text-on-surface font-semibold text-[11px]">
          {article.category}
        </span>
        <span>•</span>
        <span>{article.publishedAt}</span>
        <span>•</span>
        <span className="inline-flex items-center gap-1">
          <Clock className="w-3 h-3 text-outline" />
          <span>{article.readingTime}</span>
        </span>
      </div>

      {/* Main Title */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-on-surface tracking-tight leading-[1.2] break-words">
        {article.title}
      </h1>

      {/* Subtitle / Excerpt */}
      <p className="text-sm sm:text-base md:text-lg text-on-surface-variant font-normal leading-relaxed">
        {article.excerpt}
      </p>

      {/* Author Bar */}
      <div className="flex items-center gap-3 pt-2">
        <div className="w-9 h-9 rounded-md bg-surface-container-high border border-outline-variant flex items-center justify-center font-mono text-xs font-bold text-primary shrink-0">
          {initials}
        </div>
        <div className="text-xs space-y-0.5">
          <div className="font-semibold text-on-surface">
            {article.author.name}{" "}
            <span className="font-mono text-primary font-normal">
              {article.author.handle}
            </span>
          </div>
          <div className="text-outline font-mono">{article.author.role}</div>
        </div>
      </div>
    </header>
  );
}
