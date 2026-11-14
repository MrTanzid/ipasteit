import React from "react";
import Script from "next/script";

/**
 * Google Tag Manager (GTM-P89KPG3F) Script Loader
 * Next.js App Router optimized script injection
 */
export function GoogleTagManager() {
  return (
    <>
      <Script
        id="gtm-loader"
        src="https://www.googletagmanager.com/gtm.js?id=GTM-P89KPG3F"
        strategy="afterInteractive"
      />
      <Script id="gtm-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}
      </Script>
    </>
  );
}

export default GoogleTagManager;
