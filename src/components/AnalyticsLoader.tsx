"use client";

import { useEffect } from "react";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

function hasAnalyticsConsent(): boolean {
  try {
    const prefs = JSON.parse(localStorage.getItem("cookiePreferences") ?? "null");
    return prefs?.analytics === true;
  } catch {
    return false;
  }
}

export default function AnalyticsLoader() {
  useEffect(() => {
    if (!GA_ID) return;

    const sync = () => {
      if (!hasAnalyticsConsent()) {
        // Consenso revocato: GA smette di inviare dati, lo script resta inattivo
        window[`ga-disable-${GA_ID}`] = true;
        return;
      }
      window[`ga-disable-${GA_ID}`] = false;
      if (document.getElementById("ga-script")) return;

      const script = document.createElement("script");
      script.id = "ga-script";
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() {
        // gtag.js richiede l'oggetto arguments, non un array
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", GA_ID);
    };

    sync();
    window.addEventListener("cookie-consent-change", sync);
    return () => window.removeEventListener("cookie-consent-change", sync);
  }, []);

  return null;
}
