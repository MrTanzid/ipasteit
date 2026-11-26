"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogIn, UserPlus, Lock, AlertCircle, CheckCircle2 } from "lucide-react";
import { SubHeaderBar } from "@/components/layout/sub-header-bar";
import { Button } from "@/components/ui/button";
import {
  loginUser,
  registerUser,
  loginWithGitHub,
  isSupabaseAuthConfigured,
} from "@/data/auth";

export function LoginScreen({ initialMode = "login" }: { initialMode?: "login" | "register" }) {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const authReady = isSupabaseAuthConfigured();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    setError(null);
    setNotice(null);
    try {
      if (mode === "login") {
        const user = await loginUser(email, password);
        router.push(user.role === "admin" ? "/admin" : "/dashboard");
      } else {
        const res = await registerUser(email, password);
        if (res.requiresEmailConfirmation) {
          setNotice("Check your email inbox to confirm your account before signing in.");
        } else {
          router.push("/dashboard");
        }
      }
    } catch (err: any) {
      setError(err.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleGitHub = async () => {
    setError(null);
    setNotice(null);
    try {
      await loginWithGitHub();
    } catch (err: any) {
      setError(err.message || "GitHub sign-in unavailable.");
    }
  };

  return (
    <>
      <SubHeaderBar
        breadcrumbs={[{ label: "auth", href: "/login" }, { label: mode === "login" ? "sign_in" : "register" }]}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-space-lg md:px-margin-lg py-space-xl">
        <div className="mb-space-xl border-b border-outline-variant pb-space-lg">
          <h1 className="text-headline-lg font-bold text-on-surface tracking-tight">
            {mode === "login" ? "Sign in to your account" : "Create your account"}
          </h1>
          <p className="text-body-md text-on-surface-variant mt-1.5 max-w-xl leading-relaxed">
            Manage your saved snippets and access moderation tools when authorized. Anonymous paste creation works without an account.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          <section className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded overflow-hidden">
            <div className="flex border-b border-outline-variant bg-surface-container-low">
              <button
                type="button"
                onClick={() => {
                  setMode("login");
                  setError(null);
                  setNotice(null);
                }}
                className={`flex-1 min-h-[48px] py-space-md px-space-lg text-center font-medium text-label-md flex items-center justify-center gap-2 transition-all ${
                  mode === "login"
                    ? "border-b-2 border-primary bg-surface-container-lowest text-primary font-semibold"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setError(null);
                  setNotice(null);
                }}
                className={`flex-1 min-h-[48px] py-space-md px-space-lg text-center font-medium text-label-md flex items-center justify-center gap-2 transition-all ${
                  mode === "register"
                    ? "border-b-2 border-primary bg-surface-container-lowest text-primary font-semibold"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                <UserPlus className="w-4 h-4" />
                <span>Create Account</span>
              </button>
            </div>

            <div className="p-6 sm:p-space-xl">
              {!authReady && (
                <div role="status" className="mb-4 p-3 rounded border border-outline-variant bg-surface-container-low text-xs text-on-surface-variant">
                  Configure <code className="font-mono text-on-surface">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
                  <code className="font-mono text-on-surface">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to enable account sign-in and admin access.
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="mb-4 p-3 rounded border border-error/40 bg-error-container/30 text-sm text-on-error-container flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-error shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {notice && (
                <div
                  role="status"
                  className="mb-4 p-3 rounded border border-primary/40 bg-primary/10 text-sm text-on-surface flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{notice}</span>
                </div>
              )}

              <button
                type="button"
                onClick={handleGitHub}
                disabled={!authReady || loading}
                className="w-full min-h-[44px] bg-surface-container-high text-on-surface hover:bg-surface-container-highest disabled:opacity-50 px-space-md py-2.5 rounded text-label-md flex items-center justify-between transition-colors border border-outline-variant mb-4"
              >
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      clipRule="evenodd"
                      fillRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                  <span>Continue with GitHub</span>
                </div>
                <span className="font-mono text-[10px] text-on-surface-variant">OAuth</span>
              </button>

              <div className="relative my-4 text-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-outline-variant" />
                </div>
                <span className="relative bg-surface-container-lowest px-2 font-mono text-[11px] text-outline uppercase">
                  or email & password
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="developer-email" className="block text-label-md font-medium text-on-surface mb-1">
                    Email Address
                  </label>
                  <input
                    id="developer-email"
                    name="email"
                    type="email"
                    autoComplete="username"
                    spellCheck={false}
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full min-h-[44px] px-3 py-2 bg-surface-container-lowest border border-outline-variant rounded text-base md:text-body-md text-on-surface focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="developer-password" className="text-label-md font-medium text-on-surface">
                      Password
                    </label>
                    <Link href="/contact" className="text-primary font-mono text-[11px] hover:underline">
                      Need help?
                    </Link>
                  </div>
                  <input
                    id="developer-password"
                    name="password"
                    type="password"
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full min-h-[44px] px-3 py-2 bg-surface-container-lowest border border-outline-variant rounded text-base md:text-body-md text-on-surface focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
                  />
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  type="submit"
                  disabled={!authReady || loading}
                  className="w-full font-semibold"
                >
                  {loading
                    ? "Authenticating..."
                    : mode === "login"
                    ? "Sign In"
                    : "Create Account"}
                </Button>
              </form>
            </div>
          </section>

          <aside className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded p-space-lg space-y-4">
            <div className="flex items-center gap-2 border-b border-outline-variant pb-3">
              <Lock className="w-4 h-4 text-primary" />
              <h2 className="text-headline-sm font-semibold text-on-surface">Security Architecture</h2>
            </div>
            <div className="space-y-3 text-body-sm text-on-surface-variant leading-relaxed">
              <p>
                <strong>Client-Side Encryption:</strong> Passphrase-protected pastes derive keys locally via PBKDF2-SHA256 + AES-256-GCM before upload.
              </p>
              <p>
                <strong>Role-Verified Admin Access:</strong> Moderation routes require server-verified Supabase JWT sessions with the <code className="font-mono text-on-surface">admin</code> role.
              </p>
              <p>
                <strong>Zero Compulsory Login:</strong> Public, unlisted, encrypted, and burn-after-reading pastes work anonymously from the homepage or <code className="font-mono text-on-surface">/api/pastes</code>.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}

export default LoginScreen;
