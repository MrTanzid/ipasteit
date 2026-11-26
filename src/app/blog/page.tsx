import type { Metadata } from "next";
import { BlogScreen } from "@/pages/blog-screen";
import { BLOG_ARTICLES } from "@/data/blog";

export const metadata: Metadata = {
  title: "Engineering Blog & Cryptography Architecture",
  description:
    "In-depth technical guides on zero-knowledge AES-256-GCM encryption, burn-after-reading architecture, cURL terminal workflows, and modern pastebin alternatives.",
  alternates: {
    canonical: "https://ipasteit.bond/blog",
  },
  openGraph: {
    title: "Engineering Blog & Cryptography Architecture | IPasteIt",
    description:
      "Systems architecture, client-side encryption, secret sanitization, and developer CLI guides.",
    url: "https://ipasteit.bond/blog",
  },
};

export default function BlogPage() {
  const blogSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://ipasteit.bond/blog#webpage",
        "name": "IPasteIt Engineering Blog",
        "url": "https://ipasteit.bond/blog",
        "description":
          "Technical guides on browser AES-256-GCM encryption, burn-after-reading mechanics, cURL pipelines, and secure code sharing.",
        "publisher": { "@id": "https://ipasteit.bond/#organization" },
      },
      {
        "@type": "ItemList",
        "itemListElement": BLOG_ARTICLES.map((article, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "url": `https://ipasteit.bond/blog/${article.slug}`,
          "name": article.title,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <BlogScreen />
    </>
  );
}
