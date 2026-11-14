"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { User, Shield, Sliders, AlertTriangle } from "lucide-react";
import { SubHeaderBar } from "@/components/layout/sub-header-bar";
import { Button } from "@/components/ui/button";
import { copyToClipboard } from "@/lib/utils";
import { getCurrentUser } from "@/data/auth";
import { UserProfile } from "@/data/types";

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
  }, []);

  const handleSave = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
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
            Configure global paste defaults, encryption preferences, and API credentials.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-outline-variant font-mono text-[12px]">
          <button
            onClick={() => setActiveTab("preferences")}
            className={`py-2 px-4 border-b-2 font-medium transition-colors ${
              activeTab === "preferences"
                ? "border-primary text-primary font-semibold"
                : "border-transparent text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Paste Defaults
          </button>
          <button
            onClick={() => setActiveTab("security")}
            className={`py-2 px-4 border-b-2 font-medium transition-colors ${
              activeTab === "security"
                ? "border-primary text-primary font-semibold"
                : "border-transparent text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Security & API Keys
          </button>
          <button
            onClick={() => setActiveTab("danger")}
            className={`py-2 px-4 border-b-2 font-medium transition-colors ${
              activeTab === "danger"
                ? "border-error text-error font-semibold"
                : "border-transparent text-on-surface-variant hover:text-error"
            }`}
          >
            Danger Zone
          </button>
        </div>

        {/* Tab Contents */}
        {activeTab === "preferences" && (
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 space-y-6">
            <h2 className="text-headline-sm font-semibold text-on-surface flex items-center gap-2">
              <Sliders className="w-4 h-4 text-primary" />
              <span>Default Creation Parameters</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-label-md font-medium text-on-surface mb-1">
                  Default Syntax
                </label>
                <select
                  value={defaultSyntax}
                  onChange={(e) => setDefaultSyntax(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded p-2 text-body-sm text-on-surface"
                >
                  <option value="typescript">TypeScript</option>
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python</option>
                  <option value="go">Go</option>
                  <option value="rust">Rust</option>
                  <option value="plaintext">Plain Text</option>
                </select>
              </div>

              <div>
                <label className="block text-label-md font-medium text-on-surface mb-1">
                  Default Expiration
                </label>
                <select
                  value={defaultExpiration}
                  onChange={(e) => setDefaultExpiration(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded p-2 text-body-sm text-on-surface"
                >
                  <option value="10m">10 Minutes</option>
                  <option value="1h">1 Hour</option>
                  <option value="1d">1 Day</option>
                  <option value="7d">7 Days</option>
                  <option value="never">Never (Persistent)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="primary" onClick={handleSave}>
                Save Preferences
              </Button>
              {savedNotice && (
                <span className="font-mono text-tertiary text-[12px]">Preferences saved!</span>
              )}
            </div>
          </div>
        )}

        {activeTab === "security" && (
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-6 space-y-6">
            <h2 className="text-headline-sm font-semibold text-on-surface flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              <span>Security & CLI API Tokens</span>
            </h2>

            <div className="space-y-3">
              <label className="block text-label-md font-medium text-on-surface">
                Primary CLI Access Token
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="password"
                  readOnly
                  value="pb_live_tok_9f81a7b6c5e4d3"
                  className="w-full bg-surface-container-low border border-outline-variant rounded p-2 font-mono text-[12px] text-on-surface"
                />
                <Button
                  variant="secondary"
                  onClick={async () => {
                    await copyToClipboard("pb_live_tok_9f81a7b6c5e4d3");
                    alert("Token copied to clipboard!");
                  }}
                >
                  Copy
                </Button>
              </div>
              <p className="font-mono text-[11px] text-outline">
                Use with <code>export IPASTEIT_TOKEN=...</code> or with the standalone Go CLI.
              </p>
            </div>
          </div>
        )}

        {activeTab === "danger" && (
          <div className="bg-surface-container-lowest border border-error/40 rounded p-6 space-y-4">
            <h2 className="text-headline-sm font-semibold text-error flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-error" />
              <span>Danger Zone</span>
            </h2>
            <p className="text-body-sm text-on-surface-variant">
              Permanently purge your account, invalidate all active API keys, and expunge all your associated private pastes.
            </p>
            <Button
              variant="destructive"
              onClick={() => {
                if (confirm("Are you ABSOLUTELY sure you want to permanently delete your developer account?")) {
                  alert("Account deletion request logged.");
                }
              }}
            >
              Delete Developer Account
            </Button>
          </div>
        )}
      </main>
    </>
  );
}

export default DashboardSettingsScreen;
