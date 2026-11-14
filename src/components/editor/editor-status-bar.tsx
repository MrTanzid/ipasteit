import React from "react";
import { getLanguageById } from "@/lib/languages";

export interface EditorStatusBarProps {
  content: string;
  language: string;
}

export function EditorStatusBar({ content, language }: EditorStatusBarProps) {
  const charCount = content.length;
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const lineCount = content ? content.split("\n").length : 1;
  const langName = getLanguageById(language).name;

  return (
    <div className="h-8 px-2.5 sm:px-space-md bg-surface-container-low border-t border-outline-variant flex items-center justify-between font-mono text-[11px] text-on-surface-variant select-none">
      <div className="flex items-center gap-2 sm:gap-space-md">
        <span className="hidden sm:inline">UTF-8</span>
        <span className="hidden sm:inline">LF</span>
        <span className="text-on-surface font-medium">{langName}</span>
      </div>
      <div className="flex items-center gap-2 sm:gap-space-md tabular-nums">
        <span className="hidden sm:inline">{wordCount.toLocaleString()} words</span>
        <span>{charCount.toLocaleString()} chars</span>
        <span className="text-on-surface font-medium">{lineCount.toLocaleString()} lines</span>
      </div>
    </div>
  );
}

