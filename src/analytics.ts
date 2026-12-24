/* Microsoft Clarity (session recordings + heatmaps) and the visitor's cookie choice.
   - Europe (EEA, UK, Switzerland): nothing loads until the visitor accepts.
   - Elsewhere: loads right away; visitors can opt out from the privacy line.
   Region is guessed from the browser time zone. If the guess is wrong, Clarity
   still withholds its own cookies in those regions until it gets consent.
   Cloudflare Web Analytics (index.html) is cookieless and independent of this. */

const CLARITY_ID = "zxt5pc68co";
const LIVE_HOST = "sjaggala.github.io"; // never record local dev or previews
const STORAGE_KEY = "analytics-consent";

export type Consent = "granted" | "denied";

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[] };
declare global {
  interface Window {
    clarity?: ClarityFn;
  }
}

/* European zones that do not start with "Europe/". */
const OTHER_EUROPEAN_ZONES = [
  "Arctic/Longyearbyen",
  "Asia/Famagusta",
  "Asia/Nicosia",
  "Atlantic/Azores",
  "Atlantic/Canary",
  "Atlantic/Madeira",
  "Atlantic/Reykjavik",
  "Africa/Ceuta",
];

export function needsConsent(): boolean {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  // Unknown zone: ask, to be safe.
  if (!zone) return true;
  return zone.startsWith("Europe/") || OTHER_EUROPEAN_ZONES.includes(zone);
}

export function getConsent(): Consent | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null; // storage blocked
  }
}

function loadClarity() {
  if (window.clarity || window.location.hostname !== LIVE_HOST) return;
  const queue: ClarityFn = (...args) => {
    (queue.q = queue.q || []).push(args);
  };
  window.clarity = queue;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
  document.head.appendChild(script);
}

function sendGranted() {
  // Analytics only. This site runs no ads.
  window.clarity?.("consentv2", {
    ad_Storage: "denied",
    analytics_Storage: "granted",
  });
}

export function initAnalytics() {
  const consent = getConsent();
  if (consent === "denied" || (consent === null && needsConsent())) return;
  loadClarity();
  if (consent === "granted") sendGranted();
}

export function setConsent(consent: Consent) {
  try {
    localStorage.setItem(STORAGE_KEY, consent);
  } catch {
    /* storage blocked - the choice lasts for this page view only */
  }

  if (consent === "granted") {
    loadClarity();
    sendGranted();
  } else if (window.clarity) {
    // Already recording: erase Clarity's cookies and stop it.
    window.clarity("consent", false);
    window.clarity("stop");
  }
}
