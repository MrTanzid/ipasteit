"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Copy, Terminal, ArrowRight } from "lucide-react";
import { EditorToolbar } from "@/components/editor/editor-toolbar";
import { EditorStatusBar } from "@/components/editor/editor-status-bar";
import { CodeEditor } from "@/components/editor/code-editor";
import { PasteSettingsPanel } from "@/components/paste/paste-settings-panel";
import { RecentPastesTable } from "@/components/paste/recent-pastes-table";
import { createPaste, getPasteBySlug } from "@/data/pastes";
import { getAccessToken } from "@/data/auth";
import { PasteVisibility } from "@/data/types";
import { ExploreResult, queryPublicPastes } from "@/data/explore";
import { copyToClipboard, safeLocalStorageGet, safeSessionStorageSet } from "@/lib/utils";
import { detectSyntax } from "@/lib/syntax-detect";
import { encryptClientSide } from "@/lib/client-crypto";
import { sanitizeSecrets } from "@/lib/sanitize-secrets";

export interface HomeScreenProps {
  initialRecentPastes?: ExploreResult["pastes"];
  initialLanguage?: string;
  initialBurnAfterReading?: boolean;
  initialExpiration?: "never" | "10m" | "1h" | "1d" | "7d" | "30d";
  initialContent?: string;
  headline?: string;
  subheadline?: string;
}

const CURL_ONE_LINER = "cat file.log | curl -s --data-binary @- https://ipasteit.bond/api/pastes";

export function HomeScreen({
  initialRecentPastes = [],
  initialLanguage = "typescript",
  initialBurnAfterReading = false,
  initialExpiration = "1d",
  initialContent = "",
  headline = "Share code snippets and logs with zero friction",
  subheadline = "Browser AES-256-GCM encryption, burn-after-reading links, and direct /raw endpoints for terminal curl.",
}: HomeScreenProps) {
  const router = useRouter();
  const [content, setContent] = useState<string>(initialContent);
  const [language, setLanguage] = useState<string>(initialLanguage);
  const [userSelectedLanguage, setUserSelectedLanguage] = useState<boolean>(
    initialLanguage !== "typescript"
  );
  const [isWrapped, setIsWrapped] = useState<boolean>(false);
  const [title, setTitle] = useState<string>("");
  const [visibility, setVisibility] = useState<PasteVisibility>("unlisted");
  const [expiration, setExpiration] = useState<string>(initialExpiration);
  const [isPasswordProtected, setIsPasswordProtected] = useState<boolean>(false);
  const [password, setPassword] = useState<string>("");
  const [burnAfterReading, setBurnAfterReading] = useState<boolean>(initialBurnAfterReading);
  const [allowDuplicate, setAllowDuplicate] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isZenMode, setIsZenMode] = useState<boolean>(false);
  const [recentPastes, setRecentPastes] = useState<ExploreResult["pastes"]>(initialRecentPastes);
  const [scrubNotice, setScrubNotice] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedCurl, setCopiedCurl] = useState<boolean>(false);

  useEffect(() => {
    if (initialRecentPastes.length === 0) {
      queryPublicPastes({ limit: 5 })
        .then((res) => setRecentPastes(res.pastes))
        .catch(() => {});
    }

    if (typeof window !== "undefined") {
      const savedDefaults = safeLocalStorageGet("ipasteit_defaults");
      if (savedDefaults && initialLanguage === "typescript" && !initialBurnAfterReading && initialExpiration === "1d") {
        try {
          const parsed = JSON.parse(savedDefaults);
          if (parsed.syntax) setLanguage(parsed.syntax);
          if (parsed.expiration) setExpiration(parsed.expiration);
          if (parsed.visibility) setVisibility(parsed.visibility);
        } catch {}
      }

      const params = new URLSearchParams(window.location.search);
      const forkSlug = params.get("fork");
      if (forkSlug) {
        getPasteBySlug(forkSlug)
          .then((res) => {
            if (res.paste) {
              setContent(res.paste.content);
              setLanguage(res.paste.syntax);
              if (res.paste.title) {
                setTitle(`Fork of ${res.paste.title}`);
              }
            }
          })
          .catch(() => {});
      }
    }
  }, [initialRecentPastes.length]);

  const handleScrubSecrets = () => {
    const res = sanitizeSecrets(content);
    if (res.redactedCount > 0) {
      setContent(res.sanitized);
      setScrubNotice(`Redacted ${res.redactedCount} secret(s): ${res.findings.join(", ")}`);
    } else {
      setScrubNotice("No common API keys, JWTs, or DB passwords detected.");
    }
    setTimeout(() => setScrubNotice(null), 4000);
  };

  const handleFormatJson = () => {
    try {
      const parsed = JSON.parse(content);
      setContent(JSON.stringify(parsed, null, 2));
      setLanguage("json");
      setUserSelectedLanguage(true);
      setScrubNotice("JSON formatted cleanly.");
    } catch {
      setScrubNotice("Invalid JSON — check syntax before formatting.");
    }
    setTimeout(() => setScrubNotice(null), 3500);
  };

  const handleCreate = useCallback(async () => {
    setFormError(null);
    if (!content.trim()) {
      setFormError("Paste content cannot be empty. Enter or drop code first.");
      return;
    }
    if (isPasswordProtected && password.trim().length < 6) {
      setFormError("Choose a passphrase with at least 6 characters for AES-256-GCM encryption.");
      return;
    }

    setIsLoading(true);
    try {
      let payloadContent = content;
      let payloadPassword: string | undefined = undefined;
      let isClientEncrypted = false;

      if (isPasswordProtected && password) {
        const encrypted = await encryptClientSide(content, password);
        payloadContent = encrypted.encryptedContent;
        payloadPassword = encrypted.authVerifier;
        isClientEncrypted = true;
      }

      const accessToken = await getAccessToken();
      const result = await createPaste(
        {
          title,
          content: payloadContent,
          syntax: language,
          visibility,
          expiration: expiration as any,
          password: payloadPassword,
          isClientEncrypted,
          burnAfterReading,
          allowDuplicate,
        },
        null,
        accessToken
      );

      if (result.managementToken) {
        safeSessionStorageSet(`pb_mgmt_${result.slug}`, result.managementToken);
      }
      safeSessionStorageSet(
        `pb_meta_${result.slug}`,
        JSON.stringify({ ...result, lineCount: content.split("\n").length })
      );
      router.push(`/p/${result.slug}/created`);
    } catch (err: any) {
      setFormError(err.message || "Unable to create paste. Check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  }, [
    content,
    isPasswordProtected,
    password,
    title,
    language,
    visibility,
    expiration,
    burnAfterReading,
    allowDuplicate,
    router,
  ]);

  const handleCopyCurl = async () => {
    const ok = await copyToClipboard(CURL_ONE_LINER);
    if (ok) {
      setCopiedCurl(true);
      setTimeout(() => setCopiedCurl(false), 2000);
    }
  };

  return (
    <main className="flex-1 w-full max-w-[1440px] mx-auto px-space-md md:px-margin-lg py-space-md md:py-space-lg space-y-space-lg">
      {/* Compact Operate-Mode Header */}
      <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 border-b border-outline-variant pb-3">
        <div className="space-y-0.5">
          <h1 className="text-headline-md md:text-headline-lg font-semibold text-on-surface tracking-tight text-balance">
            {headline}
          </h1>
          <p className="text-body-sm md:text-body-md text-on-surface-variant text-pretty">
            {subheadline}
          </p>
        </div>
        <div className="hidden lg:flex items-center gap-2 text-[11px] font-mono text-on-surface-variant shrink-0">
          <span>Drop file to load</span>
          <span className="text-outline-variant">·</span>
          <span>Ctrl/⌘+Enter to publish</span>
        </div>
      </div>

      {/* Live status feedback region */}
      <div role="status" aria-live="polite">
        {scrubNotice && (
          <div className="px-3 py-2 rounded border border-primary/40 bg-primary/10 text-xs font-mono text-on-surface flex items-center gap-2">
            <Check className="w-4 h-4 text-primary shrink-0" />
            <span>{scrubNotice}</span>
          </div>
        )}
      </div>

      {/* Main Two-Pane Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        <section
          aria-label="Code editor"
          className="lg:col-span-8 flex flex-col bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden"
        >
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
              setFormError(null);
            }}
            onScrubSecrets={handleScrubSecrets}
            onFormatJson={language === "json" ? handleFormatJson : undefined}
            isZenMode={isZenMode}
            onToggleZen={() => setIsZenMode(!isZenMode)}
          />
          <CodeEditor
            value={content}
            onChange={(newVal) => {
              setContent(newVal);
              if (formError) setFormError(null);
              if (!userSelectedLanguage && newVal.trim().length > 15) {
                const detected = detectSyntax(newVal);
                if (detected && detected !== language) {
                  setLanguage(detected);
                }
              }
            }}
            language={language}
            placeholder="// Paste code, JSON, or logs here — or drag & drop a file..."
            isWrapped={isWrapped}
            isZenMode={isZenMode}
            onExitZen={() => setIsZenMode(false)}
            onSubmitShortcut={handleCreate}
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

        <div className="lg:col-span-4">
          <PasteSettingsPanel
            title={title}
            onTitleChange={setTitle}
            visibility={visibility}
            onVisibilityChange={(v) => setVisibility(v as PasteVisibility)}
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
            errorMessage={formError}
          />
        </div>
      </div>

      {/* Utilitarian Terminal Pipe Strip + Dedicated Tool Links (Replaces SaaS 3-card boilerplate) */}
      <section
        aria-label="Terminal piping and utilities"
        className="border border-outline-variant rounded-lg bg-surface-container-lowest p-space-md flex flex-col lg:flex-row lg:items-center justify-between gap-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 min-w-0">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-on-surface shrink-0">
            <Terminal className="w-4 h-4 text-primary" aria-hidden="true" />
            <span>Pipe via cURL:</span>
          </span>
          <div className="flex items-center gap-2 bg-surface-container-low border border-outline-variant rounded px-2.5 py-1.5 font-mono text-xs text-on-surface overflow-x-auto">
            <code className="whitespace-nowrap select-all">{CURL_ONE_LINER}</code>
            <button
              type="button"
              onClick={handleCopyCurl}
              aria-label="Copy curl command"
              className="text-primary hover:underline text-[11px] shrink-0 flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1"
            >
              {copiedCurl ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCurl ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>

        <nav aria-label="Quick tools" className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono">
          <Link href="/tools/curl-pastebin" className="text-primary hover:underline inline-flex items-center gap-1">
            <span>cURL Builder</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </Link>
          <Link href="/tools/burn-after-reading" className="text-on-surface-variant hover:text-primary hover:underline">
            Burn-on-Read
          </Link>
          <Link href="/tools/log-sanitizer" className="text-on-surface-variant hover:text-primary hover:underline">
            Log Sanitizer
          </Link>
          <Link href="/tools/share-json" className="text-on-surface-variant hover:text-primary hover:underline">
            Format JSON
          </Link>
          <Link href="/alternatives/pastebin-alternative" className="text-on-surface-variant hover:text-primary hover:underline">
            vs Pastebin
          </Link>
        </nav>
      </section>

      {/* Recent Public Pastes */}
      <RecentPastesTable pastes={recentPastes} />
    </main>
  );
}

export default HomeScreen;
