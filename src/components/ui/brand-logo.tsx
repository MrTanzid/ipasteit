"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  showDomain?: boolean;
  size?: "sm" | "md" | "lg";
}

/**
 * Official IPasteIt Brand Logo Component
 * Utilitarian, Google-recognizable brand mark featuring the Obsidian Squircle,
 * Ice White terminal chevron, and Aurora Green blinking cursor.
 */
export function BrandLogo({ className, showDomain = false, size = "md" }: BrandLogoProps) {
  const iconSizes = {
    sm: "w-6 h-6 rounded-md",
    md: "w-7 h-7 rounded-lg",
    lg: "w-9 h-9 rounded-xl",
  };

  const textSizes = {
    sm: "text-[14px]",
    md: "text-[16px]",
    lg: "text-[20px]",
  };

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora focus-visible:ring-offset-2 rounded",
        className
      )}
      aria-label="IPasteIt Home"
    >
      {/* Brand Icon Squircle Badge */}
      <div
        className={cn(
          "relative flex items-center justify-center bg-[#06080C] border border-[#222E40] shadow-sm transition-transform duration-150 ease-out group-hover:scale-105",
          iconSizes[size]
        )}
      >
        <svg
          viewBox="0 0 40 40"
          className="w-4/5 h-4/5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Terminal Chevron in Ice White */}
          <path
            d="M12 12 L21 20 L12 28"
            stroke="#F4F7FB"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Terminal Cursor Underscore in Aurora Green */}
          <line
            x1="23"
            y1="28"
            x2="31"
            y2="28"
            stroke="#00E599"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Brand Logotype */}
      <div className="flex items-center gap-1.5 leading-none">
        <span
          className={cn(
            "font-sans font-bold tracking-tight text-on-surface transition-colors",
            textSizes[size]
          )}
        >
          IPaste<span className="text-[#00E599]">It</span>
        </span>

        {showDomain && (
          <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-surface-container border border-outline-variant text-on-surface-variant">
            .bond
          </span>
        )}
      </div>
    </Link>
  );
}
