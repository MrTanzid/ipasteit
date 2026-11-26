"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Terminal, Copy, Check, ArrowRight, Flame } from "lucide-react";
import { SubHeaderBar } from "@/components/layout/sub-header-bar";
import { Button } from "@/components/ui/button";
import { SUPPORTED_LANGUAGES } from "@/lib/languages";
import { copyToClipboard } from "@/lib/utils";

export function CurlBuilderTool() {
  const [title, setTitle] = useState("deploy.log");
  const [syntax, setSyntax] = useState("bash");
  const [expiration, setExpiration] = useState("1h");
  const [burn, setBurn] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [copiedAlias, setCopiedAlias] = useState(false);

  const curlCmd = [
    "cat file.log | curl -s --data-binary @-",
    title ? `  -H "x-paste-title: ${title}"` : null,
    syntax !== "plaintext" ? `  -H "x-paste-syntax: ${syntax}"` : null,
    `  -H "x-paste-expiration: ${expiration}"`,
    burn ? `  -H "x-paste-burn: true"` : null,
    "  https://ipasteit.bond/api/pastes",
  ]
    .filter(Boolean)
    .join(" \\\n");

  const shellFn = `# Add to ~/.bashrc or ~/.zshrc
ipaste() {
  curl -s --data-binary @- \\
    -H "x-paste-syntax: \${1:-plaintext}" \\
    -H "x-paste-expiration: \${2:-1d}" \\
    https://ipasteit.bond/api/pastes
}
# Usage: dmesg | tail -n 50 | ipaste bash 1h`;

  const handleCopy = async (text: string, which: "cmd" | "alias") => {
    const ok = await copyToClipboard(text);
    if (ok) {
      if (which === "cmd") {
        setCopiedCmd(true);
        setTimeout(() => setCopiedCmd(false), 2000);
      } else {
        setCopiedAlias(true);
        setTimeout(() => setCopiedAlias(false), 2000);
      }
    }
  };

  return (
    <>
      <SubHeaderBar
        breadcrumbs={[{ label: "tools", href: "/docs/cli" }, { label: "curl-pastebin" }]}
        tag="TERMINAL CLI"
        tagVariant="success"
      />

      <main className="w-full max-w-5xl mx-auto px-space-lg md:px-margin-lg py-space-xl flex-1 space-y-space-xl">
        <section className="space-y-3 border-b border-outline-variant pb-space-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-primary/10 border border-primary/30 text-xs font-mono text-primary font-medium">
            <Terminal className="w-3.5 h-3.5" />
            <span>Zero-CAPTCHA Terminal Pastebin</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
            Command Line &amp; cURL Pastebin Generator
          </h1>
          <p className="text-body-md text-on-surface-variant max-w-3xl leading-relaxed">
            Pipe terminal stdout, server logs, or git diffs directly into an instant unlisted URL using standard <code className="font-mono text-primary">curl</code>. No API keys, no Cloudflare challenges, and direct <code className="font-mono text-primary">/raw/slug</code> plain-text output.
          </p>
        </section>

        {/* Interactive Builder */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
          <div className="lg:col-span-5 p-space-lg border border-outline-variant rounded bg-surface-container-lowest space-y-4">
            <h2 className="text-headline-sm font-semibold text-on-surface">
              Configure Pipe Command
            </h2>

            <div>
              <label htmlFor="curl-title" className="block text-label-md font-medium text-on-surface mb-1">
                Paste Title
              </label>
              <input
                id="curl-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-1.5 min-h-[44px] sm:min-h-[36px] bg-surface-container-low border border-outline-variant rounded font-mono text-base sm:text-xs text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>

            <div>
              <label htmlFor="curl-syntax" className="block text-label-md font-medium text-on-surface mb-1">
                Syntax
              </label>
              <select
                id="curl-syntax"
                value={syntax}
                onChange={(e) => setSyntax(e.target.value)}
                className="w-full px-3 py-1.5 min-h-[44px] sm:min-h-[36px] bg-surface-container-low border border-outline-variant rounded font-mono text-base sm:text-xs text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="curl-exp" className="block text-label-md font-medium text-on-surface mb-1">
                Expiration
              </label>
              <select
                id="curl-exp"
                value={expiration}
                onChange={(e) => setExpiration(e.target.value)}
                className="w-full px-3 py-1.5 min-h-[44px] sm:min-h-[36px] bg-surface-container-low border border-outline-variant rounded font-mono text-base sm:text-xs text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <option value="10m">10 Minutes</option>
                <option value="1h">1 Hour</option>
                <option value="1d">1 Day</option>
                <option value="7d">7 Days</option>
                <option value="30d">30 Days</option>
                <option value="never">Never</option>
              </select>
            </div>

            <label className="flex items-center gap-2 cursor-pointer min-h-[44px] sm:min-h-0 pt-1">
              <input
                type="checkbox"
                checked={burn}
                onChange={(e) => setBurn(e.target.checked)}
                className="h-4 w-4 rounded border-outline text-primary"
              />
              <span className="text-body-sm text-on-surface flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-error" />
                <span>Burn after reading</span>
              </span>
            </label>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="p-space-lg border border-outline-variant rounded bg-surface-container-lowest space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold text-on-surface">
                  Generated cURL Upload Command
                </span>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleCopy(curlCmd, "cmd")}
                  className="gap-1.5 font-mono text-xs"
                >
                  {copiedCmd ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCmd ? "Copied" : "Copy Command"}</span>
                </Button>
              </div>
              <pre className="p-3.5 rounded bg-surface-container border border-outline-variant font-mono text-xs text-on-surface overflow-x-auto">
                <code>{curlCmd}</code>
              </pre>
              <p className="text-xs text-on-surface-variant">
                Returns the shareable link directly to stdout plus <code className="font-mono">X-Paste-Raw</code> and <code className="font-mono">X-Paste-Management-Token</code> response headers.
              </p>
            </div>

            <div className="p-space-lg border border-outline-variant rounded bg-surface-container-lowest space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold text-on-surface">
                  Bash / Zsh Shell Helper Function
                </span>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleCopy(shellFn, "alias")}
                  className="gap-1.5 font-mono text-xs"
                >
                  {copiedAlias ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedAlias ? "Copied" : "Copy Function"}</span>
                </Button>
              </div>
              <pre className="p-3.5 rounded bg-surface-container border border-outline-variant font-mono text-xs text-on-surface overflow-x-auto">
                <code>{shellFn}</code>
              </pre>
            </div>
          </div>
        </section>

        <section className="flex flex-wrap gap-3 pt-2">
          <Link href="/">
            <Button variant="primary" className="gap-2 font-mono text-xs">
              <span>Open Web Code Editor</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
          <Link href="/docs/cli">
            <Button variant="secondary" className="gap-2 font-mono text-xs">
              <span>Read Full CLI Documentation</span>
            </Button>
          </Link>
        </section>
      </main>
    </>
  );
}
