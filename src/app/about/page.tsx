import type { Metadata } from "next";
import { LegalScreen } from "@/pages/legal-screen";

export const metadata: Metadata = {
  title: "About Us & Engineering Mission",
  description:
    "Learn about IPasteIt (ipasteit.bond): an independent, utilitarian developer text and code sharing platform built for speed, zero-knowledge privacy, and terminal curl integration.",
  alternates: {
    canonical: "https://ipasteit.bond/about",
  },
  openGraph: {
    title: "About Us & Engineering Mission | IPasteIt",
    description: "The story, engineering architecture, and principles behind IPasteIt.",
    url: "https://ipasteit.bond/about",
  },
};

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://ipasteit.bond/about#webpage",
        "name": "About IPasteIt & Engineering Philosophy",
        "url": "https://ipasteit.bond/about",
        "description":
          "Learn about IPasteIt: an independent, utilitarian developer text and code sharing platform built for speed, zero-knowledge privacy, and terminal curl integration.",
        "inLanguage": "en-US",
        "publisher": {
          "@id": "https://ipasteit.bond/#organization",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://ipasteit.bond/about#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://ipasteit.bond",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "About",
            "item": "https://ipasteit.bond/about",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <LegalScreen
      title="About IPasteIt & Engineering Philosophy"
      category="ABOUT_US"
      lastUpdated="November 12, 2026"
      currentPath="/about"
      sections={[
        {
          heading: "1. The Story Behind IPasteIt",
          body: `IPasteIt (https://ipasteit.bond) was engineered out of frustration with modern web paste tools that degraded into ad-saturated, slow, bloated traps littered with intrusive popups, captcha walls, and tracking cookies.

We built IPasteIt to restore the web scratchpad to what it was always meant to be: a blindingly fast, utilitarian developer tool where you paste code, pick an expiration date, and copy a clean link in under one second.`,
        },
        {
          heading: "2. The Three Core Pillars",
          body: `• Zero Friction: No compulsory login, no verification loops, and no bloated marketing overlays. Anonymous users enjoy the exact same high-speed editor, syntax highlighting, and raw endpoint access as registered users.
• Ephemeral Privacy & Cryptography: We do not hoard old data. Expired and burned pastes are hard-purged. Password-protected pastes use zero-knowledge client-side encryption, meaning we cannot read your secrets even if subpoenaed.
• First-Class Terminal Integration: Every paste gets a clean, plain-text endpoint that you can stream directly with curl, wget, or bash pipes. IPasteIt integrates naturally with command-line developer workflows.`,
        },
        {
          heading: "3. Open Technology Architecture",
          body: `IPasteIt is powered by a modern, high-resilience full-stack architecture:
• Frontend: Next.js 15 App Router, React 19, TypeScript, and Tailwind CSS.
• Code Editor: CodeMirror 6 with syntax highlighting and token support across 21 programming languages.
• Persistence: Supabase PostgreSQL with row-level security and atomic conditional transactions.
• Caching & Edge: Edge-cached raw text streaming with global sub-50ms response times.`,
        },
        {
          heading: "4. Operations & Transparent Contact",
          body: `IPasteIt is an independent developer utility focused on speed, privacy, and transparent cryptography. You can inspect our security specifications at /security or test client-side encryption directly in your browser's Network tab.

General Inquiries & Support: support@ipasteit.bond
Security Disclosures: security@ipasteit.bond
Abuse Reports: abuse@ipasteit.bond`,
        },
      ]}
    />
    </>
  );
}
