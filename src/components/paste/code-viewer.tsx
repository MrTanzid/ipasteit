"use client";

import React, { useState, useEffect } from "react";
import { WrapText, Link2, Check, Eye, Code } from "lucide-react";
import { formatBytes, getByteLength, copyToClipboard } from "@/lib/utils";
import { highlightCodeLine } from "@/lib/syntax-highlight";
import { MarkdownContent } from "@/components/blog/markdown-content";

export interface CodeViewerProps {
  content: string;
  syntax: string;
  lines: number;
}

export function CodeViewer({ content, syntax, lines }: CodeViewerProps) {
  const [isWrapped, setIsWrapped] = useState(false);
  const [isPreview, setIsPreview] = useState(syntax === "markdown");
  const [selectedRange, setSelectedRange] = useState<{ start: number; end: number } | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const lineArray = content ? content.split("\n") : [""];
  const byteSize = getByteLength(content);

  // Parse URL hash on mount (e.g. #L15 or #L15-L22)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const parseHash = () => {
      const hash = window.location.hash;
      const match = hash.match(/^#L(\d+)(?:-L(\d+))?$/);
      if (match) {
        const start = parseInt(match[1], 10);
        const end = match[2] ? parseInt(match[2], 10) : start;
        setSelectedRange({ start: Math.min(start, end), end: Math.max(start, end) });

        // Smooth scroll to the line
        setTimeout(() => {
          const el = document.getElementById(`line-${start}`);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 100);
      }
    };

    parseHash();
    window.addEventListener("hashchange", parseHash);
    return () => window.removeEventListener("hashchange", parseHash);
  }, []);

  const handleLineClick = (lineNum: number, e: React.MouseEvent) => {
    if (e.shiftKey && selectedRange) {
      const start = Math.min(selectedRange.start, lineNum);
      const end = Math.max(selectedRange.start, lineNum);
      setSelectedRange({ start, end });
      const hash = `#L${start}-L${end}`;
      window.history.replaceState(null, "", hash);
    } else {
      setSelectedRange({ start: lineNum, end: lineNum });
      const hash = `#L${lineNum}`;
      window.history.replaceState(null, "", hash);
    }
  };

  const copyLineLink = async () => {
    if (!selectedRange) return;
    const url =
      window.location.href.split("#")[0] +
      (selectedRange.start === selectedRange.end
        ? `#L${selectedRange.start}`
        : `#L${selectedRange.start}-L${selectedRange.end}`);
    const ok = await copyToClipboard(url);
    if (ok) {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const clearSelection = () => {
    setSelectedRange(null);
    window.history.replaceState(null, "", window.location.pathname);
  };

  return (
    <div className="border border-outline-variant rounded bg-surface-container-lowest overflow-hidden relative">
      {/* Code Header Mini-Toolbar */}
      <div className="min-h-10 py-1.5 px-3 sm:px-space-md bg-surface-container-low border-b border-outline-variant flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-on-surface-variant">
        <div className="flex items-center gap-2 sm:gap-space-md">
          <span className="font-semibold text-on-surface uppercase">{syntax}</span>
          <span>•</span>
          <span className="tabular-nums">{lines} lines</span>
          <span>•</span>
          <span>{formatBytes(byteSize)}</span>
        </div>

        <div className="flex items-center flex-wrap gap-2">
          {syntax === "markdown" && (
            <div className="flex rounded border border-outline-variant overflow-hidden mr-1">
              <button
                type="button"
                onClick={() => setIsPreview(false)}
                className={`px-2 py-0.5 text-[11px] font-sans flex items-center gap-1 transition-colors ${!isPreview
                    ? "bg-surface-container text-on-surface font-semibold"
                    : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
              >
                <Code className="w-3 h-3" />
                <span>Source</span>
              </button>
              <button
                type="button"
                onClick={() => setIsPreview(true)}
                className={`px-2 py-0.5 text-[11px] font-sans flex items-center gap-1 transition-colors ${isPreview
                    ? "bg-primary-container text-on-primary font-semibold"
                    : "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface"
                  }`}
              >
                <Eye className="w-3 h-3" />
                <span>Preview</span>
              </button>
            </div>
          )}

          {selectedRange && (
            <div className="flex items-center gap-2 font-sans text-[11px]">
              <span className="text-aurora font-medium font-mono">
                {selectedRange.start === selectedRange.end
                  ? `L${selectedRange.start}`
                  : `L${selectedRange.start}-L${selectedRange.end}`}
              </span>
              <button
                type="button"
                onClick={copyLineLink}
                className="flex items-center gap-1 px-2 py-0.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface hover:text-aurora transition-colors"
              >
                {copiedLink ? <Check className="w-3 h-3 text-aurora" /> : <Link2 className="w-3 h-3" />}
                <span>{copiedLink ? "Copied" : "Copy Link"}</span>
              </button>
              <button
                type="button"
                onClick={clearSelection}
                className="text-on-surface-variant hover:text-on-surface text-[10px]"
              >
                ✕
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setIsWrapped(!isWrapped)}
            aria-pressed={isWrapped}
            className={`flex items-center gap-1 px-2.5 py-1 min-h-[36px] sm:min-h-[28px] rounded border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${isWrapped
                ? "bg-surface-container border-outline text-primary font-semibold"
                : "border-transparent text-on-surface-variant hover:text-on-surface"
              }`}
            title="Toggle Word Wrap"
          >
            <WrapText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Wrap</span>
          </button>
        </div>
      </div>

      {/* Code Canvas or Markdown Preview */}
      {isPreview ? (
        <div className="p-6 md:p-8 bg-surface-container-lowest min-h-[300px]">
          <div className="max-w-4xl mx-auto">
            <MarkdownContent content={content} isUgc={true} />
          </div>
        </div>
      ) : (
        <div className="flex font-mono text-[13px] leading-[22px] min-h-[300px] overflow-x-auto bg-surface-container-lowest">
          {/* Line Numbers Gutter */}
          <div
            role="group"
            aria-label="Line number anchors"
            className="select-none py-3 text-right bg-surface-container-low border-r border-outline-variant text-outline shrink-0 font-mono text-[12px] leading-[22px] flex flex-col"
          >
            {lineArray.map((_, i) => {
              const lineNum = i + 1;
              const isSelected =
                selectedRange &&
                lineNum >= selectedRange.start &&
                lineNum <= selectedRange.end;

              return (
                <button
                  key={i}
                  type="button"
                  onClick={(e) => handleLineClick(lineNum, e)}
                  aria-label={`Select line ${lineNum} (Shift-click for range)`}
                  aria-pressed={Boolean(isSelected)}
                  className={`px-3 text-right cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary ${isSelected
                      ? "text-primary font-bold bg-primary/10"
                      : "hover:text-on-surface hover:bg-surface-container"
                    }`}
                  title={`Click to link line ${lineNum} (Shift-click for range)`}
                >
                  {lineNum}
                </button>
              );
            })}
          </div>

          {/* Code Content */}
          <div className="flex-1 py-3 overflow-x-auto">
            {lineArray.map((lineText, i) => {
              const lineNum = i + 1;
              const isSelected =
                selectedRange &&
                lineNum >= selectedRange.start &&
                lineNum <= selectedRange.end;

              return (
                <div
                  key={i}
                  id={`line-${lineNum}`}
                  className={`px-3 transition-colors ${isSelected
                      ? "bg-aurora/10 border-l-2 border-aurora text-on-surface"
                      : "border-l-2 border-transparent"
                    } ${isWrapped ? "whitespace-pre-wrap break-words" : "whitespace-pre"}`}
                >
                  <code>{highlightCodeLine(lineText || " ", syntax)}</code>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default CodeViewer;
