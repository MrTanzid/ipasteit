import type { Metadata } from "next";
import { LoginScreen } from "@/pages/login-screen";

export const metadata: Metadata = {
  title: "Log In",
  description:
    "Log in to your IPasteIt account to manage your pastes, configure private API keys, and monitor paste analytics.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: "https://ipasteit.bond/login",
  },
  openGraph: {
    title: "Log In | IPasteIt",
    description: "Sign in to your IPasteIt developer account.",
    url: "https://ipasteit.bond/login",
  },
};

export default function LoginPage() {
  return <LoginScreen initialMode="login" />;
}
