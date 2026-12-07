/**
 * Lead source stamping.
 *
 * Google Ads adds `adgroup=<ad group id>&utm_term=<keyword>` (plus gclid) to the
 * landing page address on every ad click. A small script in app/layout.tsx saves
 * those two values in localStorage, with the time, when the visitor arrives. Each
 * form then adds them to the lead it sends to Netlify, so every lead says which ad
 * it came from. The saved source is used for 90 days on that device (the same
 * window Google Ads uses for the lead-form conversion), then ignored.
 *
 * Nothing here is sent to Google, and no personal data is read or stored.
 */

const AD_GROUPS: Record<string, string> = {
  "205085532680": "ABA Near Me",
  "202496440733": "New Diagnosis",
  "208321774011": "Home School Clinic",
  "202787972099": "Spanish",
  "201331453606": "City - Kendall",
  "201331454366": "City - Coral Gables",
  "201331455046": "City - Pinecrest",
  "205688892714": "City - South Miami",
  "205681769987": "City - Dadeland",
  "201331457206": "City - Homestead",
  "202693340876": "City - West Kendall",
  "208271300848": "City - Cutler Bay",
  "203052268256": "City - Palmetto Bay",
  "201331555566": "City - Doral",
  "192124893341": "Ad group 1 (old)",
};

export const LEAD_SOURCE_KEY = "bab-lead-source";
const NINETY_DAYS_MS = 90 * 24 * 60 * 60 * 1000;

export function leadSourceFields(): { source: string; adGroup: string; keyword: string } {
  const none = { source: "Not from an ad", adGroup: "", keyword: "" };
  if (typeof window === "undefined") return none;
  try {
    const raw = window.localStorage.getItem(LEAD_SOURCE_KEY);
    if (!raw) return none;
    const saved = JSON.parse(raw) as { adgroup?: string; keyword?: string; ts?: number };
    if (typeof saved.ts !== "number" || Date.now() - saved.ts > NINETY_DAYS_MS) return none;
    const id = (saved.adgroup || "").trim();
    return {
      source: "Google ad",
      adGroup: id ? AD_GROUPS[id] || `Ad group ${id}` : "",
      keyword: (saved.keyword || "").slice(0, 120),
    };
  } catch {
    return none;
  }
}

/** Adds the lead source to a form submission. */
export function stampLeadSource(formData: FormData): void {
  const s = leadSourceFields();
  formData.set("source", s.source);
  formData.set("adGroup", s.adGroup);
  formData.set("keyword", s.keyword);
}
