import {
  savePasteRecord,
  getPasteRecord,
  updatePasteRecord,
  deletePasteRecord,
} from "./storage";
import { Paste, PasteCreatePayload, PasteCreateResult } from "./types";
import {
  generateSecureSlug,
  generateManagementToken,
  sha256,
  calculateExpirationDate,
  verifyTokenHash,
} from "./crypto";

const MAX_ANON_BYTES = 512 * 1024; // 512 KB

export async function createPaste(
  payload: PasteCreatePayload,
  userId: string | null = null
): Promise<PasteCreateResult> {
  if (typeof window !== "undefined") {
    const res = await fetch("/api/pastes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `Failed to create paste: ${res.statusText}`);
    }
    return await res.json();
  }

  const byteSize = Buffer.byteLength(payload.content, "utf8");
  if (byteSize > MAX_ANON_BYTES && !userId) {
    throw new Error("Payload exceeds anonymous size limit of 512 KB");
  }
  if (!payload.content || payload.content.trim().length === 0) {
    throw new Error("Paste content cannot be empty");
  }

  const slug = generateSecureSlug(8);
  const managementToken = !userId ? generateManagementToken() : undefined;
  const deletionTokenHash = managementToken ? sha256(managementToken) : null;
  const passwordHash =
    payload.password && payload.password.trim().length > 0
      ? sha256(payload.password)
      : null;
  const expiresAt = calculateExpirationDate(payload.expiration);

  const now = new Date().toISOString();
  const paste: Paste = {
    id: `paste_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
    slug,
    user_id: userId,
    title: payload.title?.trim() || null,
    content: payload.content,
    syntax: payload.syntax || "plaintext",
    visibility: payload.visibility || "unlisted",
    is_discoverable: payload.visibility === "public",
    password_hash: passwordHash,
    expires_at: expiresAt,
    burn_after_reading: Boolean(payload.burnAfterReading),
    consumed_at: null,
    allow_duplicate: payload.allowDuplicate !== false,
    deletion_token_hash: deletionTokenHash,
    view_count: 0,
    status: "active",
    created_at: now,
    updated_at: now,
    author_name: userId ? "Registered Dev" : "Anonymous",
  };

  await savePasteRecord(paste);

  const lines = payload.content.split("\n").length;
  return {
    slug,
    url: `https://ipasteit.bond/p/${slug}`,
    rawUrl: `https://ipasteit.bond/raw/${slug}`,
    managementToken,
    expiresAt,
    burnAfterReading: paste.burn_after_reading,
    isProtected: Boolean(paste.password_hash),
    title: paste.title || undefined,
    syntax: paste.syntax,
    lineCount: lines,
    byteSize,
  };
}

export async function getPasteBySlug(
  slug: string,
  options: { peek?: boolean } = {}
): Promise<{
  paste?: Paste;
  isProtected?: boolean;
  isBurned?: boolean;
  isExpired?: boolean;
  notFound?: boolean;
}> {
  if (typeof window !== "undefined") {
    try {
      const url = `/api/pastes/${encodeURIComponent(slug)}${options.peek ? "?peek=true" : ""}`;
      const res = await fetch(url);
      if (res.status === 404) return { notFound: true };
      if (res.status === 410) {
        const data = await res.json().catch(() => ({}));
        if (data.error && data.error.includes("consumed")) {
          return { isBurned: true };
        }
        return { isExpired: true };
      }
      if (!res.ok) return { notFound: true };
      const data = await res.json();
      if (data.isProtected) {
        return { isProtected: true, paste: data };
      }
      return { paste: data };
    } catch {
      return { notFound: true };
    }
  }

  const paste = await getPasteRecord(slug);
  if (!paste || paste.status === "deleted") {
    return { notFound: true };
  }

  // Check Expiration
  if (paste.expires_at && new Date(paste.expires_at).getTime() < Date.now()) {
    paste.status = "expired";
    await updatePasteRecord(slug, { status: "expired" });
    return { isExpired: true };
  }

  // Check Consumed / Burned
  if (paste.status === "consumed") {
    return { isBurned: true };
  }

  // Password Protected Check
  if (paste.password_hash) {
    return {
      isProtected: true,
      paste: {
        ...paste,
        content: "", // Redact content until unlocked
      },
    };
  }

  // Atomic Burn After Reading (skip if peeking)
  if (paste.burn_after_reading && !options.peek) {
    paste.status = "consumed";
    paste.consumed_at = new Date().toISOString();
    await updatePasteRecord(slug, {
      status: "consumed",
      consumed_at: paste.consumed_at,
    });
  }

  // Increment view counter (skip if peeking)
  if (!options.peek) {
    paste.view_count += 1;
    await updatePasteRecord(slug, { view_count: paste.view_count });
  }

  return { paste };
}

export async function unlockPaste(slug: string, passwordAttempt: string): Promise<Paste | null> {
  if (typeof window !== "undefined") {
    const res = await fetch(`/api/pastes/${encodeURIComponent(slug)}/unlock`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: passwordAttempt }),
    });
    if (!res.ok) return null;
    return await res.json();
  }

  const paste = await getPasteRecord(slug);
  if (!paste || paste.status !== "active") return null;
  if (!paste.password_hash) return paste;

  const attemptHash = sha256(passwordAttempt);
  if (attemptHash !== paste.password_hash) {
    return null;
  }

  // If Burn-After-Reading was paired with password, consume on successful unlock
  if (paste.burn_after_reading) {
    paste.status = "consumed";
    paste.consumed_at = new Date().toISOString();
    await updatePasteRecord(slug, {
      status: "consumed",
      consumed_at: paste.consumed_at,
    });
  }

  paste.view_count += 1;
  await updatePasteRecord(slug, { view_count: paste.view_count });
  return paste;
}

export async function deletePaste(
  slug: string,
  managementToken?: string,
  userId?: string
): Promise<boolean> {
  if (typeof window !== "undefined") {
    const headers: Record<string, string> = {};
    if (managementToken) headers["x-management-token"] = managementToken;
    if (userId) headers["x-user-id"] = userId;
    const res = await fetch(`/api/pastes/${encodeURIComponent(slug)}`, {
      method: "DELETE",
      headers,
    });
    return res.ok;
  }

  const paste = await getPasteRecord(slug);
  if (!paste) return false;

  // Authorization check
  if (userId && paste.user_id === userId) {
    await deletePasteRecord(slug);
    return true;
  }

  if (managementToken && paste.deletion_token_hash) {
    if (verifyTokenHash(managementToken, paste.deletion_token_hash)) {
      await deletePasteRecord(slug);
      return true;
    }
  }

  return false;
}

