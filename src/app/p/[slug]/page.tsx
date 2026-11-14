import type { Metadata } from "next";
import { PasteViewerScreen } from "@/pages/paste-viewer-screen";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  return {
    title: `Paste ${slug}`,
    description: "View encrypted, formatted, or raw text and code snippets on IPasteIt.",
    alternates: {
      canonical: `https://ipasteit.bond/p/${slug}`,
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function PasteViewerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <PasteViewerScreen slug={slug} />;
}
