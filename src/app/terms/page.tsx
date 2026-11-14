import type { Metadata } from "next";
import { LegalScreen } from "@/pages/legal-screen";

export const metadata: Metadata = {
  title: "Terms of Service & Operational Standards",
  description:
    "IPasteIt's Terms of Service govern platform access, acceptable code sharing, intellectual property rights, and platform ephemerality.",
  alternates: {
    canonical: "https://ipasteit.bond/terms",
  },
  openGraph: {
    title: "Terms of Service & Operational Standards | IPasteIt",
    description:
      "Operational policies, code sharing terms, and platform agreements for IPasteIt.",
    url: "https://ipasteit.bond/terms",
  },
};

export default function TermsPage() {
  return (
    <LegalScreen
      title="Terms of Service & Operational Standards"
      category="TERMS_OF_SERVICE"
      lastUpdated="November 12, 2026"
      currentPath="/terms"
      sections={[
        {
          heading: "1. Acceptance of Operational Agreement",
          body: `By querying, creating pastes, streaming raw endpoints, or utilizing the web interface at ipasteit.bond ('the Platform'), you enter into a binding agreement with IPasteIt Systems Inc. If you do not accept these terms in their entirety, you must discontinue use immediately.`,
        },
        {
          heading: "2. Ephemeral Scratchpad Nature of Service",
          body: `IPasteIt is designed as an ephemeral developer scratchpad and text transmission utility. Unless explicitly authored under an authenticated registered account with permanent retention flags, pastes are inherently temporary and subject to automated expiration, burn triggers, or size constraints. IPasteIt is not an archiving service; always retain authoritative local copies of critical code.`,
        },
        {
          heading: "3. User Responsibilities & Content Ownership",
          body: `You retain all preexisting intellectual property rights in the text, code, configurations, and scripts you upload to IPasteIt. By submitting public or unlisted content, you grant IPasteIt the limited technical license to ingest, store, format, and serve the content to downstream recipients as commanded by your visibility and API requests.`,
        },
        {
          heading: "4. Prohibited Submissions & Immediate Quarantine",
          body: `You may not upload, transmit, link, or mirror content that:
• Distributes weaponized malware, ransomware, botnet command-and-control configs, or exploit payloads.
• Exposes unauthorized credentials, leaked private keys, stolen payment cards, or sensitive PII.
• Facilitates phishing, deceptive credential harvesting, or spam flooding.
• Violates applicable state, federal, or international statutes.
Violative content is subject to automated edge filtering, quarantine, and permanent eradication without notice.`,
        },
        {
          heading: "5. DMCA & Copyright Enforcement",
          body: `We respect intellectual property rights and comply with the United States Digital Millennium Copyright Act (17 U.S.C. § 512). If your copyrighted work has been uploaded without authorization, submit a formalized takedown notice per our dedicated DMCA Policy at /dmca or via email to copyright@ipasteit.bond.`,
        },
        {
          heading: "6. Limitation of Liability & Warranty Disclaimer",
          body: `THE SERVICE IS DELIVERED 'AS IS' AND 'AS AVAILABLE' WITHOUT EXPRESS OR IMPLIED WARRANTIES OF ANY KIND. TO THE FULLEST EXTENT PERMITTED BY LAW, IPASTEIT SYSTEMS SHALL NOT BE LIABLE FOR DIRECT, INDIRECT, INCIDENTAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES RESULTING FROM DATA LOSS, SERVER DOWNTIME, OR THIRD-PARTY MISUSE.`,
        },
      ]}
    />
  );
}
