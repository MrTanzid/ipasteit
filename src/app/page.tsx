import type { Metadata } from "next";
import { HomeScreen } from "@/pages/home-screen";
import { queryPublicPastes } from "@/data/explore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    absolute: "IPasteIt — Free Encrypted Pastebin & Terminal Code Sharing",
  },
  description:
    "Fast, ad-free developer pastebin with client-side AES-256-GCM encryption, burn-after-reading links, secret scrubbing, and 1-line terminal curl piping.",
  alternates: {
    canonical: "https://ipasteit.bond",
  },
  openGraph: {
    title: "IPasteIt — Free Encrypted Pastebin & Terminal Code Sharing",
    description:
      "Share code snippets, configurations, and logs with zero friction. Instant curl endpoints and client-side AES-256-GCM encryption.",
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
    title: "IPasteIt — Free Encrypted Pastebin & Terminal Code Sharing",
    description:
      "Share code snippets and logs with zero friction. Ephemeral burn protection, client-side encryption, and instant curl piping.",
    images: ["https://ipasteit.bond/og-image.png"],
  },
};

export default async function HomePage() {
  const recent = await queryPublicPastes({ limit: 5 }).catch(() => ({
    pastes: [],
    total: 0,
    page: 1,
    totalPages: 1,
  }));

  return <HomeScreen initialRecentPastes={recent.pastes} />;
}
