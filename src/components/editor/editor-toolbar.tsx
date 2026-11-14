"use client";

import React from "react";
import { Code2, FileCode, WrapText, Maximize2, Minimize2 } from "lucide-react";
import { SUPPORTED_LANGUAGES, getLanguageExtension } from "@/lib/languages";

export interface EditorToolbarProps {
  language: string;
  onLanguageChange: (lang: string) => void;
  isWrapped: boolean;
  onToggleWrap: () => void;
  onClear: () => void;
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
  customFilename,
  isZenMode = false,
  onToggleZen,
}: EditorToolbarProps) {
  const ext = getLanguageExtension(language);
  const filename = customFilename || `untitled.${ext}`;

  return (
    <div className="min-h-10 py-1.5 px-2.5 sm:px-space-md bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-2 flex-wrap">
      {/* Left controls */}
      <div className="flex items-center gap-1.5 sm:gap-space-sm min-w-0">
        {/* Language dropdown */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <Code2 className="w-4 h-4 text-outline" />
          <select
            value={language}
            onChange={(e) => onLanguageChange(e.target.value)}
            className="bg-surface-container-lowest border border-outline-variant rounded px-2 py-1 font-mono text-on-surface text-[12px] min-h-[32px] focus:outline-none focus:border-primary"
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

        {/* Tab Filename badge */}
        <div className="flex items-center gap-1.5 px-2 py-1 bg-surface-container-lowest border border-outline-variant rounded font-mono text-on-surface text-[12px] min-w-0">
          <FileCode className="w-3.5 h-3.5 text-primary shrink-0" />
          <span className="truncate max-w-[100px] sm:max-w-[180px]">{filename}</span>
        </div>
      </div>

      {/* Right utilities */}
      <div className="flex items-center gap-1.5 sm:gap-space-sm shrink-0">
        <button
          type="button"
          onClick={onToggleWrap}
          className={`px-2 py-1 font-mono border rounded text-[11px] flex items-center gap-1 transition-colors min-h-[32px] ${
            isWrapped
              ? "bg-surface-container border-outline text-primary font-semibold"
              : "border-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
          }`}
          title="Toggle Word Wrap"
          aria-label="Toggle word wrap"
        >
          <WrapText className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Wrap</span>
        </button>

        <span className="hidden md:inline-block font-mono text-[11px] text-on-surface-variant border border-outline-variant px-1.5 py-1 rounded bg-surface-container-lowest">
          2 Spaces
        </span>

        {onToggleZen && (
          <button
            type="button"
            onClick={onToggleZen}
            className={`px-2 py-1 font-mono border rounded text-[11px] flex items-center gap-1 transition-colors min-h-[32px] ${
              isZenMode
                ? "bg-aurora text-on-primary font-semibold"
                : "border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
            }`}
            title={isZenMode ? "Exit Zen Mode (Esc)" : "Zen Fullscreen Mode"}
            aria-label={isZenMode ? "Exit Zen Mode" : "Enter Zen Mode"}
          >
            {isZenMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{isZenMode ? "Exit Zen" : "Zen"}</span>
          </button>
        )}

        <button
          type="button"
          onClick={onClear}
          className="font-mono text-error hover:underline text-[11px] px-1 py-1 min-h-[32px] flex items-center"
          title="Clear editor canvas"
          aria-label="Clear editor content"
        >
          Clear
        </button>
      </div>
    </div>
  );
}

