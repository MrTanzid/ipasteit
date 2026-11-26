import {
  savePasteRecord,
  getPasteRecord,
  updatePasteRecord,
  deletePasteRecord,
  consumeBurnPasteRecord,
} from "./storage";
import { Paste, PasteCreatePayload, PasteCreateResult, PasteUpdatePayload } from "./types";
import {
  generateSecureSlug,
  generateManagementToken,
  sha256,
  hashPassword,
  verifyPasswordHash,
  calculateExpirationDate,
  verifyTokenHash,
} from "./crypto";
import {
  isEncryptedEnvelope,
  computeVerifierForEnvelope,
  decryptClientSide,
} from "@/lib/client-crypto";

const MAX_ANON_BYTES = 512 * 1024; // 512 KB

export async function createPaste(
  payload: PasteCreatePayload,
  userId: string | null = null,
  accessToken?: string | null
): Promise<PasteCreateResult> {
  if (typeof window !== "undefined") {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
    const res = await fetch("/api/pastes", {
      method: "POST",
      headers,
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
      ? hashPassword(payload.password)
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

export interface ProtectedPasteMeta {
  slug: string;
  isProtected: true;
  isClientEncrypted?: boolean;
  authMeta?: { authSalt: string; iter: number } | null;
  expiresAt?: string | null;
  createdAt?: string;
}

export async function getPasteBySlug(
  slug: string,
  options: { peek?: boolean } = {}
): Promise<{
  paste?: Paste;
  isProtected?: boolean;
  protectedMeta?: ProtectedPasteMeta;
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
        return { isProtected: true, protectedMeta: data, paste: data };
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

  if (paste.expires_at && new Date(paste.expires_at).getTime() < Date.now()) {
    paste.status = "expired";
    await updatePasteRecord(slug, { status: "expired" });
    return { isExpired: true };
  }

  if (paste.status === "consumed") {
    return { isBurned: true };
  }

  if (paste.password_hash) {
    return {
      isProtected: true,
      paste: {
        ...paste,
        content: "",
      },
    };
  }

  if (paste.burn_after_reading && !options.peek) {
    const consumed = await consumeBurnPasteRecord(slug);
    if (!consumed) {
      return { isBurned: true };
    }
    return { paste: consumed };
  }

  if (!options.peek) {
    paste.view_count += 1;
    await updatePasteRecord(slug, { view_count: paste.view_count });
  }

  return { paste };
}

export async function unlockPaste(
  slug: string,
  passwordAttempt: string,
  authMeta?: { authSalt: string; iter: number } | null
): Promise<Paste | null> {
  if (typeof window !== "undefined") {
    let secretToSend = passwordAttempt;
    if (authMeta?.authSalt) {
      const dummyEnvelope = `IPASTE_E2EE_V1:${JSON.stringify({
        v: 1,
        authSalt: authMeta.authSalt,
        iter: authMeta.iter,
      })}`;
      const verifier = await computeVerifierForEnvelope(dummyEnvelope, passwordAttempt);
      if (verifier) secretToSend = verifier;
    }

    const res = await fetch(`/api/pastes/${encodeURIComponent(slug)}/unlock`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: secretToSend }),
    });
    if (!res.ok) return null;
    const paste = (await res.json()) as Paste;
    if (isEncryptedEnvelope(paste.content)) {
      paste.content = await decryptClientSide(paste.content, passwordAttempt);
    }
    return paste;
  }

  const paste = await getPasteRecord(slug);
  if (!paste || paste.status !== "active") return null;
  if (paste.expires_at && new Date(paste.expires_at).getTime() < Date.now()) {
    await updatePasteRecord(slug, { status: "expired" });
    return null;
  }
  if (!paste.password_hash) return paste;

  if (!verifyPasswordHash(passwordAttempt, paste.password_hash)) {
    return null;
  }

  if (paste.burn_after_reading) {
    const consumed = await consumeBurnPasteRecord(slug);
    return consumed;
  }

  paste.view_count += 1;
  await updatePasteRecord(slug, { view_count: paste.view_count });
  return paste;
}

export async function updatePaste(
  slug: string,
  updates: PasteUpdatePayload,
  managementToken?: string,
  userId?: string,
  accessToken?: string | null
): Promise<Paste | null> {
  if (typeof window !== "undefined") {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (managementToken) headers["x-management-token"] = managementToken;
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
    const res = await fetch(`/api/pastes/${encodeURIComponent(slug)}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify(updates),
    });
    if (!res.ok) return null;
    return await res.json();
  }

  const paste = await getPasteRecord(slug);
  if (!paste || paste.status !== "active") return null;

  const isAuthorized =
    Boolean(userId && paste.user_id === userId) ||
    Boolean(managementToken && paste.deletion_token_hash && verifyTokenHash(managementToken, paste.deletion_token_hash));

  if (!isAuthorized) return null;

  const nextUpdates: Partial<Paste> = {
    updated_at: new Date().toISOString(),
  };
  if (updates.title !== undefined) nextUpdates.title = updates.title.trim() || null;
  if (updates.content !== undefined && updates.content.trim().length > 0) {
    nextUpdates.content = updates.content;
  }
  if (updates.syntax !== undefined) nextUpdates.syntax = updates.syntax;
  if (updates.visibility !== undefined) {
    nextUpdates.visibility = updates.visibility;
    nextUpdates.is_discoverable = updates.visibility === "public";
  }

  await updatePasteRecord(slug, nextUpdates);
  return { ...paste, ...nextUpdates };
}

export async function deletePaste(
  slug: string,
  managementToken?: string,
  userId?: string,
  accessToken?: string | null
): Promise<boolean> {
  if (typeof window !== "undefined") {
    const headers: Record<string, string> = {};
    if (managementToken) headers["x-management-token"] = managementToken;
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
    const res = await fetch(`/api/pastes/${encodeURIComponent(slug)}`, {
      method: "DELETE",
      headers,
    });
    return res.ok;
  }

  const paste = await getPasteRecord(slug);
  if (!paste) return false;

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
