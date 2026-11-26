"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { BlogArticle } from "@/data/blog";

interface AuthorBioCardProps {
  author: BlogArticle["author"];
}

export function AuthorBioCard({ author }: AuthorBioCardProps) {
  const initials = author.handle.replace("@", "").slice(0, 2).toUpperCase();

  return (
    <div className="p-5 rounded-lg border border-outline-variant bg-surface-container-lowest space-y-4">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg bg-surface-container-high border border-outline-variant flex items-center justify-center font-mono text-base font-bold text-primary shrink-0 shadow-sm">
          {initials}
        </div>

        <div className="flex-1 min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-bold text-on-surface truncate">
              {author.name}
            </h3>
            <span className="font-mono text-xs text-primary">{author.handle}</span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-aurora/10 text-primary border border-aurora/20 text-[10px] font-mono">
              <ShieldCheck className="w-3 h-3" />
              <span>IPasteIt Maintainer</span>
            </span>
          </div>

          <p className="text-xs font-mono text-on-surface-variant">
            {author.role} • IPasteIt Engineering
          </p>

          <p className="text-xs text-on-surface-variant leading-relaxed pt-1">
            {author.bio ||
              "Builds IPasteIt's browser WebCrypto AES-256-GCM encryption layer, terminal curl APIs, and ephemeral paste lifecycle."}
          </p>
        </div>
      </div>

      <div className="pt-3 border-t border-outline-variant flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-on-surface-variant">
        <Link href="/security" className="text-primary hover:underline">
          Read Security Architecture →
        </Link>
        <Link href="/about" className="inline-flex items-center gap-1 text-on-surface hover:text-primary">
          <span>About the Engineering Team</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}
