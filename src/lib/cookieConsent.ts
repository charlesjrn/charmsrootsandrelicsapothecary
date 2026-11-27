// Cookie / storage consent helpers.
// The choice itself is stored in localStorage (a per-browser preference).
// Every access is wrapped in try/catch because storage can be blocked
// (private windows, disabled site data, some embedded previews).

export type CookieConsentValue = "all" | "essential";

export const COOKIE_CONSENT_KEY = "crra-cookie-consent";
export const COOKIE_SETTINGS_EVENT = "crra-open-cookie-settings";

export function getCookieConsent(): CookieConsentValue | null {
  try {
    const value = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    return value === "all" || value === "essential" ? value : null;
  } catch {
    return null;
  }
}

export function saveCookieConsent(value: CookieConsentValue): void {
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
  } catch {
    /* storage unavailable: the banner will simply show again next visit */
  }
}

/** Clears the saved choice and re-opens the cookie banner. */
export function openCookieSettings(): void {
  try {
    window.localStorage.removeItem(COOKIE_CONSENT_KEY);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT));
}
