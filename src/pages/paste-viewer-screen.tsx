"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FileText, Clock, Eye, Timer } from "lucide-react";
import { SubHeaderBar } from "@/components/layout/sub-header-bar";
import { PasteActionsToolbar } from "@/components/paste/paste-actions-toolbar";
import { CodeViewer } from "@/components/paste/code-viewer";
import { QrModal } from "@/components/paste/qr-modal";
import { EmbedModal } from "@/components/paste/embed-modal";
import { ShareModal } from "@/components/paste/share-modal";
import { ManagePasteModal } from "@/components/paste/manage-paste-modal";
import { PasswordChallengeScreen } from "./password-challenge-screen";
import { ExpiredPasteScreen } from "./expired-paste-screen";
import { getPasteBySlug } from "@/data/pastes";
import { Paste } from "@/data/types";
import { formatDateRel, formatExpiry, formatBytes, getByteLength } from "@/lib/utils";

export function PasteViewerScreen({ slug = "" }: { slug?: string } = {}) {
  const [paste, setPaste] = useState<Paste | null>(null);
  const [isProtected, setIsProtected] = useState(false);
  const [isExpired, setIsExpired] = useState(false);
  const [isBurned, setIsBurned] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showQr, setShowQr] = useState(false);
  const [showEmbed, setShowEmbed] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showManage, setShowManage] = useState(false);

  const fetchPaste = async () => {
    setLoading(true);
    try {
      const res = await getPasteBySlug(slug);
      if (res.notFound) setNotFound(true);
      else if (res.isExpired) setIsExpired(true);
      else if (res.isBurned) setIsBurned(true);
      else if (res.isProtected) {
        setIsProtected(true);
        if (res.paste) setPaste(res.paste);
      } else if (res.paste) {
        setPaste(res.paste);
      }
    } catch {
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPaste();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 font-mono text-[13px] text-outline">
        Loading paste /p/{slug}...
      </div>
    );
  }

  if (notFound || isExpired || isBurned) {
    return <ExpiredPasteScreen slug={slug} isBurned={isBurned} isExpired={isExpired} />;
  }

  if (isProtected && paste) {
    return (
      <PasswordChallengeScreen
        slug={slug}
        paste={paste}
        onUnlocked={(unlockedPaste) => {
          setPaste(unlockedPaste);
          setIsProtected(false);
        }}
      />
    );
  }

  if (!paste) return null;

  const lines = paste.content ? paste.content.split("\n").length : 1;
  const byteSize = getByteLength(paste.content);

  return (
    <>
      <SubHeaderBar
        breadcrumbs={[
          { label: "pastes", href: "/explore" },
          { label: "p", href: "/explore" },
          { label: slug },
        ]}
        tag={paste.burn_after_reading ? "BURN-ON-READ" : "READ-ONLY"}
        tagVariant={paste.burn_after_reading ? "error" : "default"}
      />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-3 sm:px-space-lg md:px-margin-lg py-3 sm:py-space-md flex flex-col space-y-space-md">
        {/* Header & Action Toolbar */}
        <div className="bg-surface-container-lowest border border-outline-variant p-space-md flex flex-col lg:flex-row lg:items-center justify-between gap-space-md rounded">
          <div className="flex flex-col space-y-1.5 min-w-0">
            <div className="flex items-center flex-wrap gap-2 min-w-0">
              <h1 className="font-mono text-base sm:text-code-lg font-bold text-on-surface tracking-tight flex items-center gap-2 min-w-0">
                <FileText className="w-5 h-5 text-primary shrink-0" />
                <span className="truncate max-w-[220px] sm:max-w-md">{paste.title || `${slug}.${paste.syntax}`}</span>
              </h1>
              <span className="font-mono uppercase px-2 py-0.5 bg-surface-container-low text-on-surface-variant border border-outline-variant rounded text-[11px] font-medium shrink-0">
                {paste.syntax}
              </span>
              <span className="text-[12px] font-sans text-on-surface-variant capitalize shrink-0">
                ({paste.visibility})
              </span>
            </div>

            <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-[12px] font-sans text-on-surface-variant">
              <span>{lines} lines</span>
              <span className="text-outline-variant">•</span>
              <span>{formatBytes(byteSize)}</span>
              <span className="text-outline-variant">•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>Created {formatDateRel(paste.created_at)}</span>
              </span>
              <span className="text-outline-variant">•</span>
              <span className="flex items-center gap-1 font-mono tabular-nums">
                <Eye className="w-3.5 h-3.5" />
                <span>{paste.view_count} views</span>
              </span>
              <span className="text-outline-variant">•</span>
              <span className="flex items-center gap-1 text-on-surface font-medium">
                <Timer className="w-3.5 h-3.5 text-primary" />
                <span>Expires {formatExpiry(paste.expires_at)}</span>
              </span>
            </div>
          </div>

          <PasteActionsToolbar
            slug={slug}
            content={paste.content}
            syntax={paste.syntax}
            allowDuplicate={paste.allow_duplicate}
            onOpenQr={() => setShowQr(true)}
            onOpenShare={() => setShowShare(true)}
            onOpenManage={paste.burn_after_reading ? undefined : () => setShowManage(true)}
            onOpenReport={() => window.location.assign(`/report?slug=${slug}`)}
          />
        </div>

        {/* Code Canvas */}
        <CodeViewer content={paste.content} syntax={paste.syntax} lines={lines} />

        <QrModal
          url={`https://ipasteit.bond/p/${slug}`}
          isOpen={showQr}
          onClose={() => setShowQr(false)}
        />
        <EmbedModal
          slug={slug}
          isOpen={showEmbed}
          onClose={() => setShowEmbed(false)}
        />
        <ShareModal
          slug={slug}
          isOpen={showShare}
          onClose={() => setShowShare(false)}
          title={paste.title || undefined}
          onOpenQr={() => setShowQr(true)}
        />
        <ManagePasteModal
          slug={slug}
          currentTitle={paste.title || ""}
          currentContent={paste.content}
          currentSyntax={paste.syntax}
          isOpen={showManage}
          onClose={() => setShowManage(false)}
          onUpdated={(updated) => setPaste(updated)}
          onDeleted={() => setNotFound(true)}
        />
      </main>
    </>
  );
}

export default PasteViewerScreen;
