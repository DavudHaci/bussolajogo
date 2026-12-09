import {
  CONSENT_COOKIE_MAX_AGE_DAYS,
  CONSENT_COOKIE_NAME,
  CONSENT_VERSION,
  type ConsentCategory,
} from "@/data/cookies";

export type ConsentState = {
  v: number;
  necessarios: true;
  analiticos: boolean;
  publicidade: boolean;
  /** Data/hora da escolha, para registo do consentimento. */
  ts: string;
};

export const CONSENT_CHANGED_EVENT = "consent:changed";
export const OPEN_PREFERENCES_EVENT = "consent:open-preferences";

export function parseConsent(raw: string | null | undefined): ConsentState | null {
  if (!raw) return null;
  try {
    const data = JSON.parse(decodeURIComponent(raw)) as Partial<ConsentState>;
    if (data.v !== CONSENT_VERSION) return null;
    if (typeof data.analiticos !== "boolean" || typeof data.publicidade !== "boolean") return null;
    return {
      v: CONSENT_VERSION,
      necessarios: true,
      analiticos: data.analiticos,
      publicidade: data.publicidade,
      ts: typeof data.ts === "string" ? data.ts : "",
    };
  } catch {
    return null;
  }
}

export function readConsentCookie(cookieString: string): string | null {
  const prefix = `${CONSENT_COOKIE_NAME}=`;
  const entry = cookieString.split("; ").find((c) => c.startsWith(prefix));
  return entry ? entry.slice(prefix.length) : null;
}

export function buildConsent(choices: { analiticos: boolean; publicidade: boolean }): ConsentState {
  return { v: CONSENT_VERSION, necessarios: true, ...choices, ts: new Date().toISOString() };
}

export function serializeConsentCookie(state: ConsentState, secure: boolean): string {
  const value = encodeURIComponent(JSON.stringify(state));
  const maxAge = CONSENT_COOKIE_MAX_AGE_DAYS * 24 * 60 * 60;
  return `${CONSENT_COOKIE_NAME}=${value}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure ? "; Secure" : ""}`;
}

export function saveConsent(choices: { analiticos: boolean; publicidade: boolean }): ConsentState {
  const state = buildConsent(choices);
  document.cookie = serializeConsentCookie(state, window.location.protocol === "https:");
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: state }));
  return state;
}

export function hasConsent(state: ConsentState | null, category: ConsentCategory): boolean {
  if (category === "necessarios") return true;
  return state?.[category] === true;
}

export function openCookiePreferences(): void {
  window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT));
}
