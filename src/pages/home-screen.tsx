"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserCheck, Timer, Flame } from "lucide-react";
import { EditorToolbar } from "@/components/editor/editor-toolbar";
import { EditorStatusBar } from "@/components/editor/editor-status-bar";
import { CodeEditor } from "@/components/editor/code-editor";
import { PasteSettingsPanel } from "@/components/paste/paste-settings-panel";
import { RecentPastesTable } from "@/components/paste/recent-pastes-table";
import { createPaste, getPasteBySlug } from "@/data/pastes";
import { PasteVisibility } from "@/data/types";
import { queryPublicPastes, ExploreResult } from "@/data/explore";
import { safeSessionStorageSet } from "@/lib/utils";
import { detectSyntax } from "@/lib/syntax-detect";

export function HomeScreen() {
  const router = useRouter();
  const [content, setContent] = useState<string>("");
  const [language, setLanguage] = useState<string>("typescript");
  const [userSelectedLanguage, setUserSelectedLanguage] = useState<boolean>(false);
  const [isWrapped, setIsWrapped] = useState<boolean>(false);
  const [title, setTitle] = useState<string>("");
  const [visibility, setVisibility] = useState<PasteVisibility>("unlisted");
  const [expiration, setExpiration] = useState<string>("1d");
  const [isPasswordProtected, setIsPasswordProtected] = useState<boolean>(false);
  const [password, setPassword] = useState<string>("");
  const [burnAfterReading, setBurnAfterReading] = useState<boolean>(false);
  const [allowDuplicate, setAllowDuplicate] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isZenMode, setIsZenMode] = useState<boolean>(false);
  const [recentPastes, setRecentPastes] = useState<ExploreResult["pastes"]>([]);

  useEffect(() => {
    queryPublicPastes({ limit: 5 })
      .then((res) => setRecentPastes(res.pastes))
      .catch(() => { });

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const forkSlug = params.get("fork");
      if (forkSlug) {
        getPasteBySlug(forkSlug, { peek: true })
          .then((res) => {
            if (res.paste) {
              setContent(res.paste.content);
              setLanguage(res.paste.syntax);
              if (res.paste.title) {
                setTitle(`Fork of ${res.paste.title}`);
              }
            }
          })
          .catch(() => { });
      }
    }
  }, []);

  const handleCreate = async () => {
    if (!content.trim()) return;
    setIsLoading(true);
    try {
      const result = await createPaste({
        title,
        content,
        syntax: language,
        visibility,
        expiration: expiration as any,
        password: isPasswordProtected ? password : undefined,
        burnAfterReading,
        allowDuplicate,
      });

      if (result.managementToken) {
        safeSessionStorageSet(`pb_mgmt_${result.slug}`, result.managementToken);
      }
      safeSessionStorageSet(`pb_meta_${result.slug}`, JSON.stringify(result));
      router.push(`/p/${result.slug}/created`);
    } catch (err: any) {
      alert(err.message || "Failed to create paste");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex-1 w-full max-w-[1440px] mx-auto px-space-md md:px-margin-lg py-space-lg">
      {/* Above the fold: Clear, specific, benefit-driven headline */}
      <div className="mb-space-lg">
        <h1 className="text-headline-lg font-bold text-on-surface tracking-tight">
          Share code snippets and logs with zero friction
        </h1>
        <p className="text-body-md text-on-surface-variant mt-1.5 max-w-3xl leading-relaxed">
          Drop your code, choose an expiration date, and get an instant link. No account required, direct raw URLs for terminal curl, and optional password or burn protection.
        </p>
      </div>

      {/* Main Editor & Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        {/* Editor Area (8 cols) */}
        <section className="lg:col-span-8 flex flex-col bg-surface-container-lowest border border-outline-variant rounded overflow-hidden">
          <EditorToolbar
            language={language}
            onLanguageChange={(l) => {
              setLanguage(l);
              setUserSelectedLanguage(true);
            }}
            isWrapped={isWrapped}
            onToggleWrap={() => setIsWrapped(!isWrapped)}
            onClear={() => {
              setContent("");
              setUserSelectedLanguage(false);
            }}
            isZenMode={isZenMode}
            onToggleZen={() => setIsZenMode(!isZenMode)}
          />
          <CodeEditor
            value={content}
            onChange={(newVal) => {
              setContent(newVal);
              if (!userSelectedLanguage && newVal.trim().length > 15) {
                const detected = detectSyntax(newVal);
                if (detected && detected !== language) {
                  setLanguage(detected);
                }
              }
            }}
            language={language}
            placeholder="// Paste your code snippet, configuration, or log output here..."
            isWrapped={isWrapped}
            isZenMode={isZenMode}
            onExitZen={() => setIsZenMode(false)}
            onFileLoaded={(droppedContent, suggestedLang, filename) => {
              setContent(droppedContent);
              if (suggestedLang) {
                setLanguage(suggestedLang);
                setUserSelectedLanguage(true);
              }
              if (filename && !title) setTitle(filename);
            }}
          />
          <EditorStatusBar content={content} language={language} />
        </section>

        {/* Paste Settings (4 cols) */}
        <div className="lg:col-span-4">
          <PasteSettingsPanel
            title={title}
            onTitleChange={setTitle}
            visibility={visibility}
            onVisibilityChange={setVisibility}
            expiration={expiration}
            onExpirationChange={setExpiration}
            isPasswordProtected={isPasswordProtected}
            onTogglePassword={setIsPasswordProtected}
            password={password}
            onPasswordChange={setPassword}
            burnAfterReading={burnAfterReading}
            onBurnChange={setBurnAfterReading}
            allowDuplicate={allowDuplicate}
            onAllowDuplicateChange={setAllowDuplicate}
            onSubmit={handleCreate}
            isLoading={isLoading}
          />
        </div>
      </div>

      {/* Developer Benefits - No Eyebrows, No Numbered Cards */}
      <div className="mt-space-xl grid grid-cols-1 md:grid-cols-3 gap-space-md">
        <div className="p-space-lg bg-surface-container-lowest border border-outline-variant rounded">
          <h2 className="text-body-lg font-semibold text-on-surface mb-1">
            Raw text for terminal piping
          </h2>
          <p className="text-body-sm text-on-surface-variant mb-3 leading-relaxed">
            Every paste gets a clean, plain-text endpoint you can stream directly with curl, wget, or bash.
          </p>
          <code className="block bg-surface-container-low px-2 py-1 rounded text-[11px] font-mono text-on-surface">
            curl -s https://ipasteit.bond/raw/slug
          </code>
        </div>

        <div className="p-space-lg bg-surface-container-lowest border border-outline-variant rounded">
          <h2 className="text-body-lg font-semibold text-on-surface mb-1">
            Burn after reading
          </h2>
          <p className="text-body-sm text-on-surface-variant leading-relaxed">
            Send credentials or stack traces that vanish permanently the exact millisecond the recipient opens them.
          </p>
        </div>

        <div className="p-space-lg bg-surface-container-lowest border border-outline-variant rounded">
          <h2 className="text-body-lg font-semibold text-on-surface mb-1">
            Anonymous management
          </h2>
          <p className="text-body-sm text-on-surface-variant leading-relaxed">
            No signup needed. You receive a private management token so you can edit or delete your paste anytime.
          </p>
        </div>
      </div>

      {/* Recent Public Pastes */}
      <RecentPastesTable pastes={recentPastes} />

      {/* Objections & FAQ */}
      <section className="mt-space-lg border border-outline-variant rounded p-space-lg bg-surface-container-lowest">
        <h2 className="text-headline-sm font-semibold text-on-surface mb-space-md">
          Frequently asked questions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg text-body-sm text-on-surface-variant">
          <div>
            <h3 className="text-body-md font-semibold text-on-surface flex items-center gap-1.5 mb-1">
              <UserCheck className="w-4 h-4 text-primary" />
              <span>Do I need an account?</span>
            </h3>
            <p className="leading-relaxed">
              No account required. You can create public or unlisted pastes instantly. You receive a private management token to delete or modify your paste whenever you want.
            </p>
          </div>
          <div>
            <h3 className="text-body-md font-semibold text-on-surface flex items-center gap-1.5 mb-1">
              <Flame className="w-4 h-4 text-primary" />
              <span>How does burn-after-reading work?</span>
            </h3>
            <p className="leading-relaxed">
              When enabled, your paste is deleted from storage the instant it is loaded by a recipient. Great for one-time tokens, sensitive keys, and credentials.
            </p>
          </div>
          <div>
            <h3 className="text-body-md font-semibold text-on-surface flex items-center gap-1.5 mb-1">
              <Timer className="w-4 h-4 text-primary" />
              <span>How long do pastes stay online?</span>
            </h3>
            <p className="leading-relaxed">
              You choose the expiration: 10 minutes, 1 hour, 1 day, 7 days, or 30 days. After that window, the paste is automatically removed.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default HomeScreen;
