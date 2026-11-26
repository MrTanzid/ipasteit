"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, Terminal } from "lucide-react";
import { copyToClipboard } from "@/lib/utils";
import { renderFormattedText } from "./render-formatted-text";

interface MarkdownContentProps {
  content: string;
  isUgc?: boolean;
}

export function MarkdownContent({ content, isUgc = false }: MarkdownContentProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopyCode = async (code: string, index: number) => {
    if (typeof window !== "undefined") {
      const ok = await copyToClipboard(code);
      if (ok) {
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
      }
    }
  };

  // Split content by code blocks and text sections
  const parts = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-6 max-w-[68ch] text-on-surface-variant font-sans text-base leading-[1.65] break-words">
      {parts.map((part, index) => {
        // Handle Code Blocks
        if (part.startsWith("```") && part.endsWith("```")) {
          const firstLineEnd = part.indexOf("\n");
          const lang = part.slice(3, firstLineEnd).trim() || "text";
          const code = part.slice(firstLineEnd + 1, -3).trim();

          return (
            <div
              key={index}
              className="my-5 sm:my-6 rounded-lg border border-outline-variant bg-surface-container-lowest overflow-hidden shadow-sm"
            >
              {/* Terminal Code Header */}
              <div className="flex items-center justify-between px-3.5 sm:px-4 py-2 bg-surface-container border-b border-outline-variant text-xs font-mono">
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <Terminal className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span className="uppercase font-semibold tracking-wider text-[10px] sm:text-[11px] text-on-surface">
                    {lang}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyCode(code, index)}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container-high hover:bg-outline-variant active:scale-95 text-[11px] font-mono text-on-surface transition-all min-h-[30px]"
                  aria-label="Copy code snippet to clipboard"
                >
                  {copiedIndex === index ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-primary" />
                      <span className="text-primary font-medium">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-on-surface-variant" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code Content with Smooth Touch Scrolling */}
              <pre className="p-3 sm:p-4 font-mono text-xs sm:text-[13px] leading-5 sm:leading-6 text-on-surface overflow-x-auto whitespace-pre overscroll-x-contain touch-pan-x smooth-scroll">
                <code>{code}</code>
              </pre>
            </div>
          );
        }

        // Process standard markdown text and tables
        const lines = part.split("\n");
        const renderedElements: React.ReactNode[] = [];
        let i = 0;

        while (i < lines.length) {
          const line = lines[i];
          const trimmed = line.trim();

          if (!trimmed) {
            i++;
            continue;
          }

          // Markdown Table detection (starts with |)
          if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
            const tableLines: string[] = [];
            while (i < lines.length && lines[i].trim().startsWith("|") && lines[i].trim().endsWith("|")) {
              tableLines.push(lines[i].trim());
              i++;
            }

            if (tableLines.length >= 2) {
              const headerCells = tableLines[0].split("|").slice(1, -1).map((c) => c.trim());
              const bodyRows = tableLines.slice(2).map((row) =>
                row.split("|").slice(1, -1).map((c) => c.trim())
              );

              renderedElements.push(
                <div key={`table-${i}`} className="my-5 overflow-x-auto rounded-lg border border-outline-variant bg-surface-container-lowest shadow-sm smooth-scroll">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[500px]">
                    <thead>
                      <tr className="bg-surface-container/70 border-b border-outline-variant text-on-surface font-semibold">
                        {headerCells.map((h, hIdx) => (
                          <th key={hIdx} className="p-2.5 sm:p-3 font-mono font-semibold">
                            {renderFormattedText(h, isUgc)}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/40">
                      {bodyRows.map((r, rIdx) => (
                        <tr key={rIdx} className="hover:bg-surface-container-low/50 transition-colors">
                          {r.map((cell, cIdx) => (
                            <td key={cIdx} className="p-2.5 sm:p-3 text-on-surface-variant font-sans">
                              {renderFormattedText(cell, isUgc)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
              continue;
            }
          }

          // H2 Headings
          if (trimmed.startsWith("## ")) {
            const title = trimmed.replace("## ", "").trim();
            const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
            renderedElements.push(
              <h2
                key={`h2-${i}`}
                id={id}
                className="text-xl sm:text-2xl font-bold text-on-surface tracking-tight leading-[1.25] text-balance pt-6 pb-2 border-b border-outline-variant/60 scroll-mt-16"
              >
                {title}
              </h2>
            );
            i++;
            continue;
          }

          // H3 Headings
          if (trimmed.startsWith("### ")) {
            const title = trimmed.replace("### ", "").trim();
            const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
            renderedElements.push(
              <h3
                key={`h3-${i}`}
                id={id}
                className="text-lg sm:text-xl font-semibold text-on-surface tracking-tight leading-[1.3] text-balance pt-4 scroll-mt-16"
              >
                {title}
              </h3>
            );
            i++;
            continue;
          }

          // Blockquotes (Full subtle border rather than one-sided accent bar)
          if (trimmed.startsWith("> ")) {
            const quote = trimmed.replace("> ", "").trim();
            renderedElements.push(
              <blockquote
                key={`quote-${i}`}
                className="border border-outline-variant px-4 py-3 my-4 text-on-surface-variant bg-surface-container-low rounded-md"
              >
                {renderFormattedText(quote, isUgc)}
              </blockquote>
            );
            i++;
            continue;
          }

          // Numbered list item
          if (/^\d+\.\s/.test(trimmed)) {
            const match = trimmed.match(/^(\d+)\.\s(.*)$/);
            const number = match ? match[1] : "1";
            const text = match ? match[2] : trimmed;
            renderedElements.push(
              <div key={`num-${i}`} className="flex items-start gap-2.5 sm:gap-3 pl-1 sm:pl-2 py-1">
                <span className="flex items-center justify-center w-5 h-5 rounded bg-surface-container font-mono text-[11px] font-semibold text-primary shrink-0 mt-0.5 border border-outline-variant">
                  {number}
                </span>
                <div className="flex-1 text-on-surface">
                  {renderFormattedText(text, isUgc)}
                </div>
              </div>
            );
            i++;
            continue;
          }

          // Bullet item
          if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
            const text = trimmed.slice(2);
            renderedElements.push(
              <div key={`bullet-${i}`} className="flex items-start gap-2.5 pl-1 sm:pl-2 py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2.5" />
                <div className="flex-1 text-on-surface">
                  {renderFormattedText(text, isUgc)}
                </div>
              </div>
            );
            i++;
            continue;
          }

          // Regular paragraph
          renderedElements.push(
            <p key={`p-${i}`} className="text-on-surface leading-[1.65] text-base text-pretty">
              {renderFormattedText(trimmed, isUgc)}
            </p>
          );
          i++;
        }

        return <div key={index} className="space-y-4">{renderedElements}</div>;
      })}
    </div>
  );
}
