import type { Metadata } from "next";
import { DocsScreen } from "@/pages/docs-screen";

export const metadata: Metadata = {
  title: "Developer Documentation — API & Terminal CLI Guide",
  description:
    "Complete developer reference for IPasteIt: HTTP REST API, curl/wget pipe commands, authentication, raw text streaming, and client-side encryption.",
  alternates: {
    canonical: "https://ipasteit.bond/docs",
  },
  openGraph: {
    title: "Developer Documentation — API & Terminal CLI Guide | IPasteIt",
    description: "HTTP REST API specifications and terminal integration workflows.",
    url: "https://ipasteit.bond/docs",
  },
};

export default function DocsPage() {
  return <DocsScreen />;
}
