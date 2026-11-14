import React from "react";
import Script from "next/script";

/**
 * Google AdSense Universal Client Script
 * Conditionally mounts when NEXT_PUBLIC_ADSENSE_CLIENT_ID is provided in environment variables.
 */
export function AdSenseScript() {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  if (!clientId || clientId.trim() === "") {
    return null;
  }

  // Ensure client ID starts with ca-pub- prefix
  const formattedClientId = clientId.startsWith("ca-pub-")
    ? clientId
    : `ca-pub-${clientId.replace(/^pub-/, "")}`;

  return (
    <Script
      id="google-adsense"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${formattedClientId}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}

export default AdSenseScript;
