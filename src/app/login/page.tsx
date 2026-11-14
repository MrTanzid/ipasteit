import type { Metadata } from "next";
import { LoginScreen } from "@/pages/login-screen";

export const metadata: Metadata = {
  title: "Log In to IPasteIt — Developer Authentication",
  description:
    "Log in to your IPasteIt account to manage your pastes, configure private API keys, and monitor paste analytics.",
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
