import type { Metadata } from "next";
import { DocsScreen } from "@/pages/docs-screen";

export const metadata: Metadata = {
  title: "Developer Documentation — API & Terminal CLI Guide",
  description:
    "Complete developer reference for IPasteIt: HTTP REST API, curl/wget pipe commands, authentication, raw text streaming, and client-side encryption.",
  alternates: {
    canonical: "https://ipasteit.bond/docs",
  },
  openGraph: {
    title: "Developer Documentation — API & Terminal CLI Guide | IPasteIt",
    description: "HTTP REST API specifications and terminal integration workflows.",
    url: "https://ipasteit.bond/docs",
  },
};

export default function DocsPage() {
  const docsSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": "https://ipasteit.bond/docs#article",
        "headline": "IPasteIt Developer Documentation & Terminal CLI Manual",
        "description":
          "Complete developer reference for IPasteIt: HTTP REST API specifications, curl piping syntax, raw text streaming, and zero-knowledge encryption.",
        "url": "https://ipasteit.bond/docs",
        "inLanguage": "en-US",
        "datePublished": "2026-11-13",
        "dateModified": "2026-11-23",
        "publisher": {
          "@id": "https://ipasteit.bond/#organization",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://ipasteit.bond/docs#breadcrumb",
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
            "name": "Documentation",
            "item": "https://ipasteit.bond/docs",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(docsSchema) }}
      />
      <DocsScreen />
    </>
  );
}
