import type { Metadata } from "next";
import Link from "next/link";
import { Check, AlertCircle, ArrowRight, Shield, Terminal, Flame } from "lucide-react";
import { SubHeaderBar } from "@/components/layout/sub-header-bar";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "GitHub Gist Alternative — Anonymous, Encrypted & Burn-on-Read",
  description:
    "Looking for a fast GitHub Gist alternative without login walls? IPasteIt offers anonymous pastes, client-side AES-256-GCM encryption, burn-after-reading, and curl piping.",
  alternates: {
    canonical: "https://ipasteit.bond/alternatives/github-gist-alternative",
  },
  openGraph: {
    title: "GitHub Gist Alternative — Anonymous & Encrypted | IPasteIt",
    description:
      "Compare GitHub Gist vs IPasteIt for temporary logs, anonymous snippets, and zero-knowledge encrypted sharing.",
    url: "https://ipasteit.bond/alternatives/github-gist-alternative",
  },
};

export default function GithubGistAlternativePage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://ipasteit.bond/alternatives/github-gist-alternative#webpage",
        "name": "GitHub Gist Alternative — Anonymous, Encrypted & Burn-on-Read",
        "url": "https://ipasteit.bond/alternatives/github-gist-alternative",
        "publisher": { "@id": "https://ipasteit.bond/#organization" },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://ipasteit.bond" },
          { "@type": "ListItem", "position": 2, "name": "GitHub Gist Alternative", "item": "https://ipasteit.bond/alternatives/github-gist-alternative" },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SubHeaderBar
        breadcrumbs={[
          { label: "alternatives", href: "/alternatives/pastebin-alternative" },
          { label: "github-gist-alternative" },
        ]}
        tag="GIST ALTERNATIVE"
        tagVariant="success"
      />

      <main className="w-full max-w-5xl mx-auto px-space-lg md:px-margin-lg py-space-xl flex-1 space-y-space-xl">
        <section className="space-y-4 border-b border-outline-variant pb-space-xl">
          <h1 className="text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
            Anonymous &amp; Encrypted GitHub Gist Alternative
          </h1>
          <p className="text-body-md text-on-surface-variant leading-relaxed max-w-3xl">
            GitHub Gist is great for permanent Git-tracked snippets tied to your developer profile. When you need to share a quick log, config, or secret <strong>without</strong> tying it to your GitHub account—or want automatic expiration, client-side AES-256-GCM encryption, and burn-after-reading—IPasteIt fills the gap.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/">
              <Button variant="primary" className="gap-2 font-mono text-xs">
                <span>Create Anonymous Paste</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
            <Link href="/tools/curl-pastebin">
              <Button variant="secondary" className="gap-2 font-mono text-xs">
                <Terminal className="w-4 h-4" />
                <span>cURL Pipe Builder</span>
              </Button>
            </Link>
          </div>
        </section>

        <section className="overflow-x-auto border border-outline-variant rounded-lg bg-surface-container-lowest">
          <table className="w-full text-left text-xs md:text-sm">
            <thead className="bg-surface-container border-b border-outline-variant text-on-surface font-mono">
              <tr>
                <th className="py-3 px-4">Capability</th>
                <th className="py-3 px-4 text-on-surface-variant">GitHub Gist</th>
                <th className="py-3 px-4 text-primary bg-primary/5">IPasteIt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant text-on-surface-variant">
              <tr>
                <td className="py-3 px-4 font-medium text-on-surface">Account Required</td>
                <td className="py-3 px-4"><span className="inline-flex items-center gap-1.5 text-error"><AlertCircle className="w-4 h-4" /> Yes (GitHub login)</span></td>
                <td className="py-3 px-4 bg-primary/5 text-primary font-semibold"><span className="inline-flex items-center gap-1.5"><Check className="w-4 h-4" /> Zero signup required</span></td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-on-surface">Client-Side Encryption</td>
                <td className="py-3 px-4"><span className="inline-flex items-center gap-1.5 text-error"><AlertCircle className="w-4 h-4" /> Plaintext (even Secret Gists)</span></td>
                <td className="py-3 px-4 bg-primary/5 text-primary font-semibold"><span className="inline-flex items-center gap-1.5"><Check className="w-4 h-4" /> WebCrypto AES-256-GCM</span></td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-on-surface">Auto-Expiration &amp; Burn</td>
                <td className="py-3 px-4"><span className="inline-flex items-center gap-1.5 text-error"><AlertCircle className="w-4 h-4" /> Permanent until manually deleted</span></td>
                <td className="py-3 px-4 bg-primary/5 text-primary font-semibold"><span className="inline-flex items-center gap-1.5"><Check className="w-4 h-4" /> 10m–30d TTL + Burn-on-Read</span></td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-on-surface">Anonymous Edit / Delete</td>
                <td className="py-3 px-4 text-on-surface-variant">Requires GitHub auth</td>
                <td className="py-3 px-4 bg-primary/5 text-primary font-semibold"><span className="inline-flex items-center gap-1.5"><Check className="w-4 h-4" /> Private management token</span></td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-on-surface">1-Line stdin cURL</td>
                <td className="py-3 px-4 text-on-surface-variant">Requires Personal Access Token</td>
                <td className="py-3 px-4 bg-primary/5 text-primary font-semibold"><span className="inline-flex items-center gap-1.5"><Check className="w-4 h-4" /> Instant POST /api/pastes</span></td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-lg border border-outline-variant bg-surface-container space-y-1.5">
            <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold">
              <Shield className="w-4 h-4" />
              <span>ENCRYPTED SECRETS</span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Secret Gists are just unlisted Git repos. IPasteIt encrypts password pastes inside your browser before transmission.
            </p>
          </div>
          <div className="p-5 rounded-lg border border-outline-variant bg-surface-container space-y-1.5">
            <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold">
              <Flame className="w-4 h-4 text-error" />
              <span>EPHEMERAL BY DEFAULT</span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Choose 10-minute to 30-day expirations or atomic burn-after-reading so debug logs never linger forever.
            </p>
          </div>
          <div className="p-5 rounded-lg border border-outline-variant bg-surface-container space-y-1.5">
            <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold">
              <Terminal className="w-4 h-4" />
              <span>NO API TOKEN NEEDED</span>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Pipe logs straight from SSH sessions via <code className="font-mono">curl --data-binary @-</code> without provisioning OAuth tokens.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
