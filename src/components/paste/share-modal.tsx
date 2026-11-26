"use client";

import React, { useState, useEffect } from "react";
import { Copy, Check, QrCode, ExternalLink, X, Terminal, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ModalDialog } from "@/components/ui/modal-dialog";
import { copyToClipboard as safeCopy } from "@/lib/utils";

export interface ShareModalProps {
  slug: string;
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  onOpenQr?: () => void;
}

export function ShareModal({
  slug,
  isOpen,
  onClose,
  title = "Untitled snippet",
  onOpenQr,
}: ShareModalProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCurl, setCopiedCurl] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const shareUrl = `https://ipasteit.bond/p/${slug}`;
  const rawUrl = `https://ipasteit.bond/raw/${slug}`;
  const curlCmd = `curl -sSL ${rawUrl}`;

  const copyToClipboard = async (text: string, setCopied: (v: boolean) => void) => {
    const ok = await safeCopy(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `IPasteIt: ${title}`,
          url: shareUrl,
        });
      } catch {
        // User cancelled share
      }
    }
  };

  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `Check out this snippet on IPasteIt: ${shareUrl}`
  )}`;

  return (
    <ModalDialog isOpen={isOpen} onClose={onClose} ariaLabel="Share Paste" maxWidthClass="max-w-lg">
      <div className="space-y-space-md">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-outline-variant pb-space-sm">
          <div className="flex items-center gap-2">
            <Share2 className="w-4 h-4 text-primary" />
            <h2 className="text-headline-sm font-semibold text-on-surface">Share Paste</h2>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close share dialog">
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Share Link Input */}
        <div className="space-y-1">
          <label className="text-[12px] font-sans font-medium text-on-surface block">
            Web Link
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="flex-1 px-3 py-1.5 bg-surface-container-low border border-outline-variant rounded font-mono text-[12px] text-on-surface select-all focus:outline-none focus:border-primary"
            />
            <Button
              variant="primary"
              size="md"
              onClick={() => copyToClipboard(shareUrl, setCopiedLink)}
              className="flex items-center gap-1 font-medium shrink-0"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedLink ? "Copied" : "Copy"}</span>
            </Button>
          </div>
        </div>

        {/* cURL Command */}
        <div className="space-y-1">
          <label className="text-[12px] font-sans font-medium text-on-surface block">
            Terminal cURL Command
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={curlCmd}
              className="flex-1 px-3 py-1.5 bg-surface-container-low border border-outline-variant rounded font-mono text-[12px] text-on-surface select-all focus:outline-none focus:border-primary"
            />
            <Button
              variant="secondary"
              size="md"
              onClick={() => copyToClipboard(curlCmd, setCopiedCurl)}
              className="flex items-center gap-1 shrink-0"
            >
              {copiedCurl ? <Check className="w-3.5 h-3.5 text-primary" /> : <Terminal className="w-3.5 h-3.5 text-outline" />}
              <span>{copiedCurl ? "Copied" : "Copy cURL"}</span>
            </Button>
          </div>
        </div>

        {/* Actions Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 border-t border-outline-variant">
          {typeof navigator !== "undefined" && typeof navigator.share === "function" && (
            <button
              type="button"
              onClick={handleNativeShare}
              className="py-2 px-3 rounded border border-outline-variant bg-surface-container-low hover:bg-surface-container text-on-surface text-[12px] font-sans flex items-center justify-center gap-1.5 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5 text-primary" />
              <span>System Share</span>
            </button>
          )}

          <a
            href={twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 px-3 rounded border border-outline-variant bg-surface-container-low hover:bg-surface-container text-on-surface text-[12px] font-sans flex items-center justify-center gap-1.5 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-outline" />
            <span>Share on X</span>
          </a>

          {onOpenQr && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenQr();
              }}
              className="py-2 px-3 rounded border border-outline-variant bg-surface-container-low hover:bg-surface-container text-on-surface text-[12px] font-sans flex items-center justify-center gap-1.5 transition-colors"
            >
              <QrCode className="w-3.5 h-3.5 text-outline" />
              <span>QR Code</span>
            </button>
          )}
        </div>
      </div>
    </ModalDialog>
  );
}

