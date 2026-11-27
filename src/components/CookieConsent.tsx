import { useEffect, useState } from "react";
import {
  COOKIE_SETTINGS_EVENT,
  CookieConsentValue,
  getCookieConsent,
  saveCookieConsent,
} from "@/lib/cookieConsent";

export function CookieConsent() {
  const [visible, setVisible] = useState<boolean>(() => getCookieConsent() === null);

  useEffect(() => {
    const reopen = () => setVisible(true);
    window.addEventListener(COOKIE_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, reopen);
  }, []);

  if (!visible) return null;

  const choose = (value: CookieConsentValue) => {
    saveCookieConsent(value);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie notice"
      className="fixed inset-x-0 bottom-0 z-[60] p-4 md:p-6 pointer-events-none"
    >
      <div className="pointer-events-auto mx-auto max-w-3xl rounded-2xl border border-white/10 bg-primary text-primary-foreground shadow-2xl p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-4">
        <div className="flex-1 font-serif text-sm leading-relaxed">
          <p className="font-semibold text-[hsl(var(--gold))] mb-1">Cookies on this site</p>
          <p className="text-primary-foreground/80">
            We use cookies and similar browser storage only to keep the site working, such as keeping
            administrators signed in and remembering this choice. We do not use advertising or tracking
            cookies. You can change your choice at any time from the Cookies link in the footer.
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <button
            type="button"
            onClick={() => choose("essential")}
            className="rounded-full border border-white/30 px-4 py-2 text-sm font-serif hover:bg-white/10 transition-colors"
          >
            Essential only
          </button>
          <button
            type="button"
            onClick={() => choose("all")}
            className="rounded-full bg-[hsl(var(--gold))] text-primary px-4 py-2 text-sm font-serif font-semibold hover:opacity-90 transition-opacity"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
