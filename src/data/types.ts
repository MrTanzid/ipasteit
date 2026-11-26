export type PasteVisibility = "public" | "unlisted" | "private";
export type PasteStatus = "active" | "consumed" | "expired" | "quarantined" | "deleted";

export interface Paste {
  id: string;
  slug: string;
  user_id: string | null;
  title: string | null;
  content: string;
  syntax: string;
  visibility: PasteVisibility;
  is_discoverable: boolean;
  password_hash: string | null;
  expires_at: string | null;
  burn_after_reading: boolean;
  consumed_at: string | null;
  allow_duplicate: boolean;
  deletion_token_hash: string | null;
  view_count: number;
  status: PasteStatus;
  created_at: string;
  updated_at: string;
  author_name?: string;
}

export interface PasteCreatePayload {
  title?: string;
  content: string;
  syntax: string;
  visibility: PasteVisibility;
  expiration: "never" | "10m" | "1h" | "1d" | "7d" | "30d";
  password?: string;
  isClientEncrypted?: boolean;
  burnAfterReading?: boolean;
  allowDuplicate?: boolean;
}

export interface PasteUpdatePayload {
  title?: string;
  content?: string;
  syntax?: string;
  visibility?: PasteVisibility;
}

export interface PasteCreateResult {
  slug: string;
  url: string;
  rawUrl: string;
  managementToken?: string;
  expiresAt: string | null;
  burnAfterReading: boolean;
  isProtected: boolean;
  title?: string;
  syntax: string;
  lineCount: number;
  byteSize: number;
}

export interface AbuseReportPayload {
  targetSlug: string;
  violationCategory: string;
  details?: string;
  reporterEmail?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string;
  role: "user" | "admin";
  createdAt: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  keywords?: string[];
  keyTakeaways?: Array<{ title: string; detail: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  author: {
    name: string;
    handle: string;
    role: string;
    bio?: string;
  };
  publishedAt: string;
  updatedAt?: string;
  isoDate?: string;
  readingTime: string;
  featured?: boolean;
}


