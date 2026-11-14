"use client";

import React from "react";
import { Flame, Shield, Terminal } from "lucide-react";

interface KeyTakeawaysProps {
  category: string;
}

export function KeyTakeaways({ category }: KeyTakeawaysProps) {
  return (
    <div className="p-5 rounded-lg border border-primary/20 bg-primary/5 space-y-3">
      <div className="flex items-center gap-2 font-mono text-xs font-semibold text-primary uppercase tracking-wider">
        <Flame className="w-4 h-4 text-primary" />
        <span>Architectural TL;DR: 30-Second Summary</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
        <div className="p-3 rounded bg-surface-container/60 border border-outline-variant space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-on-surface">
            <Shield className="w-3.5 h-3.5 text-primary" />
            <span>Zero-Knowledge</span>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Keys are derived client-side via Argon2id; ciphertext never decryptable on host servers.
          </p>
        </div>

        <div className="p-3 rounded bg-surface-container/60 border border-outline-variant space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-on-surface">
            <Flame className="w-3.5 h-3.5 text-error" />
            <span>Atomic Purge</span>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Single-query atomic row locking ensures true burn-after-reading without race conditions.
          </p>
        </div>

        <div className="p-3 rounded bg-surface-container/60 border border-outline-variant space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-on-surface">
            <Terminal className="w-3.5 h-3.5 text-primary" />
            <span>Edge Raw Stream</span>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Direct /raw HTTP endpoints return UTF-8 plaintext with zero redirects or HTML bloat.
          </p>
        </div>
      </div>
    </div>
  );
}
