"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import { CONSENT_EVENT, STORAGE_KEY } from "@/components/site/cookie-consent";

/**
 * Google Analytics 4 con Consent Mode v2, cargado SOLO tras el consentimiento.
 * - Mientras el visitante no pulse "Aceptar" no se descarga gtag.js ni se
 *   envía ninguna petición a Google (criterio AEPD: nada no esencial antes
 *   del consentimiento).
 * - Al aceptar, el banner emite "setnou:consent" y aquí se cargan los scripts
 *   con el consentimiento por defecto denegado y actualizado a "granted".
 * - Si después rechaza, el banner llama a gtag('consent','update',denied).
 */
// Etiquetas GA4 que se cargan (todas solo tras aceptar):
// - NEXT_PUBLIC_GA4_ID: propiedad de la cuenta «Setnou» de Analytics.
//   Darla de alta en Vercel (Production y Preview): G-78Q0420FZH.
//   Si no está, se usa ese mismo valor por defecto.
// - NEXT_PUBLIC_GA_ID: etiqueta antigua G-8HHEK238TT (commit 3de5cdf), que no
//   está en ninguna cuenta de Analytics de cristian@setnou.com. Se mantiene
//   hasta que Cristian decida si se sustituye por la nueva.
const GA_IDS = [
  process.env.NEXT_PUBLIC_GA4_ID || "G-78Q0420FZH",
  process.env.NEXT_PUBLIC_GA_ID || "G-8HHEK238TT",
].filter((id, i, all) => /^G-[A-Z0-9]+$/.test(id) && all.indexOf(id) === i);

/** Registra un evento en GA4 si está cargado (no hace nada si no). */
export function track(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  if (typeof w.gtag === "function") w.gtag("event", event, params ?? {});
}

/** ¿El visitante ha aceptado las cookies de análisis? (localStorage). */
function leerConsentimiento() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "accepted";
  } catch {
    return false; // almacenamiento no disponible: no medimos
  }
}

/** El banner emite CONSENT_EVENT después de guardar la elección. */
function suscribir(cambio: () => void) {
  window.addEventListener(CONSENT_EVENT, cambio);
  return () => window.removeEventListener(CONSENT_EVENT, cambio);
}

export function Analytics() {
  // En el servidor siempre "false": nada de Google en el HTML inicial.
  const granted = useSyncExternalStore(suscribir, leerConsentimiento, () => false);

  if (GA_IDS.length === 0 || !granted) return null;

  return (
    <>
      <Script id="ga-consent" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('consent','default',{
            ad_storage:'denied',
            ad_user_data:'denied',
            ad_personalization:'denied',
            analytics_storage:'denied'
          });
          gtag('consent','update',{ analytics_storage:'granted' });
          gtag('js', new Date());
          ${GA_IDS.map((id) => `gtag('config','${id}');`).join("\n          ")}
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_IDS[0]}`}
        strategy="afterInteractive"
      />
    </>
  );
}
