import React from "react";
import Link from "next/link";
import { BrandLogo } from "../ui/brand-logo";

export function Footer() {
  return (
    <footer className="w-full pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] px-space-lg md:px-margin-lg border-t border-outline-variant bg-surface mt-auto">
      <div className="max-w-[1440px] mx-auto space-y-6">
        {/* Top Row: Brand & Status */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-outline-variant pb-6">
          <div className="space-y-1">
            <BrandLogo size="sm" showDomain />
            <p className="text-body-sm text-on-surface-variant max-w-xl">
              Utilitarian developer text and code sharing platform with ephemeral burn-after-reading, client-side zero-knowledge encryption, and instant terminal curl streaming.
            </p>
          </div>

          <div className="flex items-center gap-2 text-[12px] font-mono text-on-surface-variant bg-surface-container px-3 py-1.5 rounded border border-outline-variant">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-on-surface font-semibold">Status:</span> All systems operational
          </div>
        </div>

        {/* Middle Row: Categorized Internal Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-[13px] font-sans">
          {/* Col 1: Platform */}
          <div className="space-y-2.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-primary font-bold">Platform</span>
            <ul className="space-y-1.5">
              <li><Link href="/" className="text-on-surface-variant hover:text-on-surface transition-colors">Create Paste</Link></li>
              <li><Link href="/alternatives/pastebin-alternative" className="text-primary hover:text-on-surface transition-colors font-medium">Pastebin Alternative (2026)</Link></li>
              <li><Link href="/alternatives/github-gist-alternative" className="text-on-surface-variant hover:text-on-surface transition-colors">GitHub Gist Alternative</Link></li>
              <li><Link href="/tools/curl-pastebin" className="text-on-surface-variant hover:text-on-surface transition-colors">cURL Pastebin Builder</Link></li>
              <li><Link href="/tools/burn-after-reading" className="text-on-surface-variant hover:text-on-surface transition-colors">Burn-After-Reading Tool</Link></li>
              <li><Link href="/tools/share-json" className="text-on-surface-variant hover:text-on-surface transition-colors">Share &amp; Format JSON</Link></li>
              <li><Link href="/tools/log-sanitizer" className="text-on-surface-variant hover:text-on-surface transition-colors">Log Secret Sanitizer</Link></li>
              <li><Link href="/explore" className="text-on-surface-variant hover:text-on-surface transition-colors">Explore Public Pastes</Link></li>
              <li><Link href="/docs" className="text-on-surface-variant hover:text-on-surface transition-colors">API &amp; CLI Documentation</Link></li>
              <li><Link href="/blog" className="text-on-surface-variant hover:text-on-surface transition-colors">Engineering Journal</Link></li>
              <li><Link href="/faq" className="text-on-surface-variant hover:text-on-surface transition-colors">Frequently Asked Questions</Link></li>
            </ul>
          </div>

          {/* Col 2: Legal & Compliance */}
          <div className="space-y-2.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-primary font-bold">Legal & Policies</span>
            <ul className="space-y-1.5">
              <li><Link href="/privacy" className="text-on-surface-variant hover:text-on-surface transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-on-surface-variant hover:text-on-surface transition-colors">Terms of Service</Link></li>
              <li><Link href="/acceptable-use" className="text-on-surface-variant hover:text-on-surface transition-colors">Acceptable Use Policy</Link></li>
              <li><Link href="/cookies" className="text-on-surface-variant hover:text-on-surface transition-colors">Cookie & Storage Policy</Link></li>
              <li><Link href="/dmca" className="text-on-surface-variant hover:text-on-surface transition-colors">DMCA Takedown Notice</Link></li>
            </ul>
          </div>

          {/* Col 3: Trust & Security */}
          <div className="space-y-2.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-primary font-bold">Trust & SecOps</span>
            <ul className="space-y-1.5">
              <li><Link href="/security" className="text-on-surface-variant hover:text-on-surface transition-colors">Security Architecture</Link></li>
              <li><Link href="/report" className="text-on-surface-variant hover:text-error transition-colors font-medium">Report Abuse & Malware</Link></li>
              <li><Link href="/about" className="text-on-surface-variant hover:text-on-surface transition-colors">About IPasteIt</Link></li>
              <li><Link href="/contact" className="text-on-surface-variant hover:text-on-surface transition-colors">Contact Directory</Link></li>
              <li><Link href="/llms.txt" className="text-on-surface-variant hover:text-on-surface transition-colors">llms.txt (AI Discovery)</Link></li>
            </ul>
          </div>

          {/* Col 4: Terminal Command */}
          <div className="space-y-2.5 col-span-2 md:col-span-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-primary font-bold">Terminal Quick-Piping</span>
            <p className="text-[11px] text-on-surface-variant">Stream raw logs or snippets directly from your terminal:</p>
            <div className="bg-surface-container-low border border-outline-variant rounded p-2 text-[11px] font-mono text-on-surface select-all overflow-x-auto whitespace-nowrap">
              curl -s https://ipasteit.bond/raw/slug
            </div>
            <p className="text-[11px] text-outline">HTTP/2 • TLS 1.3 • Zero-Knowledge</p>
          </div>
        </div>

        {/* Bottom Row: Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-4 border-t border-outline-variant text-[12px] text-on-surface-variant">
          <p>© {new Date().getFullYear()} IPasteIt. All rights reserved.</p>
          <div className="flex items-center gap-4 text-outline text-[11px]">
            <span>ipasteit.bond</span>
            <span>•</span>
            <Link href="/robots.txt" className="hover:text-on-surface">robots.txt</Link>
            <span>•</span>
            <Link href="/sitemap.xml" className="hover:text-on-surface">sitemap.xml</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
