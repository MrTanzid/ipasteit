import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { TopNav } from "@/components/layout/top-nav";
import { Footer } from "@/components/layout/footer";
import { ScrollProgressBar } from "@/components/layout/scroll-progress-bar";
import { BackToTop } from "@/components/layout/back-to-top";
import { BrandSchema } from "@/components/layout/brand-schema";
import { AdSenseScript } from "@/components/layout/adsense-script";
import { GoogleTagManager } from "@/components/layout/google-tag-manager";
import { GlobalErrorHandler } from "@/components/layout/global-error-handler";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#06080C",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: {
    default: "IPasteIt — Utilitarian Developer Text & Code Sharing",
    template: "%s | IPasteIt",
  },
  description:
    "Utilitarian, zero-clutter developer text and code sharing platform. Ephemeral burn-after-reading, client-side encryption, and instant terminal curl integration.",
  metadataBase: new URL("https://ipasteit.bond"),
  applicationName: "IPasteIt",
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: "https://ipasteit.bond",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      "google-site-verification-ipasteit-bond",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  appleWebApp: {
    capable: true,
    title: "IPasteIt",
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    title: "IPasteIt — Utilitarian Developer Text & Code Sharing",
    description:
      "Utilitarian, zero-clutter developer text and code sharing platform with ephemeral burn-after-reading, client-side encryption, and instant terminal curl streaming.",
    url: "https://ipasteit.bond",
    siteName: "IPasteIt",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://ipasteit.bond/og-image.png",
        width: 1200,
        height: 630,
        alt: "IPasteIt — Utilitarian Developer Code Sharing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IPasteIt — Utilitarian Developer Text & Code Sharing",
    description:
      "Utilitarian, zero-clutter developer text and code sharing platform with ephemeral burn-after-reading and terminal curl piping.",
    images: ["https://ipasteit.bond/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <BrandSchema />
        <AdSenseScript />
        <GoogleTagManager />
      </head>
      <body className="font-sans antialiased flex flex-col min-h-screen">
        <GlobalErrorHandler />
        <ScrollProgressBar />
        <TopNav />
        <div className="flex-1 flex flex-col">{children}</div>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
