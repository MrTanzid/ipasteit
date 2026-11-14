"use client";

import React from "react";
import Link from "next/link";
import { SearchX, Plus, Compass, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface ExpiredPasteScreenProps {
  slug: string;
  isBurned?: boolean;
  isExpired?: boolean;
}

export function ExpiredPasteScreen({
  slug = "e7a9c1b4",
  isBurned = false,
  isExpired = true,
}: Partial<ExpiredPasteScreenProps> = {}) {
  const reasonTitle = isBurned
    ? "This paste has burned"
    : isExpired
    ? "This paste has expired"
    : "Paste not found";

  const reasonDescription = isBurned
    ? "The author enabled Burn After Reading. This snippet was permanently destroyed from storage the moment it was opened."
    : isExpired
    ? "This paste had an expiration timer and has passed its lifetime. It has been removed from storage."
    : "The requested paste does not exist, was deleted by its author, or expired.";

  return (
    <div className="flex-1 flex flex-col">
      <main className="flex-1 w-full max-w-[960px] mx-auto px-space-md md:px-margin-lg py-space-xl flex flex-col gap-space-xl justify-center">
        <div className="bg-surface-container-lowest border border-outline-variant rounded p-space-xl flex flex-col md:flex-row items-start gap-space-lg">
          <div className="w-12 h-12 border border-outline-variant bg-surface-container-low flex items-center justify-center rounded text-error shrink-0">
            <SearchX className="w-6 h-6" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 text-[12px] font-sans text-on-surface-variant">
              <span className="font-mono text-error font-semibold">404</span>
              <span>•</span>
              <span className="font-mono">/p/{slug}</span>
            </div>

            <h1 className="text-headline-lg font-bold text-on-surface tracking-tight mb-2">
              {reasonTitle}
            </h1>

            <p className="text-body-md text-on-surface-variant max-w-2xl leading-relaxed">
              {reasonDescription}
            </p>

            {/* Quick Actions */}
            <div className="mt-space-lg flex flex-wrap items-center gap-space-sm pt-space-md border-t border-outline-variant">
              <Link href="/">
                <Button variant="primary" size="md" className="flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  <span>Create a Paste</span>
                </Button>
              </Link>
              <Link href="/explore">
                <Button variant="secondary" size="md" className="flex items-center gap-2">
                  <Compass className="w-4 h-4" />
                  <span>Browse Public Pastes</span>
                </Button>
              </Link>
              <Link href="/">
                <Button variant="ghost" size="md" className="flex items-center gap-1.5 text-on-surface-variant">
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back Home</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Informational Guidance (No card nesting) */}
        <div className="p-space-lg border border-outline-variant rounded bg-surface-container-lowest">
          <h2 className="text-headline-sm font-semibold text-on-surface mb-3">
            Common reasons a paste disappears
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg text-body-sm text-on-surface-variant">
            <div>
              <strong className="block text-on-surface font-medium mb-1">Burn after reading</strong>
              <p>Self-destructs the instant a recipient loads the link. Once viewed, it cannot be opened again.</p>
            </div>
            <div>
              <strong className="block text-on-surface font-medium mb-1">Time to live expired</strong>
              <p>Pastes expire automatically after the chosen duration (10 minutes up to 30 days).</p>
            </div>
            <div>
              <strong className="block text-on-surface font-medium mb-1">Author deleted it</strong>
              <p>Anonymous authors can delete their paste using their management token, or signed-in users via their dashboard.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ExpiredPasteScreen;
