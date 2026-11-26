"use client";

import React from "react";
import { Code2, FileCode, WrapText, Maximize2, Minimize2, ShieldAlert, Braces } from "lucide-react";
import { SUPPORTED_LANGUAGES, getLanguageExtension } from "@/lib/languages";

export interface EditorToolbarProps {
  language: string;
  onLanguageChange: (lang: string) => void;
  isWrapped: boolean;
  onToggleWrap: () => void;
  onClear: () => void;
  onScrubSecrets?: () => void;
  onFormatJson?: () => void;
  customFilename?: string;
  isZenMode?: boolean;
  onToggleZen?: () => void;
}

export function EditorToolbar({
  language,
  onLanguageChange,
  isWrapped,
  onToggleWrap,
  onClear,
  onScrubSecrets,
  onFormatJson,
  customFilename,
  isZenMode = false,
  onToggleZen,
}: EditorToolbarProps) {
  const ext = getLanguageExtension(language);
  const filename = customFilename || `untitled.${ext}`;

  return (
    <div className="min-h-11 py-1.5 px-2.5 sm:px-space-md bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-2 flex-wrap">
      {/* Left controls */}
      <div className="flex items-center gap-1.5 sm:gap-space-sm min-w-0">
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <Code2 className="w-4 h-4 text-outline hidden xs:inline" aria-hidden="true" />
          <select
            value={language}
            onChange={(e) => onLanguageChange(e.target.value)}
            className="bg-surface-container-lowest border border-outline-variant rounded px-2 py-1 font-mono text-on-surface text-base sm:text-[12px] min-h-[40px] sm:min-h-[32px] focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
            aria-label="Syntax highlighting language"
          >
            {SUPPORTED_LANGUAGES.map((lang) => (
              <option key={lang.id} value={lang.id}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>

        <div className="h-4 w-[1px] bg-outline-variant hidden sm:block shrink-0" />

        <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 bg-surface-container-lowest border border-outline-variant rounded font-mono text-on-surface text-[12px] min-w-0">
          <FileCode className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
          <span className="truncate max-w-[180px]">{filename}</span>
        </div>
      </div>

      {/* Right utilities */}
      <div className="flex items-center gap-1.5 sm:gap-space-sm flex-wrap">
        {onScrubSecrets && (
          <button
            type="button"
            onClick={onScrubSecrets}
            className="px-2.5 py-1 font-mono border border-outline-variant bg-surface-container-lowest rounded text-[11px] flex items-center gap-1 text-on-surface-variant hover:text-primary hover:border-primary/50 transition-colors min-h-[40px] sm:min-h-[32px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            title="Redact API keys, JWTs, and DB passwords"
            aria-label="Scrub secrets from code"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
            <span>Scrub</span>
            <span className="hidden md:inline">Secrets</span>
          </button>
        )}

        {onFormatJson && (
          <button
            type="button"
            onClick={onFormatJson}
            className="px-2.5 py-1 font-mono border border-outline-variant bg-surface-container-lowest rounded text-[11px] flex items-center gap-1 text-on-surface-variant hover:text-primary hover:border-primary/50 transition-colors min-h-[40px] sm:min-h-[32px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            title="Prettify JSON"
            aria-label="Format JSON"
          >
            <Braces className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
            <span>Format</span>
          </button>
        )}

        <button
          type="button"
          onClick={onToggleWrap}
          aria-pressed={isWrapped}
          className={`px-2.5 py-1 font-mono border rounded text-[11px] flex items-center gap-1 transition-colors min-h-[40px] sm:min-h-[32px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
            isWrapped
              ? "bg-surface-container border-outline text-primary font-semibold"
              : "border-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
          }`}
          title="Toggle Word Wrap"
          aria-label="Toggle word wrap"
        >
          <WrapText className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Wrap</span>
        </button>

        {onToggleZen && (
          <button
            type="button"
            onClick={onToggleZen}
            aria-pressed={isZenMode}
            className={`px-2.5 py-1 font-mono border rounded text-[11px] flex items-center gap-1 transition-colors min-h-[40px] sm:min-h-[32px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              isZenMode
                ? "bg-primary text-on-primary font-semibold"
                : "border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
            }`}
            title={isZenMode ? "Exit Zen Mode (Esc)" : "Zen Fullscreen Mode"}
            aria-label={isZenMode ? "Exit Zen Mode" : "Enter Zen Mode"}
          >
            {isZenMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isZenMode ? "Exit Zen" : "Zen"}</span>
          </button>
        )}

        <button
          type="button"
          onClick={onClear}
          className="font-mono text-error hover:underline text-[11px] px-2 py-1 min-h-[40px] sm:min-h-[32px] flex items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error"
          title="Clear editor canvas"
          aria-label="Clear editor content"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
