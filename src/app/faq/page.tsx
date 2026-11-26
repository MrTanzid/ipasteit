import type { Metadata } from "next";
import { LegalScreen } from "@/pages/legal-screen";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Everything you need to know about IPasteIt: anonymous pastes, burn-after-reading, client-side zero-knowledge encryption, curl terminal streaming, and limits.",
  alternates: {
    canonical: "https://ipasteit.bond/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions | IPasteIt",
    description: "Answers to common questions regarding IPasteIt features, security, and terminal usage.",
    url: "https://ipasteit.bond/faq",
  },
};

const faqItems = [
  {
    question: "What is IPasteIt and how does it work?",
    answer:
      "IPasteIt (ipasteit.bond) is a minimalist, developer-tailored text and code sharing utility. You paste your code or logs, select an optional expiration or password, and get an instant, shareable URL. You can share formatted previews via the browser or pipe raw text directly into terminal tools.",
  },
  {
    question: "Do I need an account to create and share pastes?",
    answer:
      "No. Anonymous visitors have full access to create public or unlisted pastes, enable burn-after-reading, set passphrases, and stream raw endpoints. When you create an anonymous paste, we provide a private management token so you can edit or delete it anytime without an account.",
  },
  {
    question: "How does Burn After Reading work?",
    answer:
      "When Burn After Reading is enabled, the paste self-destructs the exact millisecond the recipient successfully opens it. Our PostgreSQL backend executes an atomic conditional transaction to ensure the payload is destroyed and cannot be re-read or cached.",
  },
  {
    question: "How does zero-knowledge passphrase encryption protect my data?",
    answer:
      "For password-protected pastes created in the web editor, cryptographic key derivation occurs inside your browser via WebCrypto PBKDF2-SHA256 (310,000 iterations) and AES-256-GCM. The plaintext password and unencrypted code never leave your machine; our servers only store the encrypted ciphertext and a scrypt-hashed auth verifier.",
  },
  {
    question: "How do I stream or download raw pastes with curl from the terminal?",
    answer:
      "Every paste gets a clean, plain-text endpoint at https://ipasteit.bond/raw/{slug}. You can stream it in bash using: curl -s https://ipasteit.bond/raw/{slug} or create a paste directly with: cat file.py | curl -s --data-binary @- https://ipasteit.bond/api/pastes.",
  },
  {
    question: "Can I edit or delete my anonymous pastes later?",
    answer:
      "Yes. When you generate an anonymous paste, the success screen displays a high-entropy management token. Save this token. When visiting the paste URL, you can enter your management token to edit or permanently delete the paste.",
  },
  {
    question: "What programming languages and syntax highlighting are supported?",
    answer:
      "IPasteIt supports 21 languages including JavaScript, TypeScript, Python, Rust, Go, SQL, HTML, CSS, Markdown, JSON, YAML, C, C++, C#, Java, PHP, Ruby, Swift, XML, Bash, and plain text.",
  },
  {
    question: "How do I report malicious, phishing, or copyrighted content?",
    answer:
      "We take security, copyright, and user support very seriously. You can report abusive pastes immediately using our web reporting form at /report, email support@ipasteit.bond for general assistance, or email copyright@ipasteit.bond for DMCA takedowns.",
  },
];

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <LegalScreen
        title="Frequently Asked Questions (FAQ)"
        category="KNOWLEDGE_BASE"
        lastUpdated="November 12, 2026"
        currentPath="/faq"
        sections={faqItems.map((item, idx) => ({
          heading: `${idx + 1}. ${item.question}`,
          body: item.answer,
        }))}
      />
    </>
  );
}
