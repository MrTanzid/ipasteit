"use client";

import React, { useState } from "react";
import { Sliders, Lock, Flame, Info, Send, Eye, EyeOff } from "lucide-react";
import { PasteVisibility } from "@/data/types";
import { Button } from "../ui/button";

export interface PasteSettingsProps {
  title: string;
  onTitleChange: (val: string) => void;
  visibility: PasteVisibility;
  onVisibilityChange: (val: PasteVisibility) => void;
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
}: PasteSettingsProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <aside className="bg-surface-container-lowest border border-outline-variant rounded p-space-md space-y-space-md">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-outline-variant pb-space-sm">
        <h2 className="text-headline-sm font-semibold text-on-surface">Paste Settings</h2>
        <Sliders className="w-4 h-4 text-outline" />
      </div>

      {/* Paste Title */}
      <div>
        <label htmlFor="paste-title" className="block text-label-md text-on-surface font-medium mb-1">
          Paste Title
        </label>
        <input
          id="paste-title"
          type="text"
          maxLength={100}
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Optional paste title (e.g. deploy_script.sh)"
          className="w-full px-space-sm py-1.5 bg-surface-container-lowest border border-outline-variant rounded text-body-md text-on-surface placeholder:text-outline-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
        />
      </div>

      {/* Visibility Selector */}
      <div>
        <label className="block text-label-md text-on-surface font-medium mb-1">Visibility</label>
        <div className="grid grid-cols-3 gap-1 p-1 bg-surface-container-low border border-outline-variant rounded font-mono text-[11px]">
          {(["public", "unlisted", "private"] as PasteVisibility[]).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => onVisibilityChange(v)}
              className={`py-1.5 px-1 rounded text-center capitalize transition-all min-h-[34px] flex items-center justify-center font-medium ${
                visibility === v
                  ? "bg-surface-container-lowest text-primary font-semibold border border-outline-variant shadow-sm"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
        <p className="text-[12px] font-sans text-on-surface-variant mt-1.5">
          {visibility === "unlisted" && "Unlisted: only people with the link can view."}
          {visibility === "public" && "Public: visible in the explore stream and search."}
          {visibility === "private" && "Private: accessible only to your account."}
        </p>
      </div>

      {/* Expiration Options */}
      <div>
        <label htmlFor="paste-expiration" className="block text-label-md text-on-surface font-medium mb-1">
          Expiration
        </label>
        <select
          id="paste-expiration"
          value={expiration}
          onChange={(e) => onExpirationChange(e.target.value)}
          className="w-full px-space-sm py-1.5 bg-surface-container-lowest border border-outline-variant rounded text-body-md text-on-surface focus:outline-none focus:border-primary"
        >
          <option value="never">Never</option>
          <option value="10m">10 Minutes</option>
          <option value="1h">1 Hour</option>
          <option value="1d">1 Day</option>
          <option value="7d">7 Days</option>
          <option value="30d">30 Days</option>
        </select>
      </div>

      {/* Password Protection */}
      <div className="border-t border-outline-variant pt-space-sm space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-label-md text-on-surface font-medium flex items-center gap-1.5 cursor-pointer">
            <Lock className="w-3.5 h-3.5 text-outline" />
            <span>Protect with password</span>
          </label>
          <input
            type="checkbox"
            checked={isPasswordProtected}
            onChange={(e) => onTogglePassword(e.target.checked)}
            className="h-4 w-4 rounded border-outline text-primary focus:ring-0 cursor-pointer"
          />
        </div>

        {isPasswordProtected && (
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => onPasswordChange(e.target.value)}
              placeholder="Enter paste passphrase"
              className="w-full px-space-sm py-1 bg-surface-container-low border border-outline-variant rounded text-body-sm text-on-surface placeholder:text-outline-variant focus:outline-none focus:border-primary pr-8"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1.5 text-outline hover:text-on-surface"
              title="Reveal passphrase"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        )}
      </div>

      {/* Burn After Reading */}
      <div className="border-t border-outline-variant pt-space-sm">
        <label className="flex items-start gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={burnAfterReading}
            onChange={(e) => onBurnChange(e.target.checked)}
            className="h-4 w-4 mt-0.5 rounded border-outline text-primary focus:ring-0 cursor-pointer"
          />
          <div>
            <span className="block text-label-md font-medium text-on-surface flex items-center gap-1">
              <Flame className="w-4 h-4 text-error" />
              <span>Burn after reading</span>
            </span>
            <span className="block text-[12px] font-sans text-on-surface-variant leading-tight mt-0.5">
              Paste self-destructs immediately after the first successful read.
            </span>
          </div>
        </label>
      </div>

      {/* Allow Duplication */}
      <div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={allowDuplicate}
            onChange={(e) => onAllowDuplicateChange(e.target.checked)}
            className="h-4 w-4 rounded border-outline text-primary focus:ring-0 cursor-pointer"
          />
          <span className="text-body-sm text-on-surface">Allow others to fork or duplicate</span>
        </label>
      </div>

      {/* Anonymous Management Note */}
      <div className="p-2.5 bg-surface-container-low border border-outline-variant rounded flex items-start gap-2">
        <Info className="w-4 h-4 text-on-surface-variant mt-0.5 shrink-0" />
        <p className="text-[12px] font-sans text-on-surface-variant leading-relaxed">
          <strong className="text-on-surface font-medium">Anonymous paste:</strong> A private management token will be generated on the next screen so you can edit or delete this paste anytime.
        </p>
      </div>

      {/* Main Action CTA */}
      <div className="pt-1">
        <Button
          variant="primary"
          size="lg"
          onClick={onSubmit}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 font-semibold shadow-sm"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Generating link...</span>
            </span>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Create & Get Link</span>
            </>
          )}
        </Button>
      </div>
    </aside>
  );
}

