import type { Metadata } from "next";
import { CurlBuilderTool } from "@/components/tools/curl-builder-tool";

export const metadata: Metadata = {
  title: "cURL Pastebin — Pipe Terminal Output & Logs to a URL",
  description:
    "Pipe stdout, build logs, and git diffs straight from bash or zsh using 1-line curl commands. No API keys, no CAPTCHA blocks, and clean /raw plain-text endpoints.",
  alternates: {
    canonical: "https://ipasteit.bond/tools/curl-pastebin",
  },
  openGraph: {
    title: "cURL Pastebin — Pipe Terminal Output to a URL | IPasteIt",
    description:
      "Generate 1-line curl upload commands and bash aliases to share server logs instantly.",
    url: "https://ipasteit.bond/tools/curl-pastebin",
  },
};

export default function CurlPastebinPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "name": "IPasteIt cURL Pastebin Generator",
        "url": "https://ipasteit.bond/tools/curl-pastebin",
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": "All",
        "isAccessibleForFree": true,
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://ipasteit.bond" },
          { "@type": "ListItem", "position": 2, "name": "cURL Pastebin", "item": "https://ipasteit.bond/tools/curl-pastebin" },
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
      <CurlBuilderTool />
    </>
  );
}
