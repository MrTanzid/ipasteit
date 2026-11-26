import type { Metadata } from "next";
import { HomeScreen } from "@/pages/home-screen";

export const metadata: Metadata = {
  title: "Burn-After-Reading Pastebin — Self-Destructing Secret Links",
  description:
    "Share one-time passwords, .env secrets, and API tokens with atomic burn-after-reading links and client-side AES-256-GCM encryption. No login required.",
  alternates: {
    canonical: "https://ipasteit.bond/tools/burn-after-reading",
  },
  openGraph: {
    title: "Burn-After-Reading Pastebin — Self-Destructing Links | IPasteIt",
    description:
      "Create ephemeral self-destructing code & secret links that vanish after the first read.",
    url: "https://ipasteit.bond/tools/burn-after-reading",
  },
};

export default function BurnAfterReadingToolPage() {
  return (
    <HomeScreen
      initialBurnAfterReading={true}
      initialExpiration="10m"
      initialLanguage="plaintext"
      headline="Burn-After-Reading Pastebin (One-Time Secret Share)"
      subheadline="Burn-after-reading and a 10-minute TTL are pre-enabled. Enable optional passphrase encryption to seal your secret in browser memory with AES-256-GCM before upload."
    />
  );
}
