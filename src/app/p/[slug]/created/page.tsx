import type { Metadata } from "next";
import { PasteCreatedScreen } from "@/pages/paste-created-screen";

export const metadata: Metadata = {
  title: "Paste Created",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default async function PasteCreatedPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <PasteCreatedScreen slug={slug} />;
}

