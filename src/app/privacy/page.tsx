import type { Metadata } from "next";
import { LegalScreen } from "@/pages/legal-screen";

export const metadata: Metadata = {
  title: "Privacy Policy & Cryptographic Data Retention",
  description:
    "IPasteIt's Privacy Policy outlines our zero-knowledge encryption, ephemeral storage, hard-purge deletion, and GDPR/CCPA data protection practices.",
  alternates: {
    canonical: "https://ipasteit.bond/privacy",
  },
  openGraph: {
    title: "Privacy Policy & Cryptographic Data Retention | IPasteIt",
    description:
      "Zero-knowledge architecture, ephemeral retention, and zero third-party tracking.",
    url: "https://ipasteit.bond/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <LegalScreen
      title="Privacy Policy & Cryptographic Data Retention"
      category="PRIVACY_POLICY"
      lastUpdated="November 12, 2026"
      currentPath="/privacy"
      sections={[
        {
          heading: "1. Scope & Zero-Knowledge Philosophy",
          body: `IPasteIt (https://ipasteit.bond) is built on the engineering principle that personal privacy should not require blind trust in central infrastructure. This Privacy Policy outlines how text payloads, operational logs, and account credentials are treated across our network.

For password-protected pastes, cryptographic key derivation occurs entirely client-side in browser memory via AES-GCM-256. Plaintext passphrases and decryption keys never traverse our edge routers or persist on disk.`,
        },
        {
          heading: "2. Information We Process",
          body: `• Anonymous Pastes: Content payloads, syntax tags, expiration timestamps, and one-way cryptographic SHA-256 hashes of private management tokens.
• Registered Accounts: Valid email address, salted password hashes managed via Supabase Auth, and authentication session tokens.
• Ephemeral Diagnostic Logs: Truncated IP addresses (masked at the edge) and user-agent headers retained in rolling memory buffers for a maximum of 24 hours strictly to combat automated DDoS attacks and API brute-force abuse.`,
        },
        {
          heading: "3. Ephemeral Hard-Purge Deletion",
          body: `When a paste reaches its configured expiration lifetime or single-use Burn-After-Reading threshold, the payload bytes are hard-purged from primary relational storage. We do not retain shadow backups, historical snapshots, or ghost revisions of expired payloads. Database cleanup cron routines execute at continuous sub-minute intervals.`,
        },
        {
          heading: "4. Zero Third-Party Advertising & Analytics Policy",
          body: `• 100% Ad-Free Utility: IPasteIt does not display third-party banner ads, video ads, or Google AdSense trackers. We do not set DoubleClick or ad-targeting cookies.
• Minimal Essential Storage: We use strictly necessary session/local storage for editor preferences (theme, syntax wrap) and ephemeral management tokens stored exclusively in your browser's sessionStorage.
• Zero Private Data Brokerage: We strictly do not sell, rent, monetize, or broker paste contents, passphrases, or management tokens to advertisers or data brokers.`,
        },
        {
          heading: "5. GDPR & CCPA Statutory Rights",
          body: `Under the European Union General Data Protection Regulation (GDPR) and California Consumer Privacy Act (CCPA), you retain the right to:
• Request complete disclosure of any personal information associated with your verified account.
• Request permanent erasure ('Right to be Forgotten') of all account metadata and authored pastes.
• Anonymous creators may delete or mutate their records immediately at any time by supplying their private management token.`,
        },
        {
          heading: "6. Data Security & Incident Contact",
          body: `All external and internal network communication enforces Transport Layer Security (TLS 1.3) with mandatory HTTP Strict Transport Security (HSTS).

Privacy Inquiries & Data Protection Contact: support@ipasteit.bond`,
        },
      ]}
    />
  );
}
