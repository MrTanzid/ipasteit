import { createClient, SupabaseClient } from "@supabase/supabase-js";

let supabaseAdmin: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (typeof window !== "undefined") {
    return null;
  }

  if (supabaseAdmin) return supabaseAdmin;

  const url =
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key || url.includes("your-project")) {
    return null;
  }

  try {
    supabaseAdmin = createClient(url, key, {
      auth: { persistSession: false },
    });
    return supabaseAdmin;
  } catch {
    return null;
  }
}
