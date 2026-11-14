"use client";

import React, { useState } from "react";
import { AlertTriangle, Key, Eye, EyeOff, Copy, Check } from "lucide-react";
import { Button } from "../ui/button";
import { copyToClipboard } from "@/lib/utils";

export interface ManagementTokenBannerProps {
  token: string;
}

export function ManagementTokenBanner({ token }: ManagementTokenBannerProps) {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(token);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="border border-error/40 bg-surface-container-lowest rounded p-space-md md:p-space-lg mb-space-lg relative overflow-hidden">
      {/* Top edge accent rule in error red */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-error" />

      <div className="flex items-start justify-between gap-space-sm mb-space-sm">
        <div className="flex items-center space-x-space-xs">
          <AlertTriangle className="w-5 h-5 text-error shrink-0" />
          <span className="px-1.5 py-0.5 bg-error-container text-on-error-container rounded font-mono text-[11px] font-semibold">
            Management Token (Anonymous Session)
          </span>
        </div>
        <span className="font-mono text-[11px] text-error uppercase font-semibold">
          One-time notification
        </span>
      </div>

      <p className="text-body-md text-on-surface mb-space-md leading-relaxed">
        <strong>Save this management token securely.</strong> Because you are not logged in, this
        token is the <strong>ONLY</strong> cryptographic proof of ownership to edit or delete this
        paste in the future. It will never be displayed again after you leave this page.
      </p>

      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-space-sm">
        {/* Token Masked Container */}
        <div className="flex-1 flex items-center bg-surface border border-outline rounded px-space-md py-1.5 font-mono text-code-md">
          <Key className="w-4 h-4 text-outline mr-2 shrink-0" />
          <input
            type={revealed ? "text" : "password"}
            value={token}
            readOnly
            className="flex-1 bg-transparent border-none text-on-surface font-mono text-code-md focus:outline-none p-0 select-all"
          />
          <button
            type="button"
            onClick={() => setRevealed(!revealed)}
            className="text-on-surface-variant hover:text-on-surface ml-2 p-1"
            title={revealed ? "Mask Token" : "Reveal Token"}
          >
            {revealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        <Button
          variant="secondary"
          size="md"
          onClick={handleCopy}
          className="flex items-center justify-center space-x-1"
        >
          {copied ? <Check className="w-4 h-4 text-tertiary" /> : <Copy className="w-4 h-4" />}
          <span>{copied ? "Copied!" : "Copy Token"}</span>
        </Button>
      </div>
    </div>
  );
}

