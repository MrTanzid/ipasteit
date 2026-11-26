import type { Metadata } from "next";
import { HomeScreen } from "@/pages/home-screen";

export const metadata: Metadata = {
  title: "Share JSON Online — Format, Prettify & Get a Raw Endpoint",
  description:
    "Paste, prettify, and share JSON payloads with syntax highlighting, line-link anchors, and an instant plain-text /raw endpoint. Free and ad-free.",
  alternates: {
    canonical: "https://ipasteit.bond/tools/share-json",
  },
  openGraph: {
    title: "Share JSON Online — Format & Share Payloads | IPasteIt",
    description: "Format JSON payloads cleanly and generate shareable web and raw URLs.",
    url: "https://ipasteit.bond/tools/share-json",
  },
};

export default function ShareJsonToolPage() {
  return (
    <HomeScreen
      initialLanguage="json"
      initialExpiration="1d"
      headline="Share & Format JSON Online"
      subheadline="Paste raw API responses or config objects, click Format in the editor toolbar to prettify, and share a clean link or plain-text /raw endpoint."
    />
  );
}
