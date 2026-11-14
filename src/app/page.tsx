import type { Metadata } from "next";
import { HomeScreen } from "@/pages/home-screen";

export const metadata: Metadata = {
  title: "IPasteIt — Utilitarian Developer Text & Code Sharing",
  description:
    "Fast, zero-clutter developer text and code sharing. Ephemeral burn-after-reading, client-side zero-knowledge encryption, and instant terminal curl streaming.",
  alternates: {
    canonical: "https://ipasteit.bond",
  },
  openGraph: {
    title: "IPasteIt — Utilitarian Developer Text & Code Sharing",
    description:
      "Share code snippets, configurations, and logs with zero friction. Instant curl endpoints and client-side encryption.",
    url: "https://ipasteit.bond",
    siteName: "IPasteIt",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://ipasteit.bond/og-image.png",
        width: 1200,
        height: 630,
        alt: "IPasteIt Developer Text & Code Sharing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IPasteIt — Utilitarian Developer Text & Code Sharing",
    description:
      "Share code snippets and logs with zero friction. Ephemeral burn protection and instant curl piping.",
    images: ["https://ipasteit.bond/og-image.png"],
  },
};

export default function HomePage() {
  return <HomeScreen />;
}
