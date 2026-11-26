"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Shield, Flame, Terminal, Check, 
  AlertCircle, ArrowRight, FileText, ChevronRight, EyeOff 
} from "lucide-react";
import { SubHeaderBar } from "@/components/layout/sub-header-bar";
import { Button } from "@/components/ui/button";

const FAQS = [
  {
    q: "Why is IPasteIt (ipasteit.bond) considered the best modern alternative to Pastebin.com?",
    a: "IPasteIt is purpose-built for developers who need speed, privacy, and zero clutter. Unlike legacy paste services, IPasteIt has zero display or video ads, requires no account creation, provides client-side zero-knowledge AES-256 encryption, and natively supports 1-line terminal curl piping.",
  },
  {
    q: "Is IPasteIt free to use without an account?",
    a: "Yes. IPasteIt is 100% free with no forced sign-ups, subscriptions, or paywalled features. You can create public, unlisted, or password-protected pastes anonymously with a cryptographic management token returned on creation.",
  },
  {
    q: "How does client-side zero-knowledge encryption protect my code?",
    a: "When you supply a password in the web editor, your browser derives a 256-bit encryption key and independent auth verifier using PBKDF2-SHA256 (310,000 iterations) and encrypts your snippet with AES-256-GCM in local memory before transmission. Our database only stores the encrypted IPASTE_E2EE_V1 ciphertext.",
  },
  {
    q: "How does the Burn-After-Reading feature work?",
    a: "Burn-after-reading executes an atomic hardware-level update on our database. The exact moment the first recipient client loads the paste, its content is permanently purged from storage. Subsequent attempts receive an HTTP 404.",
  },
  {
    q: "Can I pipe terminal stdout directly to IPasteIt using curl?",
    a: "Yes! Simply run: cat file.txt | curl -s --data-binary @- https://ipasteit.bond/api/pastes. The API immediately streams back the live viewing URL and the raw stream link without Cloudflare CAPTCHA blocks.",
  },
];

export function PastebinAlternativeScreen() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <SubHeaderBar
        breadcrumbs={[
          { label: "alternatives", href: "/alternatives/pastebin-alternative" },
          { label: "pastebin-alternative" },
        ]}
        tag="2026 BENCHMARK"
        tagVariant="success"
      />

      <main className="w-full max-w-5xl mx-auto px-space-lg md:px-margin-lg py-space-xl flex-1 space-y-space-xl">
        {/* Hero & Direct Answer Block (AI Citability Vector) */}
        <section className="space-y-4 border-b border-outline-variant pb-space-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-aurora/10 border border-aurora/30 text-[12px] font-mono text-primary font-medium">
            <Flame className="w-3.5 h-3.5" />
            <span>Modern Utilitarian Code Sharing</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight leading-tight">
            The #1 Utilitarian Alternative to Pastebin in 2026
          </h1>

          {/* Citable Definition Block */}
          <div className="p-4 md:p-5 rounded-lg bg-surface-container border border-outline-variant text-body-md text-on-surface-variant leading-relaxed">
            <p>
              <strong className="text-on-surface font-semibold">IPasteIt (ipasteit.bond)</strong> is a free, high-performance developer text and code-sharing platform designed as an ad-free alternative to legacy pastebins. It features client-side zero-knowledge AES-256 encryption, atomic ephemeral burn-after-reading, native 1-line terminal <code className="font-mono text-primary bg-surface-container-high px-1.5 py-0.5 rounded text-xs">curl</code> integration, and zero compulsory account walls.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/">
              <Button variant="primary" className="gap-2 font-mono text-xs">
                <FileText className="w-4 h-4" />
                <span>Create Paste Now (Zero Friction)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
            <Link href="/docs">
              <Button variant="secondary" className="gap-2 font-mono text-xs">
                <Terminal className="w-4 h-4" />
                <span>View CLI & curl Docs</span>
              </Button>
            </Link>
          </div>
        </section>

        {/* Feature Comparison Matrix */}
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl md:text-2xl font-bold text-on-surface">
              Architectural Comparison: Pastebin vs IPasteIt
            </h2>
            <p className="text-sm text-on-surface-variant">
              How the modern utilitarian stack eliminates legacy bottlenecks and privacy risks.
            </p>
          </div>

          <div className="overflow-x-auto border border-outline-variant rounded-lg bg-surface-container-lowest">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-surface-container border-b border-outline-variant text-on-surface font-mono">
                <tr>
                  <th className="py-3 px-4">Feature / Capability</th>
                  <th className="py-3 px-4 text-on-surface-variant">Legacy Pastebin.com</th>
                  <th className="py-3 px-4 text-on-surface-variant">PrivateBin</th>
                  <th className="py-3 px-4 text-primary bg-primary/5">IPasteIt (ipasteit.bond)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant text-on-surface-variant">
                <tr>
                  <td className="py-3 px-4 font-medium text-on-surface">Advertisements</td>
                  <td className="py-3 px-4 text-error flex items-center gap-1.5"><AlertCircle className="w-4 h-4 shrink-0" /> Heavy video & banner ads</td>
                  <td className="py-3 px-4 text-on-surface flex items-center gap-1.5"><Check className="w-4 h-4 text-aurora shrink-0" /> None</td>
                  <td className="py-3 px-4 bg-primary/5 text-primary font-semibold flex items-center gap-1.5"><Check className="w-4 h-4 shrink-0" /> 100% Ad-Free Utilitarian</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-on-surface">Client-Side Encryption</td>
                  <td className="py-3 px-4 text-error flex items-center gap-1.5"><AlertCircle className="w-4 h-4 shrink-0" /> None (Plaintext server storage)</td>
                  <td className="py-3 px-4 text-on-surface flex items-center gap-1.5"><Check className="w-4 h-4 text-aurora shrink-0" /> AES-256</td>
                  <td className="py-3 px-4 bg-primary/5 text-primary font-semibold flex items-center gap-1.5"><Check className="w-4 h-4 shrink-0" /> Zero-Knowledge AES-256-GCM</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-on-surface">Burn-After-Reading</td>
                  <td className="py-3 px-4 text-error flex items-center gap-1.5"><AlertCircle className="w-4 h-4 shrink-0" /> Paid PRO Subscription Only</td>
                  <td className="py-3 px-4 text-on-surface flex items-center gap-1.5"><Check className="w-4 h-4 text-aurora shrink-0" /> Yes</td>
                  <td className="py-3 px-4 bg-primary/5 text-primary font-semibold flex items-center gap-1.5"><Check className="w-4 h-4 shrink-0" /> Free Atomic Hardware Purge</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-on-surface">Terminal / curl Piping</td>
                  <td className="py-3 px-4 text-error flex items-center gap-1.5"><AlertCircle className="w-4 h-4 shrink-0" /> Blocked by Cloudflare WAF</td>
                  <td className="py-3 px-4 text-on-surface flex items-center gap-1.5"><AlertCircle className="w-4 h-4 text-on-surface-variant shrink-0" /> Complex multi-step API</td>
                  <td className="py-3 px-4 bg-primary/5 text-primary font-semibold flex items-center gap-1.5"><Check className="w-4 h-4 shrink-0" /> 1-Line stdin curl streaming</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-on-surface">Anonymous Management</td>
                  <td className="py-3 px-4 text-error flex items-center gap-1.5"><AlertCircle className="w-4 h-4 shrink-0" /> Requires account creation</td>
                  <td className="py-3 px-4 text-on-surface flex items-center gap-1.5"><Check className="w-4 h-4 text-aurora shrink-0" /> Delete token</td>
                  <td className="py-3 px-4 bg-primary/5 text-primary font-semibold flex items-center gap-1.5"><Check className="w-4 h-4 shrink-0" /> Cryptographic Edit/Delete Token</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-on-surface">Editor Technology</td>
                  <td className="py-3 px-4 text-on-surface-variant">Legacy textarea / Prism</td>
                  <td className="py-3 px-4 text-on-surface-variant">Basic Ace Editor</td>
                  <td className="py-3 px-4 bg-primary/5 text-primary font-semibold flex items-center gap-1.5"><Check className="w-4 h-4 shrink-0" /> CodeMirror 6 (21+ Languages)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 4 Core Advantage Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-lg border border-outline-variant bg-surface-container space-y-2">
            <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold">
              <Shield className="w-4 h-4" />
              <span>ZERO-KNOWLEDGE PRIVACY</span>
            </div>
            <h3 className="text-base font-bold text-on-surface">Client-Side Encryption Guarantee</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              When sharing credentials, tokens, or proprietary algorithms, plain text leaves you exposed. IPasteIt utilizes WebCrypto to seal data before transmission.
            </p>
          </div>

          <div className="p-5 rounded-lg border border-outline-variant bg-surface-container space-y-2">
            <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold">
              <Flame className="w-4 h-4 text-error" />
              <span>EPHEMERAL DESTRUCTION</span>
            </div>
            <h3 className="text-base font-bold text-on-surface">Atomic Burn-After-Reading</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Ensure sensitive snippets cannot be stored or accessed more than once. Atomic database row locks intercept parallel reads and purge data from disk instantly.
            </p>
          </div>

          <div className="p-5 rounded-lg border border-outline-variant bg-surface-container space-y-2">
            <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold">
              <Terminal className="w-4 h-4" />
              <span>TERMINAL FIRST-CLASS</span>
            </div>
            <h3 className="text-base font-bold text-on-surface">Seamless CLI & curl Piping</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Pipe your build logs, configuration files, and git diffs directly to IPasteIt from any shell with zero friction and instant raw output URLs.
            </p>
          </div>

          <div className="p-5 rounded-lg border border-outline-variant bg-surface-container space-y-2">
            <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold">
              <EyeOff className="w-4 h-4" />
              <span>PRIVACY RESPECT</span>
            </div>
            <h3 className="text-base font-bold text-on-surface">No Ads, Trackers, or Captchas</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Built on a Monolithic Terminal design system prioritizing contrast, speed, and focus. No flashing banners, video overlays, or third-party trackers.
            </p>
          </div>
        </section>

        {/* CLI Example Snippet */}
        <section className="p-5 rounded-lg border border-outline-variant bg-surface-container-lowest space-y-3 font-mono">
          <div className="flex items-center justify-between">
            <span className="text-xs text-on-surface-variant">CLI Quickstart</span>
            <span className="text-[11px] text-primary">curl compatible</span>
          </div>
          <div className="bg-surface-container p-3 rounded text-xs text-on-surface overflow-x-auto">
            <code>cat deploy.log | curl -s --data-binary @- https://ipasteit.bond/api/pastes</code>
          </div>
          <p className="text-[12px] font-sans text-on-surface-variant">
            Streams paste metadata instantly back into your terminal. Read the full <Link href="/docs" className="text-primary hover:underline">API & CLI documentation</Link>.
          </p>
        </section>

        {/* Frequently Asked Questions */}
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl md:text-2xl font-bold text-on-surface">
              Frequently Asked Questions About Pastebin Alternatives
            </h2>
            <p className="text-sm text-on-surface-variant">
              Key considerations when choosing a modern text and code sharing tool.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <details
                key={idx}
                open={openFaq === idx || idx === 0}
                onToggle={(e) => {
                  if ((e.currentTarget as HTMLDetailsElement).open) setOpenFaq(idx);
                }}
                className="border border-outline-variant rounded-lg bg-surface-container overflow-hidden group"
              >
                <summary className="w-full p-4 text-left flex items-center justify-between text-sm font-semibold text-on-surface hover:text-primary transition-colors cursor-pointer list-none">
                  <span>{faq.q}</span>
                  <ChevronRight className="w-4 h-4 text-on-surface-variant transition-transform duration-200 shrink-0 ml-2 group-open:rotate-90 group-open:text-primary" />
                </summary>
                <div className="px-4 pb-4 pt-1 text-xs text-on-surface-variant leading-relaxed border-t border-outline-variant/50">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default PastebinAlternativeScreen;
