import { Paste } from "./types";
import { getSupabase } from "@/lib/supabase";

// In-memory runtime store for server execution (serves as immediate database or fallback when Supabase keys are unset)
class MemoryStore {
  private pastes: Map<string, Paste> = new Map();

  public get(slug: string): Paste | undefined {
    return this.pastes.get(slug);
  }

  public set(slug: string, paste: Paste): void {
    this.pastes.set(slug, paste);
  }

  public delete(slug: string): boolean {
    return this.pastes.delete(slug);
  }

  public all(): Paste[] {
    return Array.from(this.pastes.values());
  }
}

// Global singleton across hot reloads in Next.js development
const globalStore = global as unknown as { __ipasteitMemoryStore?: MemoryStore };
export const memoryStore = globalStore.__ipasteitMemoryStore || new MemoryStore();
if (process.env.NODE_ENV !== "production") {
  globalStore.__ipasteitMemoryStore = memoryStore;
}

export async function savePasteRecord(paste: Paste): Promise<void> {
  memoryStore.set(paste.slug, paste);
  const supabase = getSupabase();
  if (!supabase) return;

  try {
    const { error } = await supabase.from("pastes").upsert(
      {
        slug: paste.slug,
        user_id: paste.user_id,
        title: paste.title,
        content: paste.content,
        syntax: paste.syntax,
        visibility: paste.visibility,
        is_discoverable: paste.is_discoverable,
        password_hash: paste.password_hash,
        expires_at: paste.expires_at,
        burn_after_reading: paste.burn_after_reading,
        consumed_at: paste.consumed_at,
        allow_duplicate: paste.allow_duplicate,
        deletion_token_hash: paste.deletion_token_hash,
        view_count: paste.view_count,
        status: paste.status,
        created_at: paste.created_at,
        updated_at: paste.updated_at,
      },
      { onConflict: "slug" }
    );
    if (error) {
      console.warn("Supabase upsert warning:", error.message);
    }
  } catch (err: any) {
    console.warn("Supabase upsert exception:", err.message);
  }
}

export async function getPasteRecord(slug: string): Promise<Paste | undefined> {
  const supabase = getSupabase();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("pastes")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();

      if (!error && data) {
        const paste: Paste = {
          id: data.id,
          slug: data.slug,
          user_id: data.user_id,
          title: data.title,
          content: data.content,
          syntax: data.syntax,
          visibility: data.visibility,
          is_discoverable: data.is_discoverable,
          password_hash: data.password_hash,
          expires_at: data.expires_at,
          burn_after_reading: data.burn_after_reading,
          consumed_at: data.consumed_at,
          allow_duplicate: data.allow_duplicate,
          deletion_token_hash: data.deletion_token_hash,
          view_count: Number(data.view_count || 0),
          status: data.status,
          created_at: data.created_at,
          updated_at: data.updated_at,
          author_name: data.user_id ? "Registered Dev" : "Anonymous",
        };
        memoryStore.set(slug, paste);
        return paste;
      }
    } catch {
      // Fallback to memory
    }
  }
  return memoryStore.get(slug);
}

export async function updatePasteRecord(slug: string, updates: Partial<Paste>): Promise<void> {
  const existing = memoryStore.get(slug);
  if (existing) {
    Object.assign(existing, updates);
  }

  const supabase = getSupabase();
  if (!supabase) return;

  try {
    const payload: Record<string, any> = { ...updates, updated_at: new Date().toISOString() };
    delete payload.author_name;
    delete payload.id;
    await supabase.from("pastes").update(payload).eq("slug", slug);
  } catch {
    // Fallback
  }
}

export async function consumeBurnPasteRecord(slug: string): Promise<Paste | null> {
  const supabase = getSupabase();
  if (supabase) {
    try {
      const nowIso = new Date().toISOString();
      const { data, error } = await supabase
        .from("pastes")
        .update({
          status: "consumed",
          consumed_at: nowIso,
          updated_at: nowIso,
        })
        .eq("slug", slug)
        .eq("status", "active")
        .select("*")
        .maybeSingle();

      if (!error && data) {
        memoryStore.delete(slug);
        return {
          id: data.id,
          slug: data.slug,
          user_id: data.user_id,
          title: data.title,
          content: data.content,
          syntax: data.syntax,
          visibility: data.visibility,
          is_discoverable: data.is_discoverable,
          password_hash: data.password_hash,
          expires_at: data.expires_at,
          burn_after_reading: data.burn_after_reading,
          consumed_at: data.consumed_at,
          allow_duplicate: data.allow_duplicate,
          deletion_token_hash: data.deletion_token_hash,
          view_count: Number(data.view_count || 0) + 1,
          status: "consumed",
          created_at: data.created_at,
          updated_at: data.updated_at,
          author_name: data.user_id ? "Registered Dev" : "Anonymous",
        };
      }
      if (!error && !data) {
        return null;
      }
    } catch {
      // Fallback to memory store
    }
  }

  const existing = memoryStore.get(slug);
  if (!existing || existing.status !== "active") return null;
  if (existing.expires_at && new Date(existing.expires_at).getTime() < Date.now()) {
    existing.status = "expired";
    return null;
  }

  const snapshot: Paste = { ...existing };
  existing.status = "consumed";
  existing.consumed_at = new Date().toISOString();
  existing.view_count += 1;
  snapshot.status = "consumed";
  snapshot.consumed_at = existing.consumed_at;
  snapshot.view_count = existing.view_count;
  return snapshot;
}

export async function deletePasteRecord(slug: string): Promise<boolean> {
  memoryStore.delete(slug);
  const supabase = getSupabase();
  if (supabase) {
    try {
      await supabase.from("pastes").update({ status: "deleted" }).eq("slug", slug);
    } catch {
      // Fallback
    }
  }
  return true;
}

export async function getAllPastesRecord(): Promise<Paste[]> {
  const supabase = getSupabase();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("pastes")
        .select("*")
        .neq("status", "deleted")
        .order("created_at", { ascending: false });

      if (!error && data) {
        return data.map((d) => ({
          id: d.id,
          slug: d.slug,
          user_id: d.user_id,
          title: d.title,
          content: d.content,
          syntax: d.syntax,
          visibility: d.visibility,
          is_discoverable: d.is_discoverable,
          password_hash: d.password_hash,
          expires_at: d.expires_at,
          burn_after_reading: d.burn_after_reading,
          consumed_at: d.consumed_at,
          allow_duplicate: d.allow_duplicate,
          deletion_token_hash: d.deletion_token_hash,
          view_count: Number(d.view_count || 0),
          status: d.status,
          created_at: d.created_at,
          updated_at: d.updated_at,
          author_name: d.user_id ? "Registered Dev" : "Anonymous",
        }));
      }
    } catch {
      // Fallback
    }
  }
  return memoryStore.all();
}

