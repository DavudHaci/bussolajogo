"use client";

import { useSyncExternalStore } from "react";
import { CONSENT_CHANGED_EVENT, parseConsent, readConsentCookie, type ConsentState } from "@/lib/consent";

function subscribe(callback: () => void) {
  window.addEventListener(CONSENT_CHANGED_EVENT, callback);
  return () => window.removeEventListener(CONSENT_CHANGED_EVENT, callback);
}

const getSnapshot = () => readConsentCookie(document.cookie) ?? "";
const getServerSnapshot = () => null;

/**
 * Devolve `undefined` durante a renderização no servidor, `null` quando ainda
 * não existe escolha válida e o estado de consentimento quando existe.
 */
export function useConsent(): ConsentState | null | undefined {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (raw === null) return undefined;
  return parseConsent(raw);
}
