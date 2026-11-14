import React from "react";
import Link from "next/link";
import { SubHeaderBar } from "@/components/layout/sub-header-bar";

export interface LegalScreenProps {
  title: string;
  category: string;
  lastUpdated: string;
  currentPath?: string;
  sections: Array<{ heading: string; body: string }>;
}

const legalNavLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/acceptable-use", label: "Acceptable Use" },
  { href: "/cookies", label: "Cookie Policy" },
  { href: "/dmca", label: "DMCA Takedown" },
  { href: "/security", label: "Security Policy" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
];

export function LegalScreen({
  title = "Terms & Policies",
  category = "COMPLIANCE",
  lastUpdated = "November 2026",
  currentPath = "/terms",
  sections = [
    {
      heading: "Operational Standards",
      body: "All paste submissions must adhere to lawful and acceptable use policies.",
    },
  ],
}: Partial<LegalScreenProps> = {}) {
  return (
    <>
      <SubHeaderBar
        breadcrumbs={[{ label: "compliance", href: "/terms" }, { label: category }]}
      />

      <main className="w-full max-w-4xl mx-auto px-space-lg md:px-margin-lg py-space-xl flex-1 space-y-space-lg">
        {/* Policy Tab Navigation for SEO Internal Linking */}
        <nav
          aria-label="Legal & Trust Documentation Navigation"
          className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-outline-variant text-[12px] font-sans no-scrollbar"
        >
          {legalNavLinks.map((tab) => {
            const isActive = currentPath === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`whitespace-nowrap px-3 py-1.5 rounded transition-colors ${
                  isActive
                    ? "bg-surface-container font-semibold text-primary border border-outline-variant"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>

        {/* Page Header */}
        <header className="border-b border-outline-variant pb-space-md">
          <span className="text-[12px] font-sans text-primary font-medium tracking-wide uppercase">
            Official Compliance & Trust Documentation
          </span>
          <h1 className="text-headline-lg font-bold text-on-surface tracking-tight mt-1">
            {title}
          </h1>
          <p className="text-[12px] font-sans text-on-surface-variant mt-1">
            Effective Date & Last Updated: {lastUpdated} • Domain: ipasteit.bond
          </p>
        </header>

        {/* Sections */}
        <article className="space-y-8 text-on-surface text-body-md leading-relaxed font-sans">
          {sections.map((sec, i) => (
            <section key={i} className="space-y-2.5">
              <h2 className="text-headline-sm font-semibold text-on-surface border-l-2 border-primary pl-3">
                {sec.heading}
              </h2>
              <div className="text-on-surface-variant leading-relaxed whitespace-pre-line pl-3">
                {sec.body}
              </div>
            </section>
          ))}
        </article>
      </main>
    </>
  );
}

export default LegalScreen;
