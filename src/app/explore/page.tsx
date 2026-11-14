import type { Metadata } from "next";
import { ExploreScreen } from "@/pages/explore-screen";

export const metadata: Metadata = {
  title: "Explore Public Pastes & Code Snippets",
  description:
    "Browse recent public code snippets, configuration files, shell scripts, and technical notes shared by the developer community on IPasteIt.",
  alternates: {
    canonical: "https://ipasteit.bond/explore",
  },
  openGraph: {
    title: "Explore Public Pastes & Code Snippets | IPasteIt",
    description: "Browse recent public code snippets, scripts, and logs.",
    url: "https://ipasteit.bond/explore",
  },
};

export default function ExplorePage() {
  return <ExploreScreen />;
}
