"use client";

import React, { useState, useEffect } from "react";
import { X, Code, Check, Copy } from "lucide-react";
import { Button } from "../ui/button";
import { copyToClipboard } from "@/lib/utils";

export interface EmbedModalProps {
  slug: string;
  isOpen: boolean;
  onClose: () => void;
}

export function EmbedModal({ slug, isOpen, onClose }: EmbedModalProps) {
  const [copiedIframe, setCopiedIframe] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const iframeSnippet = `<iframe src="https://ipasteit.bond/p/${slug}?embed=true" width="100%" height="400" frameborder="0"></iframe>`;
  const scriptSnippet = `<script src="https://ipasteit.bond/p/${slug}.js"></script>`;

  const copyText = async (text: string, isIframe: boolean) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      if (isIframe) {
        setCopiedIframe(true);
        setTimeout(() => setCopiedIframe(false), 2000);
      } else {
        setCopiedScript(true);
        setTimeout(() => setCopiedScript(false), 2000);
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-surface-container-lowest border border-outline-variant rounded p-6 max-w-lg w-full space-y-4 animate-popover"
      >
        <div className="flex items-center justify-between border-b border-outline-variant pb-3">
          <div className="flex items-center gap-2">
            <Code className="w-5 h-5 text-primary" />
            <h3 className="text-headline-sm font-semibold text-on-surface">Embed Snippet</h3>
          </div>
          <button onClick={onClose} className="text-on-surface-variant hover:text-on-surface p-1">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Iframe Option */}
        <div className="space-y-1.5">
          <label className="text-label-md font-medium text-on-surface block">
            Embed via Responsive Iframe
          </label>
          <div className="relative">
            <input
              type="text"
              readOnly
              value={iframeSnippet}
              className="w-full bg-surface border border-outline-variant rounded p-2 pr-20 font-mono text-code-sm text-on-surface select-all"
            />
            <Button
              variant="secondary"
              size="sm"
              onClick={() => copyText(iframeSnippet, true)}
              className="absolute right-1 top-1 text-[11px]"
            >
              {copiedIframe ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5 mr-1" />}
              <span>{copiedIframe ? "Copied" : "Copy"}</span>
            </Button>
          </div>
        </div>

        {/* Script Option */}
        <div className="space-y-1.5">
          <label className="text-label-md font-medium text-on-surface block">
            Embed via Asynchronous Script
          </label>
          <div className="relative">
            <input
              type="text"
              readOnly
              value={scriptSnippet}
              className="w-full bg-surface border border-outline-variant rounded p-2 pr-20 font-mono text-code-sm text-on-surface select-all"
            />
            <Button
              variant="secondary"
              size="sm"
              onClick={() => copyText(scriptSnippet, false)}
              className="absolute right-1 top-1 text-[11px]"
            >
              {copiedScript ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5 mr-1" />}
              <span>{copiedScript ? "Copied" : "Copy"}</span>
            </Button>
          </div>
        </div>

        <Button variant="secondary" className="w-full" onClick={onClose}>
          Close
        </Button>
      </div>
    </div>
  );
}

