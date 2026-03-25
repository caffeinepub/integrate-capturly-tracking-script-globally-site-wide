import { Outlet } from "@tanstack/react-router";
import { useEffect } from "react";
import Footer from "./Footer";
import Header from "./Header";

const GA_TRACKING_ID = "G-HR0SS9G5RD";
const GTM_CONTAINER_ID = "GTM-T66QBSVN";
const CAPTURLY_ACCOUNT_ID = "t-698cc576122d8fc999507996";
const CAPTURLY_SITE_ID = "7593";

export default function Layout() {
  useEffect(() => {
    // Initialize Google Tag Manager first (before other analytics)
    if (
      !document.querySelector(
        `script[src*="googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}"]`,
      )
    ) {
      const gtmScript = document.createElement("script");
      gtmScript.innerHTML = `
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','${GTM_CONTAINER_ID}');
      `;
      document.head.insertBefore(gtmScript, document.head.firstChild);
    }

    // Initialize Google Analytics (after GTM)
    if (
      !document.querySelector(
        `script[src*="googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}"]`,
      )
    ) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer.push(args);
      };

      window.gtag("js", new Date());
      window.gtag("config", GA_TRACKING_ID);
    }

    // Initialize Capturly tracking (after GA)
    if (!document.querySelector('script[src*="capturly-track-js.js"]')) {
      window.trq =
        window.trq ||
        ((...args: unknown[]) => {
          window.trq.q = window.trq.q || [];
          window.trq.q.push(args);
        });
      window.trq("account", CAPTURLY_ACCOUNT_ID);
      window.trq("collectorUrl", "https://collector.capturly.com/collect");

      window._paq = window._paq || [];
      window._paq.push(["enableLinkTracking"]);
      window._paq.push([
        "setTrackerUrl",
        "https://collector.capturly.com/track",
      ]);
      window._paq.push(["setSiteId", CAPTURLY_SITE_ID]);

      const capturlyScript = document.createElement("script");
      capturlyScript.type = "text/javascript";
      capturlyScript.async = true;
      capturlyScript.defer = true;
      capturlyScript.src = "//capturly.com/capturly-track-js.js";

      const firstScript = document.getElementsByTagName("script")[0];
      firstScript?.parentNode?.insertBefore(capturlyScript, firstScript);
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      {/* GTM noscript fallback iframe */}
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_CONTAINER_ID}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>

      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
    trq: {
      (...args: unknown[]): void;
      q?: unknown[][];
    };
    _paq: unknown[][];
  }
}
