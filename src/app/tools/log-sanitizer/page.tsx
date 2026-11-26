import type { Metadata } from "next";
import { HomeScreen } from "@/pages/home-screen";

export const metadata: Metadata = {
  title: "Log & Secret Sanitizer — Redact API Keys Before Sharing",
  description:
    "Automatically scrub AWS keys, JWTs, Bearer tokens, database passwords, and .env secrets from stack traces in your browser before creating a paste link.",
  alternates: {
    canonical: "https://ipasteit.bond/tools/log-sanitizer",
  },
  openGraph: {
    title: "Log & Secret Sanitizer — Redact Credentials Safely | IPasteIt",
    description:
      "Scrub sensitive credentials locally in your browser before sharing error logs or configs.",
    url: "https://ipasteit.bond/tools/log-sanitizer",
  },
};

export default function LogSanitizerToolPage() {
  return (
    <HomeScreen
      initialLanguage="bash"
      initialExpiration="1h"
      headline="Scrub Secrets & Share Error Logs Safely"
      subheadline="Paste your stack trace or .env config, click Scrub Secrets in the toolbar to redact API keys, JWTs, and DB passwords locally in-browser, then create an expiring link."
    />
  );
}
