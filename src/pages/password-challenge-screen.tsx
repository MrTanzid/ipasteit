"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Lock, Eye, EyeOff, Shield, AlertCircle, LockOpen } from "lucide-react";
import { SubHeaderBar } from "@/components/layout/sub-header-bar";
import { Button } from "@/components/ui/button";
import { unlockPaste } from "@/data/pastes";
import { Paste } from "@/data/types";
import { formatDateRel, formatExpiry } from "@/lib/utils";

export interface PasswordChallengeScreenProps {
  slug: string;
  paste: Paste;
  onUnlocked: (unlockedPaste: Paste) => void;
}

const defaultMockPaste: Paste = {
  id: "mock-paste",
  slug: "k82v9x",
  user_id: null,
  title: "encrypted_snippet.ts",
  content: "",
  syntax: "typescript",
  visibility: "unlisted",
  is_discoverable: false,
  password_hash: "hash",
  expires_at: new Date(Date.now() + 86400000).toISOString(),
  burn_after_reading: false,
  consumed_at: null,
  allow_duplicate: true,
  deletion_token_hash: null,
  view_count: 12,
  status: "active",
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

export function PasswordChallengeScreen({
  slug = "k82v9x",
  paste = defaultMockPaste,
  onUnlocked = () => {},
}: Partial<PasswordChallengeScreenProps> = {}) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || attempts >= 5) return;

    setLoading(true);
    setError(false);
    try {
      const unlocked = await unlockPaste(slug, password);
      if (unlocked) {
        onUnlocked(unlocked);
      } else {
        setError(true);
        setAttempts((prev) => prev + 1);
      }
    } catch {
      setError(true);
      setAttempts((prev) => prev + 1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SubHeaderBar
        breadcrumbs={[
          { label: "pastes", href: "/explore" },
          { label: "p", href: "/explore" },
          { label: slug },
        ]}
        tag="Password Protected"
        tagVariant="warning"
      />

      <main className="flex-1 flex flex-col items-center justify-center p-space-md md:p-margin-lg">
        <div className="w-full max-w-xl flex flex-col gap-space-lg">
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 sm:p-8 flex flex-col gap-6">
            {/* Header & Lock Icon */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded border border-outline-variant bg-surface-container-low flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <h1 className="text-headline-md font-semibold text-on-surface tracking-tight">
                  This paste is password protected
                </h1>
                <p className="text-body-md text-on-surface-variant mt-1">
                  The author has secured this paste with a passphrase. Decryption occurs client-side once authenticated.
                </p>
              </div>
            </div>

            {/* Safe Public Metadata Strip */}
            <div className="border border-outline-variant bg-surface-container-low rounded p-3 text-[12px] font-sans">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <span className="text-on-surface-variant block text-[11px]">Paste</span>
                  <span className="text-on-surface font-mono font-medium">{slug}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant block text-[11px]">Created</span>
                  <span className="text-on-surface font-mono">{formatDateRel(paste.created_at)}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant block text-[11px]">Expires</span>
                  <span className="text-on-surface">{formatExpiry(paste.expires_at)}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant block text-[11px]">Protection</span>
                  <span className="text-on-surface font-medium">Passphrase</span>
                </div>
              </div>
            </div>

            {/* Challenge Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="passphrase-input"
                  className="text-label-md text-on-surface font-medium flex items-center justify-between"
                >
                  <span>Enter Paste Passphrase</span>
                  <span className="font-mono text-secondary text-[11px]">Required for decryption</span>
                </label>
                <div className="relative">
                  <input
                    id="passphrase-input"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password to decrypt..."
                    disabled={attempts >= 5 || loading}
                    autoFocus
                    className="w-full bg-surface-container-lowest border border-outline-variant rounded px-3 py-2 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-secondary hover:text-on-surface p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Error Notice */}
              {error && (
                <div className="flex items-start gap-2 bg-error-container/40 border border-error/30 rounded p-2.5 text-body-sm text-on-error-container">
                  <AlertCircle className="w-4 h-4 text-error shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Decryption failed:</span> Incorrect passphrase supplied. Check your key and retry.
                  </div>
                </div>
              )}

              {/* Rate Limit Notice */}
              <div className="flex items-center justify-between text-body-sm text-secondary px-0.5">
                <span className="flex items-center gap-1 text-[11px] font-mono">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Max 5 attempts before rate limit</span>
                </span>
                <span className="text-[11px] font-mono text-outline">Attempt {attempts}/5</span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={attempts >= 5 || loading}
                  className="w-full sm:flex-1 py-2.5 flex items-center justify-center gap-2 font-medium"
                >
                  <LockOpen className="w-4 h-4" />
                  <span>{loading ? "Unlocking..." : "Unlock Paste"}</span>
                </Button>
                <Link href="/" className="w-full sm:w-auto">
                  <Button variant="secondary" size="md" className="w-full sm:w-auto py-2.5">
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}

export default PasswordChallengeScreen;
