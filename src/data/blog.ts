import { BlogArticle } from "./types";
import { TOP_ALTERNATIVES_ARTICLE } from "./articles/top-alternatives";
import { TERMINAL_CURL_ARTICLE } from "./articles/terminal-curl";
import { BURN_SECRETS_ARTICLE } from "./articles/burn-secrets";
import { SAFE_SNIPPETS_ARTICLE } from "./articles/safe-snippets";
import { PLAINTEXT_LEAKS_ARTICLE } from "./articles/plaintext-leaks";
import { ZERO_KNOWLEDGE_ARCHITECTURE_ARTICLE } from "./articles/zero-knowledge-architecture";
import { RAW_ENDPOINTS_PERFORMANCE_ARTICLE } from "./articles/raw-endpoints-performance";

export type { BlogArticle };

export const BLOG_ARTICLES: BlogArticle[] = [
  TOP_ALTERNATIVES_ARTICLE,
  TERMINAL_CURL_ARTICLE,
  BURN_SECRETS_ARTICLE,
  SAFE_SNIPPETS_ARTICLE,
  PLAINTEXT_LEAKS_ARTICLE,
  ZERO_KNOWLEDGE_ARCHITECTURE_ARTICLE,
  RAW_ENDPOINTS_PERFORMANCE_ARTICLE,
];

export async function getBlogArticles(): Promise<BlogArticle[]> {
  return BLOG_ARTICLES;
}

export async function getBlogArticleBySlug(slug: string): Promise<BlogArticle | undefined> {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
