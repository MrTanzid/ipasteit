"use client";

import React, { useState } from "react";
import { Sliders, Lock, Flame, Info, Send, Eye, EyeOff, AlertCircle } from "lucide-react";
import { PasteVisibility } from "@/data/types";
import { Button } from "../ui/button";

export interface PasteSettingsProps {
  title: string;
  onTitleChange: (val: string) => void;
  visibility: PasteVisibility;
  onVisibilityChange: (val: string) => void;
  expiration: string;
  onExpirationChange: (val: string) => void;
  isPasswordProtected: boolean;
  onTogglePassword: (val: boolean) => void;
  password: string;
  onPasswordChange: (val: string) => void;
  burnAfterReading: boolean;
  onBurnChange: (val: boolean) => void;
  allowDuplicate: boolean;
  onAllowDuplicateChange: (val: boolean) => void;
  onSubmit: () => void;
  isLoading?: boolean;
  errorMessage?: string | null;
}

export function PasteSettingsPanel({
  title,
  onTitleChange,
  visibility,
  onVisibilityChange,
  expiration,
  onExpirationChange,
  isPasswordProtected,
  onTogglePassword,
  password,
  onPasswordChange,
  burnAfterReading,
  onBurnChange,
  allowDuplicate,
  onAllowDuplicateChange,
  onSubmit,
  isLoading = false,
  errorMessage = null,
}: PasteSettingsProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <aside className="bg-surface-container-lowest border border-outline-variant rounded-lg p-space-md space-y-5">
      <div className="flex items-center justify-between border-b border-outline-variant pb-space-sm">
        <h2 className="text-headline-sm font-semibold text-on-surface">Paste Settings</h2>
        <Sliders className="w-4 h-4 text-outline" aria-hidden="true" />
      </div>

      {/* Group 1: Metadata (Title, Visibility, Expiration) */}
      <div className="space-y-3">
        <div>
          <label htmlFor="paste-title" className="block text-label-md text-on-surface font-medium mb-1">
            Title <span className="text-outline font-normal">(optional)</span>
          </label>
          <input
            id="paste-title"
            type="text"
            maxLength={100}
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="deploy_script.sh"
            className="w-full px-space-sm py-1.5 bg-surface-container-lowest border border-outline-variant rounded text-base md:text-body-md text-on-surface placeholder:text-outline focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
          />
        </div>

        <div>
          <span id="visibility-group-label" className="block text-label-md text-on-surface font-medium mb-1">
            Visibility
          </span>
          <div
            role="radiogroup"
            aria-labelledby="visibility-group-label"
            className="grid grid-cols-3 gap-1 p-1 bg-surface-container-low border border-outline-variant rounded font-mono text-[11px]"
          >
            {(["public", "unlisted", "private"] as PasteVisibility[]).map((v) => (
              <button
                key={v}
                type="button"
                role="radio"
                aria-checked={visibility === v}
                onClick={() => onVisibilityChange(v)}
                className={`py-1.5 px-1 rounded text-center capitalize transition-colors min-h-[42px] sm:min-h-[34px] flex items-center justify-center font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  visibility === v
                    ? "bg-surface-container-lowest text-primary font-semibold border border-outline-variant"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <p className="text-[12px] font-sans text-on-surface-variant mt-1.5">
            {visibility === "unlisted" && "Only people with the link can view."}
            {visibility === "public" && "Listed in the public Explore feed."}
            {visibility === "private" && "Visible only to your logged-in account."}
          </p>
        </div>

        <div>
          <label htmlFor="paste-expiration" className="block text-label-md text-on-surface font-medium mb-1">
            Expiration
          </label>
          <select
            id="paste-expiration"
            value={expiration}
            onChange={(e) => onExpirationChange(e.target.value)}
            className="w-full px-space-sm py-1.5 min-h-[44px] sm:min-h-[36px] bg-surface-container-lowest border border-outline-variant rounded text-base md:text-body-md text-on-surface focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            <option value="never">Never</option>
            <option value="10m">10 Minutes</option>
            <option value="1h">1 Hour</option>
            <option value="1d">1 Day</option>
            <option value="7d">7 Days</option>
            <option value="30d">30 Days</option>
          </select>
        </div>
      </div>

      {/* Group 2: Security & Ephemerality */}
      <div className="space-y-1.5 sm:space-y-3 pt-2 border-t border-outline-variant">
        <div className="space-y-2">
          <label htmlFor="paste-password-toggle" className="flex items-center justify-between cursor-pointer min-h-[44px] sm:min-h-0 py-1">
            <span className="text-label-md text-on-surface font-medium flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-outline" aria-hidden="true" />
              <span>Encrypt with passphrase (AES-256-GCM)</span>
            </span>
            <input
              id="paste-password-toggle"
              type="checkbox"
              checked={isPasswordProtected}
              onChange={(e) => onTogglePassword(e.target.checked)}
              className="h-4 w-4 rounded border-outline text-primary cursor-pointer focus-visible:ring-2 focus-visible:ring-primary"
            />
          </label>

          {isPasswordProtected && (
            <div className="space-y-1">
              <label htmlFor="paste-password-input" className="sr-only">
                Encryption passphrase (minimum 6 characters)
              </label>
              <div className="relative">
                <input
                  id="paste-password-input"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => onPasswordChange(e.target.value)}
                  placeholder="Min. 6 characters (encrypted in browser)"
                  className="w-full px-space-sm py-1.5 bg-surface-container-low border border-outline-variant rounded text-base md:text-body-sm text-on-surface placeholder:text-outline focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 text-outline hover:text-on-surface rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label={showPassword ? "Hide passphrase" : "Show passphrase"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}
        </div>

        <label htmlFor="paste-burn-toggle" className="flex items-start gap-2.5 cursor-pointer min-h-[44px] sm:min-h-0 py-1">
          <input
            id="paste-burn-toggle"
            type="checkbox"
            checked={burnAfterReading}
            onChange={(e) => onBurnChange(e.target.checked)}
            className="h-4 w-4 mt-0.5 rounded border-outline text-primary cursor-pointer focus-visible:ring-2 focus-visible:ring-primary"
          />
          <span>
            <span className="text-label-md font-medium text-on-surface flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-error" aria-hidden="true" />
              <span>Burn after reading</span>
            </span>
            <span className="block text-[12px] font-sans text-on-surface-variant leading-snug mt-0.5">
              Self-destructs on the first authorized read.
            </span>
          </span>
        </label>

        <label htmlFor="paste-duplicate-toggle" className="flex items-center gap-2.5 cursor-pointer min-h-[44px] sm:min-h-0 py-1">
          <input
            id="paste-duplicate-toggle"
            type="checkbox"
            checked={allowDuplicate}
            onChange={(e) => onAllowDuplicateChange(e.target.checked)}
            className="h-4 w-4 rounded border-outline text-primary cursor-pointer focus-visible:ring-2 focus-visible:ring-primary"
          />
          <span className="text-body-sm text-on-surface">Allow others to fork snippet</span>
        </label>
      </div>

      {/* Inline Error Alert */}
      {errorMessage && (
        <div
          role="alert"
          className="p-2.5 rounded border border-error/40 bg-error-container text-xs text-error flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Primary Action */}
      <div className="space-y-2.5 pt-1">
        <Button
          variant="primary"
          size="lg"
          onClick={onSubmit}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 font-semibold"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
              <span>Generating link...</span>
            </span>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Create &amp; Get Link</span>
            </>
          )}
        </Button>

        <div className="flex items-center justify-between text-[11px] text-on-surface-variant font-mono px-0.5">
          <span className="inline-flex items-center gap-1">
            <Info className="w-3.5 h-3.5 text-outline shrink-0" aria-hidden="true" />
            <span>No login · Edit token included</span>
          </span>
          <span className="hidden sm:inline text-outline">Ctrl/⌘ + Enter</span>
        </div>
      </div>
    </aside>
  );
}
