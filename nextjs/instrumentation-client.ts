// Matomo page tracking (tracking code from matomo.aarefabrik.ch), with cookies disabled
// like the old Gatsby site, production only.
// Runs before React hydrates; see node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/instrumentation-client.md

const MATOMO_URL = "https://matomo.aarefabrik.ch/";
const MATOMO_SITE_ID = "3";

type MatomoQueue = unknown[][];
declare global {
  interface Window {
    _paq?: MatomoQueue;
  }
}

const enabled = process.env.NODE_ENV === "production" && location.hostname !== "localhost";
let lastUrl = location.href;

if (enabled) {
  try {
    const paq = (window._paq = window._paq || []);
    paq.push(["disableCookies"]);
    paq.push(["setTrackerUrl", `${MATOMO_URL}matomo.php`]);
    paq.push(["setSiteId", MATOMO_SITE_ID]);
    paq.push(["enableLinkTracking"]);
    paq.push(["trackPageView"]);

    const script = document.createElement("script");
    script.async = true;
    script.src = `${MATOMO_URL}matomo.js`;
    document.head.appendChild(script);
  } catch {
    // Tracking must never break the page.
  }
}

/** Client-side navigations don't reload the page, so report each one as a page view. */
export function onRouterTransitionStart(url: string) {
  if (!enabled) return;
  const target = new URL(url, location.href).href;
  const referrer = lastUrl;
  // Wait until the new page is shown, so the page view gets its title.
  const started = Date.now();
  const timer = setInterval(() => {
    if (location.href !== target && Date.now() - started < 5000) return;
    clearInterval(timer);
    if (location.href !== target) return; // navigation was cancelled or redirected elsewhere
    lastUrl = target;
    window._paq?.push(["setReferrerUrl", referrer]);
    window._paq?.push(["setCustomUrl", target]);
    window._paq?.push(["setDocumentTitle", document.title]);
    window._paq?.push(["trackPageView"]);
  }, 100);
}
