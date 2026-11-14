import { PasteCreatedScreen } from "@/pages/paste-created-screen";

export default async function PasteCreatedPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <PasteCreatedScreen slug={slug} />;
}

