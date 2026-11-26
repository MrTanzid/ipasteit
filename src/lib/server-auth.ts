import { NextRequest } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { UserProfile } from "@/data/types";

function getConfiguredAdminEmails(): string[] {
  return (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

/**
 * Verifies the Bearer Supabase access token from an incoming API request,
 * ensures a matching `public.profiles` record exists, and resolves role via DB or `ADMIN_EMAILS`.
 */
export async function getAuthenticatedUser(req: NextRequest): Promise<UserProfile | null> {
  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.slice("Bearer ".length).trim();
  if (!token) return null;

  const supabase = getSupabase();
  if (!supabase) return null;

  try {
    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data?.user) {
      return null;
    }

    const authUser = data.user;
    const email = authUser.email || "";
    const { data: profile } = await supabase
      .from("profiles")
      .select("display_name, avatar_url, role, created_at")
      .eq("id", authUser.id)
      .maybeSingle();

    const adminEmails = getConfiguredAdminEmails();
    const isEmailAdmin = Boolean(email && adminEmails.includes(email.toLowerCase()));
    const isAdmin = profile?.role === "admin" || isEmailAdmin;
    const displayName =
      profile?.display_name ||
      (email ? email.split("@")[0] : `user-${authUser.id.slice(0, 6)}`);

    // Keep public.profiles synced so pastes.user_id and admin_audit_logs foreign keys never fail
    if (!profile || (isEmailAdmin && profile.role !== "admin")) {
      try {
        await supabase.from("profiles").upsert(
          {
            id: authUser.id,
            display_name: displayName,
            role: isAdmin ? "admin" : "user",
          },
          { onConflict: "id" }
        );
      } catch {
        // Ignore if table not yet migrated
      }
    }

    return {
      id: authUser.id,
      email,
      displayName,
      avatarUrl: profile?.avatar_url || undefined,
      role: isAdmin ? "admin" : "user",
      createdAt: profile?.created_at || authUser.created_at || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export async function requireAdminUser(req: NextRequest): Promise<UserProfile | null> {
  const user = await getAuthenticatedUser(req);
  if (!user || user.role !== "admin") {
    return null;
  }
  return user;
}
