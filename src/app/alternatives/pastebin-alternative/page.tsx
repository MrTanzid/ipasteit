import type { Metadata } from "next";
import { PastebinAlternativeScreen } from "@/pages/pastebin-alternative-screen";

export const metadata: Metadata = {
  title: {
    absolute: "Best Pastebin Alternative (2026) — Ad-Free & Encrypted | IPasteIt",
  },
  description:
    "Looking for a modern Pastebin alternative? IPasteIt (ipasteit.bond) is 100% ad-free, featuring client-side AES-256-GCM encryption, atomic burn-after-reading, and terminal curl streaming.",
  alternates: {
    canonical: "https://ipasteit.bond/alternatives/pastebin-alternative",
  },
  openGraph: {
    title: "Best Pastebin Alternative in 2026 — Ad-Free, Encrypted & Fast | IPasteIt",
    description:
      "A fast, utilitarian alternative to legacy Pastebin. Zero ads, client-side zero-knowledge encryption, burn-after-reading, and terminal curl piping.",
    url: "https://ipasteit.bond/alternatives/pastebin-alternative",
    siteName: "IPasteIt",
    locale: "en_US",
    type: "article",
    images: [
      {
        url: "https://ipasteit.bond/og-image.png",
        width: 1200,
        height: 630,
        alt: "Best Pastebin Alternative 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Pastebin Alternative in 2026 — Ad-Free, Encrypted & Fast",
    description:
      "Zero display ads, client-side zero-knowledge encryption, and instant terminal curl piping.",
    images: ["https://ipasteit.bond/og-image.png"],
  },
};

export default function PastebinAlternativePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": "https://ipasteit.bond/#app",
        "name": "IPasteIt",
        "url": "https://ipasteit.bond",
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
        },
        "featureList": [
          "Zero display advertisements",
          "Client-side AES-256-GCM zero-knowledge encryption",
          "Atomic ephemeral burn-after-reading",
          "Native command-line curl and terminal piping",
          "Anonymous paste management token",
          "Syntax highlighting for 25+ programming languages",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://ipasteit.bond/alternatives/pastebin-alternative#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Why is IPasteIt (ipasteit.bond) considered the best modern alternative to Pastebin.com?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "IPasteIt is purpose-built for developers who need speed, privacy, and zero clutter. Unlike legacy paste services, IPasteIt has zero display or video ads, requires no account creation, provides client-side zero-knowledge AES-256 encryption, and natively supports 1-line terminal curl piping.",
            },
          },
          {
            "@type": "Question",
            "name": "Is IPasteIt free to use without an account?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. IPasteIt is 100% free with no forced sign-ups, subscriptions, or paywalled features. You can create public, unlisted, or password-protected pastes anonymously with a cryptographic management token returned on creation.",
            },
          },
          {
            "@type": "Question",
            "name": "How does client-side zero-knowledge encryption protect my code?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "When you supply a password, your browser derives an encryption key using Argon2id/PBKDF2 and encrypts your snippet with AES-256-GCM entirely in local memory before network transmission. Our database only stores the encrypted ciphertext.",
            },
          },
          {
            "@type": "Question",
            "name": "How does the Burn-After-Reading feature work?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Burn-after-reading executes an atomic hardware-level update on our database. The exact moment the first recipient client loads the paste, its content is permanently purged from storage.",
            },
          },
          {
            "@type": "Question",
            "name": "Can I pipe terminal stdout directly to IPasteIt using curl?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes! Simply run: cat file.txt | curl -s --data-binary @- https://ipasteit.bond/api/pastes. The API immediately streams back the live viewing URL and the raw stream link without Cloudflare CAPTCHA blocks.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PastebinAlternativeScreen />
    </>
  );
}
