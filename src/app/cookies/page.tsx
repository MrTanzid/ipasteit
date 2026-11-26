import type { Metadata } from "next";
import { LegalScreen } from "@/pages/legal-screen";

export const metadata: Metadata = {
  title: "Cookie & Local Storage Policy",
  description:
    "IPasteIt's Cookie Policy details our minimal storage architecture: zero third-party tracking cookies, essential session tokens, and local preferences.",
  alternates: {
    canonical: "https://ipasteit.bond/cookies",
  },
  openGraph: {
    title: "Cookie & Local Storage Policy | IPasteIt",
    description: "Zero third-party tracking cookies and essential browser storage disclosure.",
    url: "https://ipasteit.bond/cookies",
  },
};

export default function CookiesPage() {
  return (
    <LegalScreen
      title="Cookie & Local Storage Policy"
      category="COOKIES"
      lastUpdated="November 12, 2026"
      currentPath="/cookies"
      sections={[
        {
          heading: "1. Zero Advertising & Tracking Cookies",
          body: `IPasteIt does not run third-party advertising networks, behavioral tracking pixels, or ad-targeting cookies:
• Essential operations such as anonymous paste creation, client-side encryption, burn-after-reading, and terminal curl piping do not set tracking cookies.
• We do not sell, rent, or share visitor telemetry with third-party ad exchanges.`,
        },
        {
          heading: "2. Strictly Necessary First-Party Cookies",
          body: `When you sign in to an optional IPasteIt account, our authentication provider sets strictly necessary session storage/cookies to maintain your authenticated state across requests. These tokens are scoped exclusively to first-party authentication and moderation workflows.`,
        },
        {
          heading: "3. Browser Local & Session Storage",
          body: `To provide a fast developer-focused workflow, we store strictly functional preferences in your browser:
• 'ipasteit_theme': Saves your visual appearance preference ('dark' vs 'light').
• 'ipasteit_defaults': Optional default syntax, expiration, and visibility saved from account preferences.
• Session management tokens ('pb_mgmt_*'): Stored temporarily in sessionStorage after creating an anonymous paste so you can edit or delete it immediately.`,
        },
        {
          heading: "4. Managing and Clearing Storage",
          body: `You can purge localStorage and cookies at any time through your browser's Developer Tools or Settings menu (Clear Site Data for ipasteit.bond). The core editor and raw endpoints will continue to function seamlessly without persistent cookies.`,
        },
      ]}
    />
  );
}
