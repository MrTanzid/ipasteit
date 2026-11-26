import type { Metadata } from "next";
import { ExploreScreen } from "@/pages/explore-screen";
import { queryPublicPastes } from "@/data/explore";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; language?: string; page?: string; sort?: string }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const hasFilter = Boolean(params.q || params.language || params.sort || (params.page && params.page !== "1"));

  return {
    title: "Explore Public Pastes & Code Snippets",
    description:
      "Browse recent public code snippets, configuration files, shell scripts, and technical notes shared by the developer community on IPasteIt.",
    robots: hasFilter
      ? { index: false, follow: true }
      : { index: true, follow: true },
    alternates: {
      canonical: "https://ipasteit.bond/explore",
    },
    openGraph: {
      title: "Explore Public Pastes & Code Snippets | IPasteIt",
      description: "Browse recent public code snippets, scripts, and logs.",
      url: "https://ipasteit.bond/explore",
    },
  };
}

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; language?: string; page?: string; sort?: string }>;
}) {
  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page || "1", 10) || 1);
  const sort = (params.sort as "recent" | "views" | "size") || "recent";
  const initialResult = await queryPublicPastes({
    query: params.q,
    language: params.language,
    sort,
    page,
    limit: 10,
  }).catch(() => ({
    pastes: [],
    total: 0,
    page: 1,
    totalPages: 1,
  }));

  return (
    <ExploreScreen
      initialResult={initialResult}
      initialQuery={params.q || ""}
      initialLanguage={params.language || "all"}
      initialSort={sort}
    />
  );
}
