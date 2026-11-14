import type { Metadata } from "next";
import { BlogScreen } from "@/pages/blog-screen";

export const metadata: Metadata = {
  title: "Engineering Blog & Cryptography Architecture",
  description:
    "In-depth technical articles on zero-knowledge encryption, atomic burn-after-reading design, terminal workflows, and high-performance text distribution.",
  alternates: {
    canonical: "https://ipasteit.bond/blog",
  },
  openGraph: {
    title: "Engineering Blog & Cryptography Architecture | IPasteIt",
    description: "Systems architecture, zero-knowledge security, and developer guides.",
    url: "https://ipasteit.bond/blog",
  },
};

export default function BlogPage() {
  return <BlogScreen />;
}
