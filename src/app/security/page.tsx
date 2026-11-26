import type { Metadata } from "next";
import { LegalScreen } from "@/pages/legal-screen";

export const metadata: Metadata = {
  title: "Security Architecture & Vulnerability Disclosure",
  description:
    "IPasteIt's Security Policy covers zero-knowledge encryption specifications, responsible vulnerability disclosure guidelines, bug bounty scopes, and PGP contact details.",
  alternates: {
    canonical: "https://ipasteit.bond/security",
  },
  openGraph: {
    title: "Security Architecture & Vulnerability Disclosure | IPasteIt",
    description: "Cryptographic specifications and responsible disclosure guidelines.",
    url: "https://ipasteit.bond/security",
  },
};

export default function SecurityPage() {
  const securitySchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://ipasteit.bond/security#webpage",
        "name": "Security Architecture & Vulnerability Disclosure",
        "url": "https://ipasteit.bond/security",
        "description":
          "IPasteIt's Security Policy covers zero-knowledge encryption specifications, responsible vulnerability disclosure guidelines, and RFC 9116 contact endpoints.",
        "inLanguage": "en-US",
        "publisher": {
          "@id": "https://ipasteit.bond/#organization",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://ipasteit.bond/security#breadcrumb",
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
            "name": "Security",
            "item": "https://ipasteit.bond/security",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(securitySchema) }}
      />
      <LegalScreen
        title="Security Architecture & Vulnerability Disclosure"
        category="SECURITY_ARCHITECTURE"
        lastUpdated="November 12, 2026"
        currentPath="/security"
        sections={[
          {
            heading: "1. Zero-Knowledge Cryptography Implementation",
            body: `IPasteIt implements client-side zero-knowledge encryption for password-protected pastes created in the web editor. 
• Key Derivation: Passphrases derive a 256-bit AES key and an independent authentication verifier in browser memory using PBKDF2-SHA256 (310,000 iterations per OWASP guidelines) with unique 16-byte random salts via crypto.getRandomValues().
• Cipher: Payloads are encrypted client-side using WebCrypto AES-GCM with a 256-bit key and a fresh 12-byte initialization vector (IV).
• Separation of Secrets: Neither the plaintext passphrase nor unencrypted code leaves the browser—the server only stores the IPASTE_E2EE_V1 ciphertext envelope and a scrypt-hashed verifier.`,
          },
          {
            heading: "2. Ephemeral Storage & Memory Destruction",
            body: `Burn-After-Reading pastes execute an atomic conditional status transition (WHERE status = 'active' RETURNING *) in PostgreSQL so concurrent readers cannot race. Unprotected burn pastes are consumed immediately on first read; password-protected burn pastes require valid verifier authentication before consumption.`,
          },
          {
            heading: "3. Responsible Vulnerability Disclosure Program",
            body: `We welcome responsible security research from the global developer and infosec community. If you discover a potential vulnerability in our web application, API, or infrastructure:
• Submit an encrypted report with reproducible proof-of-concept steps to security@ipasteit.bond.
• Provide a reasonable window (minimum 14 business days) for remediation prior to public disclosure.
• Do not access, mutate, or exfiltrate customer or anonymous user data during testing.
• Do not perform disruptive denial-of-service (DDoS) testing against production edge nodes.`,
          },
          {
            heading: "4. Official Security Contact & RFC 9116",
            body: `Our security policy and contact endpoints are mirrored per RFC 9116 at:
https://ipasteit.bond/.well-known/security.txt

Direct Encrypted Security Dispatch: security@ipasteit.bond
Emergency Abuse Team: abuse@ipasteit.bond`,
          },
        ]}
      />
    </>
  );
}
