"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { CheckCircle, Link2, Copy, Check, ExternalLink, FileCode, Download, QrCode, Terminal } from "lucide-react";
import { ManagementTokenBanner } from "@/components/paste/management-token-banner";
import { QrModal } from "@/components/paste/qr-modal";
import { Button } from "@/components/ui/button";
import { getPasteBySlug } from "@/data/pastes";
import { Paste } from "@/data/types";
import { formatExpiry, copyToClipboard, safeSessionStorageGet } from "@/lib/utils";

export function PasteCreatedScreen({ slug = "x94g2k" }: { slug?: string } = {}) {
  const [paste, setPaste] = useState<Paste | null>(null);
  const [managementToken, setManagementToken] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [showQr, setShowQr] = useState(false);

  useEffect(() => {
    // Read stored token from creation session
    const token = safeSessionStorageGet(`pb_mgmt_${slug}`);
    if (token) setManagementToken(token);

    // Read stored metadata from creation session to avoid premature burn
    const metaStr = safeSessionStorageGet(`pb_meta_${slug}`);
    if (metaStr) {
      try {
        const meta = JSON.parse(metaStr);
        setPaste({
          slug,
          title: meta.title || null,
          syntax: meta.syntax || "plaintext",
          visibility: "unlisted",
          content: "\n".repeat((meta.lineCount || 1) - 1),
          expires_at: meta.expiresAt,
          burn_after_reading: meta.burnAfterReading,
        } as any);
        return;
      } catch {
        // Fallback to fetch
      }
    }

    if (token) {
      fetch(`/api/pastes/${encodeURIComponent(slug)}?peek=true`, {
        headers: { "x-management-token": token },
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data && !data.error) setPaste(data);
        })
        .catch(() => {});
    }
  }, [slug]);

  const shareUrl = `https://ipasteit.bond/p/${slug}`;

  const copyShareLink = async () => {
    const ok = await copyToClipboard(shareUrl);
    if (ok) {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleCopyCmd = async () => {
    const ok = await copyToClipboard(`curl -sSL https://ipasteit.bond/raw/${slug}`);
    if (ok) {
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 2000);
    }
  };

  return (
    <main className="flex-1 w-full max-w-[1200px] mx-auto px-space-md md:px-space-xl py-space-lg">
      {/* 1. Success Banner */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded p-space-md md:p-space-lg mb-space-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-primary text-[13px] font-medium">
              <CheckCircle className="w-4 h-4" />
              <span>Paste created successfully</span>
            </div>
            <h1 className="text-headline-md font-bold text-on-surface tracking-tight">
              Your paste is live and ready to share
            </h1>
            <p className="text-body-sm text-on-surface-variant flex flex-wrap items-center gap-x-2">
              <span className="font-mono text-on-surface font-medium uppercase px-1.5 py-0.2 bg-surface-container-low border border-outline-variant rounded text-[11px]">
                {paste?.syntax || "Plaintext"}
              </span>
              <span className="text-outline-variant">•</span>
              <span className="font-mono tabular-nums">{paste?.content.split("\n").length || 1} lines</span>
              <span className="text-outline-variant">•</span>
              <span className="capitalize">{paste?.visibility || "Unlisted"}</span>
              <span className="text-outline-variant">•</span>
              <span className="text-on-surface-variant">{formatExpiry(paste?.expires_at || null)}</span>
            </p>
          </div>

          <div className="flex items-center gap-space-xs shrink-0">
            <Link href="/">
              <Button variant="secondary" size="md">Create Another</Button>
            </Link>
            <Link href={`/?fork=${slug}`}>
              <Button variant="secondary" size="md">Fork</Button>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Share Link Box */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded p-space-md md:p-space-lg mb-space-lg">
        <label htmlFor="share-link-input" className="block text-[12px] font-sans font-medium text-on-surface mb-2">
          Share Link
        </label>
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-space-sm">
          <div className="relative flex-1 flex items-center bg-surface border border-outline-variant rounded px-space-md py-2 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/40">
            <Link2 className="w-4 h-4 text-outline mr-2 shrink-0" />
            <input
              id="share-link-input"
              type="text"
              readOnly
              value={shareUrl}
              className="w-full bg-transparent font-mono text-base md:text-body-md text-on-surface focus:outline-none border-none p-0 select-all"
            />
          </div>

          <div className="flex items-center flex-wrap gap-space-xs">
            <Button variant="primary" size="md" onClick={copyShareLink} className="flex items-center space-x-1 font-medium">
              {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedLink ? "Copied Link" : "Copy Link"}</span>
            </Button>
            <Link href={`/p/${slug}`} target="_blank">
              <Button variant="secondary" size="md" className="flex items-center space-x-1">
                <ExternalLink className="w-4 h-4" />
                <span>Open Paste</span>
              </Button>
            </Link>
            <Link href={`/raw/${slug}`} target="_blank">
              <Button variant="secondary" size="md" className="flex items-center space-x-1 font-mono text-[12px]">
                <FileCode className="w-4 h-4" />
                <span>Raw</span>
              </Button>
            </Link>
            <Button
              variant="secondary"
              size="icon"
              onClick={() => setShowQr(true)}
              title="Show QR Code"
            >
              <QrCode className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* 3. Anonymous Paste Management Token Banner */}
      {managementToken && <ManagementTokenBanner token={managementToken} />}

      {/* 4. Terminal Quick-Fetch */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded p-space-md">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[12px] font-sans text-on-surface font-medium flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-primary" />
            <span>Fetch via terminal (curl)</span>
          </span>
          <span className="font-mono text-[11px] text-outline">Plain text endpoint</span>
        </div>
        <div className="bg-surface-container-low border border-outline-variant rounded p-2 font-mono text-[12px] text-on-surface flex items-center justify-between gap-2">
          <code className="truncate">curl -sSL https://ipasteit.bond/raw/{slug}</code>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopyCmd}
            className="text-[11px] shrink-0 font-sans flex items-center gap-1"
          >
            {copiedCmd ? <Check className="w-3.5 h-3.5 text-primary" /> : null}
            <span>{copiedCmd ? "Copied" : "Copy command"}</span>
          </Button>
        </div>
      </div>

      <QrModal url={shareUrl} isOpen={showQr} onClose={() => setShowQr(false)} />
    </main>
  );
}

export default PasteCreatedScreen;
