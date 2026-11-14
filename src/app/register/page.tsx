import type { Metadata } from "next";
import { LoginScreen } from "@/pages/login-screen";

export const metadata: Metadata = {
  title: "Create an Account — IPasteIt Developer Registration",
  description:
    "Register for a free IPasteIt developer account. Enjoy permanent retention options, custom vanity aliases, and API dashboard management.",
  alternates: {
    canonical: "https://ipasteit.bond/register",
  },
  openGraph: {
    title: "Create an Account | IPasteIt",
    description: "Create a free IPasteIt developer account.",
    url: "https://ipasteit.bond/register",
  },
};

export default function RegisterPage() {
  return <LoginScreen initialMode="register" />;
}
