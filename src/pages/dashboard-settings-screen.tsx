"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Shield, Sliders, AlertTriangle, Check } from "lucide-react";
import { SubHeaderBar } from "@/components/layout/sub-header-bar";
import { Button } from "@/components/ui/button";
import { getCurrentUser, logoutUser } from "@/data/auth";
import { UserProfile } from "@/data/types";
import { safeLocalStorageGet, safeLocalStorageSet } from "@/lib/utils";

const DEFAULTS_KEY = "ipasteit_defaults";

export function DashboardSettingsScreen() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<"preferences" | "security" | "danger">("preferences");
  const [defaultVisibility, setDefaultVisibility] = useState("unlisted");
  const [defaultExpiration, setDefaultExpiration] = useState("1d");
  const [defaultSyntax, setDefaultSyntax] = useState("typescript");
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    getCurrentUser().then((u) => {
      if (!u) {
        router.push("/login");
      } else {
        setUser(u);
      }
    });

    const raw = safeLocalStorageGet(DEFAULTS_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed.syntax) setDefaultSyntax(parsed.syntax);
        if (parsed.expiration) setDefaultExpiration(parsed.expiration);
        if (parsed.visibility) setDefaultVisibility(parsed.visibility);
      } catch {}
    }
  }, [router]);

  const handleSave = () => {
    safeLocalStorageSet(
      DEFAULTS_KEY,
      JSON.stringify({
        syntax: defaultSyntax,
        expiration: defaultExpiration,
        visibility: defaultVisibility,
      })
    );
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleSignOut = async () => {
    await logoutUser();
    router.push("/login");
  };

  return (
    <>
      <SubHeaderBar
        breadcrumbs={[
          { label: "user", href: "/dashboard" },
          { label: user?.displayName || "account", href: "/dashboard" },
          { label: "settings" },
        ]}
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-space-lg md:px-margin-lg py-space-xl space-y-space-lg">
        <div>
          <h1 className="text-headline-lg font-bold text-on-surface">Account & Preferences</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            Configure local editor defaults and manage your current session.
          </p>
        </div>

        <div className="flex flex-wrap border-b border-outline-variant font-mono text-[12px]">
          <button
            type="button"
            onClick={() => setActiveTab("preferences")}
            className={`min-h-[44px] py-2 px-4 border-b-2 font-medium transition-colors ${
              activeTab === "preferences"
                ? "border-primary text-primary font-semibold"
                : "border-transparent text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Paste Defaults
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("security")}
            className={`min-h-[44px] py-2 px-4 border-b-2 font-medium transition-colors ${
              activeTab === "security"
                ? "border-primary text-primary font-semibold"
                : "border-transparent text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Account & CLI
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("danger")}
            className={`min-h-[44px] py-2 px-4 border-b-2 font-medium transition-colors ${
              activeTab === "danger"
                ? "border-error text-error font-semibold"
                : "border-transparent text-on-surface-variant hover:text-error"
            }`}
          >
            Session
          </button>
        </div>

        {activeTab === "preferences" && (
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 space-y-6">
            <h2 className="text-headline-sm font-semibold text-on-surface flex items-center gap-2">
              <Sliders className="w-4 h-4 text-primary" />
              <span>Default Creation Parameters</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="pref-syntax" className="block text-label-md font-medium text-on-surface mb-1">
                  Default Syntax
                </label>
                <select
                  id="pref-syntax"
                  value={defaultSyntax}
                  onChange={(e) => setDefaultSyntax(e.target.value)}
                  className="w-full min-h-[44px] sm:min-h-[36px] bg-surface-container-lowest border border-outline-variant rounded p-2 text-base sm:text-body-sm text-on-surface focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
                >
                  <option value="typescript">TypeScript</option>
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python</option>
                  <option value="go">Go</option>
                  <option value="rust">Rust</option>
                  <option value="json">JSON</option>
                  <option value="plaintext">Plain Text</option>
                </select>
              </div>

              <div>
                <label htmlFor="pref-expiration" className="block text-label-md font-medium text-on-surface mb-1">
                  Default Expiration
                </label>
                <select
                  id="pref-expiration"
                  value={defaultExpiration}
                  onChange={(e) => setDefaultExpiration(e.target.value)}
                  className="w-full min-h-[44px] sm:min-h-[36px] bg-surface-container-lowest border border-outline-variant rounded p-2 text-base sm:text-body-sm text-on-surface focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
                >
                  <option value="10m">10 Minutes</option>
                  <option value="1h">1 Hour</option>
                  <option value="1d">1 Day</option>
                  <option value="7d">7 Days</option>
                  <option value="30d">30 Days</option>
                  <option value="never">Never (Persistent)</option>
                </select>
              </div>

              <div>
                <label htmlFor="pref-visibility" className="block text-label-md font-medium text-on-surface mb-1">
                  Default Visibility
                </label>
                <select
                  id="pref-visibility"
                  value={defaultVisibility}
                  onChange={(e) => setDefaultVisibility(e.target.value)}
                  className="w-full min-h-[44px] sm:min-h-[36px] bg-surface-container-lowest border border-outline-variant rounded p-2 text-base sm:text-body-sm text-on-surface focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
                >
                  <option value="unlisted">Unlisted</option>
                  <option value="public">Public</option>
                  <option value="private">Private</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" onClick={handleSave}>
                Save Preferences
              </Button>
              {savedNotice && (
                <span role="status" className="font-mono text-primary text-[12px] inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  Preferences saved in browser.
                </span>
              )}
            </div>
          </div>
        )}

        {activeTab === "security" && (
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 space-y-4">
            <h2 className="text-headline-sm font-semibold text-on-surface flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              <span>Authenticated Identity & CLI Usage</span>
            </h2>

            {user && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono bg-surface-container-low border border-outline-variant rounded p-3">
                <div>
                  <span className="text-outline block">Email</span>
                  <span className="text-on-surface">{user.email}</span>
                </div>
                <div>
                  <span className="text-outline block">Role</span>
                  <span className="text-primary uppercase font-semibold">{user.role}</span>
                </div>
              </div>
            )}

            <p className="text-body-sm text-on-surface-variant">
              Create snippets directly from any terminal without API keys via <code className="font-mono text-on-surface">POST /api/pastes</code>:
            </p>
            <pre className="bg-surface-container-low border border-outline-variant rounded p-3 font-mono text-xs text-on-surface overflow-x-auto">
              cat snippet.ts | curl -s --data-binary @- https://ipasteit.bond/api/pastes
            </pre>
          </div>
        )}

        {activeTab === "danger" && (
          <div className="bg-surface-container-lowest border border-error/40 rounded p-6 space-y-4">
            <h2 className="text-headline-sm font-semibold text-error flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-error" />
              <span>Session Controls</span>
            </h2>
            <p className="text-body-sm text-on-surface-variant">
              End your active browser session on this device. For account removal requests, contact <span className="font-mono text-on-surface">support@ipasteit.bond</span>.
            </p>
            <Button variant="destructive" onClick={handleSignOut}>
              Sign Out of Session
            </Button>
          </div>
        )}
      </main>
    </>
  );
}

export default DashboardSettingsScreen;
