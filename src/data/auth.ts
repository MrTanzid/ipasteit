import { createBrowserClient } from "@supabase/ssr";
import { UserProfile } from "./types";

function getBrowserSupabase() {
  if (typeof window === "undefined") return null;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey || url.includes("your-project") || anonKey.includes("your-anon-key")) {
    return null;
  }
  return createBrowserClient(url, anonKey);
}

export function isSupabaseAuthConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(url && anonKey && !url.includes("your-project") && !anonKey.includes("your-anon-key"));
}

async function resolveProfile(
  supabase: NonNullable<ReturnType<typeof getBrowserSupabase>>,
  userId: string,
  email: string,
  accessToken?: string,
  createdAt?: string
): Promise<UserProfile> {
  if (accessToken) {
    try {
      const res = await fetch("/api/auth/me", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.user) return data.user as UserProfile;
      }
    } catch {
      // Fall back to direct profile query below
    }
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name, avatar_url, role, created_at")
    .eq("id", userId)
    .maybeSingle();

  return {
    id: userId,
    email,
    displayName: profile?.display_name || (email ? email.split("@")[0] : `user-${userId.slice(0, 6)}`),
    avatarUrl: profile?.avatar_url || undefined,
    role: profile?.role === "admin" ? "admin" : "user",
    createdAt: profile?.created_at || createdAt || new Date().toISOString(),
  };
}

export async function getAccessToken(): Promise<string | null> {
  const supabase = getBrowserSupabase();
  if (!supabase) return null;
  try {
    const { data } = await supabase.auth.getSession();
    return data.session?.access_token ?? null;
  } catch {
    return null;
  }
}

export async function getCurrentUser(): Promise<UserProfile | null> {
  const supabase = getBrowserSupabase();
  if (!supabase) return null;

  try {
    const { data: sessionData } = await supabase.auth.getSession();
    const token = sessionData.session?.access_token;
    if (!token) return null;

    const { data, error } = await supabase.auth.getUser();
    if (error || !data?.user) return null;
    return await resolveProfile(
      supabase,
      data.user.id,
      data.user.email || "",
      token,
      data.user.created_at
    );
  } catch {
    return null;
  }
}

export async function loginUser(email: string, password: string): Promise<UserProfile> {
  const supabase = getBrowserSupabase();
  if (!supabase) {
    throw new Error("Authentication requires Supabase environment variables (NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY).");
  }

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) {
    throw new Error(error?.message || "Invalid email or password.");
  }

  return await resolveProfile(
    supabase,
    data.user.id,
    data.user.email || email,
    data.session?.access_token,
    data.user.created_at
  );
}

export async function registerUser(
  email: string,
  password: string
): Promise<{ user: UserProfile | null; requiresEmailConfirmation: boolean }> {
  const supabase = getBrowserSupabase();
  if (!supabase) {
    throw new Error("Registration requires Supabase environment variables (NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY).");
  }

  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) {
    throw new Error(error.message || "Unable to create account.");
  }

  if (!data.session || !data.user) {
    return { user: null, requiresEmailConfirmation: true };
  }

  const user = await resolveProfile(
    supabase,
    data.user.id,
    data.user.email || email,
    data.session.access_token,
    data.user.created_at
  );
  return { user, requiresEmailConfirmation: false };
}

export async function loginWithGitHub(): Promise<void> {
  const supabase = getBrowserSupabase();
  if (!supabase) {
    throw new Error("GitHub OAuth requires Supabase environment configuration.");
  }

  const { error } = await supabase.auth.signInWithOAuth({
    provider: "github",
    options: {
      redirectTo: `${window.location.origin}/dashboard`,
    },
  });
  if (error) {
    throw new Error(error.message || "Unable to start GitHub OAuth flow.");
  }
}

export async function logoutUser(): Promise<void> {
  const supabase = getBrowserSupabase();
  if (!supabase) return;
  await supabase.auth.signOut().catch(() => {});
}
