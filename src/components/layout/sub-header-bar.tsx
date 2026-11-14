import React from "react";
import Link from "next/link";

export interface SubHeaderBarProps {
  breadcrumbs: Array<{ label: string; href?: string }>;
  tag?: string;
  tagVariant?: "default" | "error" | "success" | "warning";
}

export function SubHeaderBar({ breadcrumbs, tag, tagVariant = "default" }: SubHeaderBarProps) {
  return (
    <div className="w-full bg-surface-container-lowest border-b border-outline-variant px-space-lg md:px-margin-lg py-2 flex items-center justify-between text-body-sm overflow-x-auto whitespace-nowrap">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-[12px] font-sans text-on-surface-variant">
        {breadcrumbs.map((crumb, idx) => (
          <React.Fragment key={idx}>
            {idx > 0 && <span className="text-outline-variant select-none">/</span>}
            {crumb.href ? (
              <Link href={crumb.href} className="hover:text-primary transition-colors text-on-surface-variant font-medium">
                {crumb.label}
              </Link>
            ) : (
              <span className="text-on-surface font-semibold font-mono">{crumb.label}</span>
            )}
          </React.Fragment>
        ))}

        {tag && (
          <span
            className={`ml-2 px-2 py-0.5 rounded text-[11px] font-sans font-medium ${
              tagVariant === "error"
                ? "bg-error/10 text-error border border-error/20"
                : tagVariant === "success"
                ? "bg-aurora/10 text-primary border border-aurora/30 font-medium"
                : "bg-surface-container text-on-surface-variant border border-outline-variant"
            }`}
          >
            {tag}
          </span>
        )}
      </nav>

      {/* Clean utility link */}
      <div className="hidden sm:flex items-center gap-4 text-[12px] text-on-surface-variant">
        <Link href="/docs" className="hover:text-on-surface transition-colors">
          API Reference
        </Link>
        <span className="text-outline-variant select-none">•</span>
        <Link href="/explore" className="hover:text-on-surface transition-colors">
          Public Pastes
        </Link>
      </div>
    </div>
  );
}

