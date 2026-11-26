import { BlogArticle } from "./types";
import { TOP_ALTERNATIVES_ARTICLE } from "./articles/top-alternatives";
import { TERMINAL_CURL_ARTICLE } from "./articles/terminal-curl";
import { BURN_SECRETS_ARTICLE } from "./articles/burn-secrets";
import { SAFE_SNIPPETS_ARTICLE } from "./articles/safe-snippets";
import { PLAINTEXT_LEAKS_ARTICLE } from "./articles/plaintext-leaks";
import { ZERO_KNOWLEDGE_ARCHITECTURE_ARTICLE } from "./articles/zero-knowledge-architecture";
import { RAW_ENDPOINTS_PERFORMANCE_ARTICLE } from "./articles/raw-endpoints-performance";
import { PRIVATEBIN_VS_IPASTEIT_ARTICLE } from "./articles/privatebin-vs-ipasteit";
import { SHARE_ENV_SAFELY_ARTICLE } from "./articles/share-env-safely";
import { CICD_JSON_LOGS_ARTICLE } from "./articles/cicd-json-logs";
import { HASTEBIN_ALTERNATIVE_ARTICLE } from "./articles/hastebin-alternative";

export type { BlogArticle };

export const BLOG_ARTICLES: BlogArticle[] = [
  TOP_ALTERNATIVES_ARTICLE,
  HASTEBIN_ALTERNATIVE_ARTICLE,
  PRIVATEBIN_VS_IPASTEIT_ARTICLE,
  SHARE_ENV_SAFELY_ARTICLE,
  CICD_JSON_LOGS_ARTICLE,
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
