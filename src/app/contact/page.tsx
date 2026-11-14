import type { Metadata } from "next";
import { LegalScreen } from "@/pages/legal-screen";

export const metadata: Metadata = {
  title: "Contact Support, Operations & Security",
  description:
    "Get in touch with the IPasteIt engineering, support, and security teams. Direct email contacts, abuse escalations, and API inquiries.",
  alternates: {
    canonical: "https://ipasteit.bond/contact",
  },
  openGraph: {
    title: "Contact Support & Operations | IPasteIt",
    description: "Contact IPasteIt engineering, abuse reporting, and security operations.",
    url: "https://ipasteit.bond/contact",
  },
};

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "IPasteIt Contact Directory",
    "url": "https://ipasteit.bond/contact",
    "mainEntity": {
      "@type": "Organization",
      "name": "IPasteIt Systems Inc.",
      "url": "https://ipasteit.bond",
      "email": "support@ipasteit.bond",
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "email": "support@ipasteit.bond",
          "availableLanguage": "English"
        },
        {
          "@type": "ContactPoint",
          "contactType": "abuse",
          "email": "abuse@ipasteit.bond",
          "availableLanguage": "English"
        },
        {
          "@type": "ContactPoint",
          "contactType": "security",
          "email": "security@ipasteit.bond",
          "availableLanguage": "English"
        }
      ]
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <LegalScreen
        title="Contact Support & Operations Directory"
        category="CONTACT_DIRECTORY"
        lastUpdated="November 12, 2026"
        currentPath="/contact"
        sections={[
          {
            heading: "1. Dedicated Channel Routing",
            body: `To ensure your inquiry reaches the correct engineering or legal lead, please use our dedicated routing channels:

• General Support & Feedback: support@ipasteit.bond (SLA: 24 business hours)
• Technical & Enterprise Inquiries: support@ipasteit.bond (SLA: 12 business hours)
• Abuse, Phishing & Malware Reports: abuse@ipasteit.bond (SLA: < 4 hours, 24/7 coverage)
• Security Disclosures & PGP Reports: security@ipasteit.bond (SLA: < 12 hours)
• DMCA & Copyright Claims: copyright@ipasteit.bond (SLA: 24 business hours)`,
          },
          {
            heading: "2. Fast Web Abuse Reporting",
            body: `For immediate takedown of pastes containing compromised credentials, malware, or unlawful material, use our interactive web reporting form at /report. Web reports automatically isolate suspect slugs for edge reviewer inspection.`,
          },
          {
            heading: "3. Corporate & Mailing Address",
            body: `IPasteIt Systems Inc.
548 Market St, Suite 49201
San Francisco, CA 94104
United States

Server & Edge Infrastructure Status: https://ipasteit.bond (All Systems Operational)`,
          },
        ]}
      />
    </>
  );
}
