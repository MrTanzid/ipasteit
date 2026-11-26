import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DocsScreen } from "@/pages/docs-screen";
import { DOC_SECTIONS, getDocSectionById } from "@/data/docs";

export function generateStaticParams() {
  return DOC_SECTIONS.map((sec) => ({ section: sec.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}): Promise<Metadata> {
  const { section } = await params;
  const doc = await getDocSectionById(section);
  if (!doc) {
    return { title: "Documentation Not Found" };
  }

  return {
    title: `${doc.title} — API & CLI Docs`,
    description: doc.summary,
    alternates: {
      canonical: `https://ipasteit.bond/docs/${doc.id}`,
    },
    openGraph: {
      title: `${doc.title} — API & CLI Docs | IPasteIt`,
      description: doc.summary,
      url: `https://ipasteit.bond/docs/${doc.id}`,
    },
  };
}

export default async function DocSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const doc = await getDocSectionById(section);
  if (!doc) {
    notFound();
  }

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `https://ipasteit.bond/docs/${doc.id}#article`,
        headline: `${doc.title} — IPasteIt Developer Documentation`,
        description: doc.summary,
        url: `https://ipasteit.bond/docs/${doc.id}`,
        datePublished: "2026-11-13T00:00:00Z",
        dateModified: "2026-11-26T00:00:00Z",
        publisher: { "@id": "https://ipasteit.bond/#organization" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://ipasteit.bond" },
          { "@type": "ListItem", position: 2, name: "Docs", item: "https://ipasteit.bond/docs" },
          { "@type": "ListItem", position: 3, name: doc.title, item: `https://ipasteit.bond/docs/${doc.id}` },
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
      <DocsScreen initialSectionId={doc.id} />
    </>
  );
}
