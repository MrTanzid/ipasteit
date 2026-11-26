"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Copy, FileCode, Download, GitFork, Flag, Check, QrCode, Share2, Key } from "lucide-react";
import { Button } from "../ui/button";
import { copyToClipboard } from "@/lib/utils";

export interface PasteActionsToolbarProps {
  slug: string;
  content: string;
  syntax: string;
  allowDuplicate?: boolean;
  onOpenQr?: () => void;
  onOpenShare?: () => void;
  onOpenManage?: () => void;
  onOpenReport?: () => void;
}

const linkSecondaryClass =
  "inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-label-md rounded min-h-[42px] sm:min-h-[34px] font-medium bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-surface";

export function PasteActionsToolbar({
  slug,
  content,
  syntax,
  allowDuplicate = true,
  onOpenQr,
  onOpenShare,
  onOpenManage,
  onOpenReport,
}: PasteActionsToolbarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(content);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slug}.${syntax || "txt"}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex items-center flex-wrap gap-2 sm:gap-1.5">
      <Button
        variant="primary"
        size="md"
        onClick={handleCopy}
        className="flex items-center gap-1.5 font-medium"
      >
        <span className="crossfade-icon">
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
        </span>
        <span>{copied ? "Copied" : "Copy Code"}</span>
      </Button>

      <Link href={`/raw/${slug}`} className={linkSecondaryClass}>
        <FileCode className="w-4 h-4 text-outline" aria-hidden="true" />
        <span>Raw</span>
      </Link>

      {onOpenShare && (
        <Button
          variant="secondary"
          size="md"
          onClick={onOpenShare}
          className="flex items-center gap-1.5"
        >
          <Share2 className="w-4 h-4 text-primary" aria-hidden="true" />
          <span>Share</span>
        </Button>
      )}

      <Button
        variant="secondary"
        size="md"
        onClick={handleDownload}
        className="flex items-center gap-1.5"
      >
        <Download className="w-4 h-4 text-outline" aria-hidden="true" />
        <span>Download</span>
      </Button>

      {allowDuplicate && (
        <Link href={`/?fork=${slug}`} className={linkSecondaryClass}>
          <GitFork className="w-4 h-4 text-outline" aria-hidden="true" />
          <span>Fork</span>
        </Link>
      )}

      {onOpenManage && (
        <Button
          variant="secondary"
          size="md"
          onClick={onOpenManage}
          title="Edit or delete with management token"
          className="flex items-center gap-1.5"
        >
          <Key className="w-3.5 h-3.5 text-outline" aria-hidden="true" />
          <span>Manage</span>
        </Button>
      )}

      {onOpenQr && (
        <Button
          variant="secondary"
          size="icon"
          onClick={onOpenQr}
          title="Show QR Code"
          aria-label="Show QR Code"
        >
          <QrCode className="w-4 h-4 text-outline" />
        </Button>
      )}

      {onOpenReport && (
        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenReport}
          title="Report Abuse"
          aria-label="Report abuse"
          className="text-outline hover:text-error"
        >
          <Flag className="w-4 h-4" />
        </Button>
      )}
    </div>
  );
}
