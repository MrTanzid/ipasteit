"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Copy, FileCode, Download, GitFork, Flag, Check, QrCode, Share2 } from "lucide-react";
import { Button } from "../ui/button";
import { copyToClipboard } from "@/lib/utils";

export interface PasteActionsToolbarProps {
  slug: string;
  content: string;
  syntax: string;
  allowDuplicate?: boolean;
  onOpenQr?: () => void;
  onOpenShare?: () => void;
  onOpenReport?: () => void;
}

export function PasteActionsToolbar({
  slug,
  content,
  syntax,
  allowDuplicate = true,
  onOpenQr,
  onOpenShare,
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
    <div className="flex items-center flex-wrap gap-1.5">
      {/* Copy Code */}
      <Button
        variant="primary"
        size="md"
        onClick={handleCopy}
        className={`flex items-center space-x-1.5 font-medium transition-all ${
          copied ? "animate-confirm" : ""
        }`}
      >
        <span className="crossfade-icon">
          {copied ? <Check className="w-4 h-4 text-on-primary" /> : <Copy className="w-4 h-4 text-on-primary" />}
        </span>
        <span>{copied ? "Copied" : "Copy Code"}</span>
      </Button>

      {/* Raw View */}
      <Link href={`/raw/${slug}`}>
        <Button variant="secondary" size="md" className="flex items-center space-x-1">
          <FileCode className="w-4 h-4 text-outline" />
          <span>Raw</span>
        </Button>
      </Link>

      {/* Share Modal Trigger */}
      {onOpenShare && (
        <Button
          variant="secondary"
          size="md"
          onClick={onOpenShare}
          className="flex items-center space-x-1"
        >
          <Share2 className="w-4 h-4 text-primary" />
          <span>Share</span>
        </Button>
      )}

      {/* Download */}
      <Button
        variant="secondary"
        size="md"
        onClick={handleDownload}
        className="flex items-center space-x-1"
      >
        <Download className="w-4 h-4 text-outline" />
        <span>Download</span>
      </Button>

      {/* Fork / Duplicate */}
      {allowDuplicate && (
        <Link href={`/?fork=${slug}`}>
          <Button variant="secondary" size="md" className="flex items-center space-x-1">
            <GitFork className="w-4 h-4 text-outline" />
            <span>Fork</span>
          </Button>
        </Link>
      )}

      {/* QR Code */}
      {onOpenQr && (
        <Button
          variant="secondary"
          size="icon"
          onClick={onOpenQr}
          title="Show QR Code"
        >
          <QrCode className="w-4 h-4 text-outline" />
        </Button>
      )}

      {/* Report Abuse */}
      {onOpenReport && (
        <Button
          variant="ghost"
          size="icon"
          onClick={onOpenReport}
          title="Report Abuse"
          className="text-outline hover:text-error"
        >
          <Flag className="w-4 h-4" />
        </Button>
      )}
    </div>
  );
}

