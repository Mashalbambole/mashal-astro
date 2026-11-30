// Cookie choice saved in the browser: "yes", "no" or null (not chosen yet).
// Other scripts listen to the "mh-consent" event (e.g. the map loads when the visitor accepts).

const KEY = "mashalConsent";
export const CONSENT_EVENT = "mh-consent";

export function getConsent(): boolean | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "yes" ? true : v === "no" ? false : null;
  } catch {
    return null;
  }
}

export function setConsent(yes: boolean) {
  try { localStorage.setItem(KEY, yes ? "yes" : "no"); } catch {}
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: yes }));
}
