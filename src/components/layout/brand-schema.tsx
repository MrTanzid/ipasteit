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
          "Ad-free developer text and code sharing platform with client-side AES-256-GCM encryption, burn-after-reading links, secret scrubbing, and terminal curl piping.",
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "email": "support@ipasteit.bond"
        }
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
          "Anonymous paste creation with edit/delete management tokens",
          "Burn after reading with atomic single-read consumption",
          "Client-side zero-knowledge AES-256-GCM encryption (PBKDF2-SHA256)",
          "One-click API key and secret scrubbing for error logs",
          "Native curl and terminal HTTP API streaming endpoints",
          "Syntax highlighting across 21 programming languages"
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
