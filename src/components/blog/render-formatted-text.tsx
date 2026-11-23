"use client";

import React from "react";
import Link from "next/link";

/**
 * Parses markdown inline tokens: links [text](url), bold **text**, and inline `code`.
 * Converts internal domain links to Next.js <Link> components.
 */
export function renderFormattedText(text: string, isUgc: boolean = false): React.ReactNode {
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((chunk, i) => {
    if (!chunk) return null;

    // Handle Markdown Links: [anchor text](url)
    if (chunk.startsWith("[") && chunk.includes("](") && chunk.endsWith(")")) {
      const linkMatch = chunk.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const linkText = linkMatch[1];
        const linkUrl = linkMatch[2];
        const isInternal =
          linkUrl.startsWith("/") ||
          linkUrl.includes("ipasteit.bond") ||
          linkUrl.includes("pastebin.bond");

        if (isInternal) {
          const relativePath =
            linkUrl
              .replace("https://ipasteit.bond", "")
              .replace("https://pastebin.bond", "") || "/";
          return (
            <Link
              key={i}
              href={relativePath}
              className="text-primary font-medium hover:underline underline-offset-2 transition-colors"
            >
              {linkText}
            </Link>
          );
        }

        return (
          <a
            key={i}
            href={linkUrl}
            target="_blank"
            rel={isUgc ? "nofollow ugc noopener noreferrer" : "nofollow noopener noreferrer"}
            className="text-primary font-medium hover:underline underline-offset-2 transition-colors"
          >
            {linkText}
          </a>
        );
      }
    }

    // Handle Inline Code: `code`
    if (chunk.startsWith("`") && chunk.endsWith("`")) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-surface-container border border-outline-variant font-mono text-[11px] sm:text-xs text-primary break-all"
        >
          {chunk.slice(1, -1)}
        </code>
      );
    }

    // Handle Bold Text: **bold**
    if (chunk.startsWith("**") && chunk.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-on-surface">
          {chunk.slice(2, -2)}
        </strong>
      );
    }

    // Standard plaintext
    return chunk;
  });
}
