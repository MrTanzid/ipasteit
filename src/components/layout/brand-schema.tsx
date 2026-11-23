import React from "react";

/**
 * Google Search Central Structured Data for Official Brand Logo, Organization & WebApplication
 * Fully complies with Google's Logo and WebApplication structured data specifications:
 * https://developers.google.com/search/docs/appearance/structured-data/logo
 */
export function BrandSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://ipasteit.bond/#organization",
        "name": "IPasteIt",
        "url": "https://ipasteit.bond",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://ipasteit.bond/#logo",
          "url": "https://ipasteit.bond/icon-512.png",
          "contentUrl": "https://ipasteit.bond/icon-512.png",
          "caption": "IPasteIt Official Brand Logo",
          "width": 512,
          "height": 512,
        },
        "image": "https://ipasteit.bond/icon-512.png",
        "description":
          "Utilitarian developer text and code sharing platform with ephemeral burn-after-reading, client-side encryption, and instant terminal curl piping.",
        "sameAs": [
          "https://github.com/ipasteit-bond",
          "https://twitter.com/ipasteit_bond"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://ipasteit.bond/#website",
        "url": "https://ipasteit.bond",
        "name": "IPasteIt",
        "publisher": {
          "@id": "https://ipasteit.bond/#organization",
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://ipasteit.bond/explore?q={search_term_string}",
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "WebApplication",
        "@id": "https://ipasteit.bond/#app",
        "name": "IPasteIt Code & Text Sharing",
        "url": "https://ipasteit.bond",
        "inLanguage": "en-US",
        "softwareVersion": "1.4.2",
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": "All",
        "isAccessibleForFree": true,
        "browserRequirements": "Requires modern browser with WebCrypto support",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "featureList": [
          "Anonymous paste creation with cryptographic management tokens",
          "Burn after reading with atomic single-read destruction",
          "Client-side zero-knowledge AES-GCM-256 encryption",
          "Native curl and terminal HTTP API streaming endpoints",
          "CodeMirror 6 multi-language syntax highlighting"
        ]
      }
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
