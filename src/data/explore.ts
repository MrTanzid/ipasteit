import { getAllPastesRecord } from "./storage";
import { Paste } from "./types";
import { getByteLength } from "@/lib/utils";

const SPAM_TITLE_PATTERN =
  /(https?:\/\/|casino|crypto|airdrop|viagra|porn|betting|escort|whatsapp|telegram)/i;

function isCleanPublicPaste(p: Paste): boolean {
  if (p.visibility !== "public" || p.status !== "active") return false;
  if (p.burn_after_reading || p.password_hash) return false;
  if (p.title && SPAM_TITLE_PATTERN.test(p.title)) return false;
  return true;
}

export interface ExploreQueryOptions {
  query?: string;
  language?: string;
  sort?: "recent" | "views" | "forks" | "size";
  page?: number;
  limit?: number;
}

export interface ExploreResult {
  pastes: Array<{
    slug: string;
    title: string;
    syntax: string;
    author: string;
    createdAt: string;
    viewCount: number;
    byteSize: number;
    preview: string;
  }>;
  total: number;
  page: number;
  totalPages: number;
}

export async function queryPublicPastes(options: ExploreQueryOptions): Promise<ExploreResult> {
  if (typeof window !== "undefined") {
    try {
      const params = new URLSearchParams();
      if (options.query) params.set("query", options.query);
      if (options.language && options.language !== "all") params.set("language", options.language);
      if (options.sort) params.set("sort", options.sort);
      if (options.page) params.set("page", String(options.page));
      if (options.limit) params.set("limit", String(options.limit));

      const res = await fetch(`/api/explore?${params.toString()}`);
      if (!res.ok) {
        return { pastes: [], total: 0, page: 1, totalPages: 1 };
      }
      return await res.json();
    } catch {
      return { pastes: [], total: 0, page: 1, totalPages: 1 };
    }
  }

  const allPastes = await getAllPastesRecord();
  const now = Date.now();

  // Filter only active, public, non-expired, unconsumed, non-spam pastes
  let filtered = allPastes.filter((p) => {
    if (!isCleanPublicPaste(p)) return false;
    if (p.expires_at && new Date(p.expires_at).getTime() < now) return false;
    return true;
  });

  // Language filter
  if (options.language && options.language !== "all") {
    filtered = filtered.filter(
      (p) => p.syntax.toLowerCase() === options.language?.toLowerCase()
    );
  }

  // Keyword query
  if (options.query && options.query.trim().length > 0) {
    const q = options.query.toLowerCase().trim();
    filtered = filtered.filter(
      (p) =>
        (p.title && p.title.toLowerCase().includes(q)) ||
        p.slug.toLowerCase().includes(q) ||
        p.syntax.toLowerCase().includes(q)
    );
  }

  // Sorting
  filtered.sort((a, b) => {
    switch (options.sort) {
      case "views":
        return b.view_count - a.view_count;
      case "size":
        return b.content.length - a.content.length;
      case "recent":
      default:
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    }
  });

  const page = Math.max(1, options.page || 1);
  const limit = Math.max(1, Math.min(50, options.limit || 10));
  const total = filtered.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const start = (page - 1) * limit;
  const paginated = filtered.slice(start, start + limit);

  return {
    pastes: paginated.map((p) => ({
      slug: p.slug,
      title: p.title || `untitled.${p.syntax}`,
      syntax: p.syntax,
      author: p.author_name || "Anonymous",
      createdAt: p.created_at,
      viewCount: p.view_count,
      byteSize: getByteLength(p.content),
      preview: p.content.slice(0, 150),
    })),
    total,
    page,
    totalPages,
  };
}

