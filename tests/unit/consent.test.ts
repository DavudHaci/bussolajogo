import { describe, expect, it } from "vitest";
import { buildConsent, hasConsent, parseConsent, readConsentCookie, serializeConsentCookie } from "@/lib/consent";
import { CONSENT_CATEGORIES, CONSENT_COOKIE_NAME, cookieInventory } from "@/data/cookies";

describe("consentimento", () => {
  it("sem escolha, nenhuma categoria opcional é consentida", () => {
    const state = parseConsent(null);
    expect(state).toBeNull();
    expect(hasConsent(state, "analiticos")).toBe(false);
    expect(hasConsent(state, "publicidade")).toBe(false);
    expect(hasConsent(state, "necessarios")).toBe(true);
  });

  it("serializa e lê o cookie", () => {
    const state = buildConsent({ analiticos: true, publicidade: false });
    const header = serializeConsentCookie(state, true);
    expect(header).toContain("SameSite=Lax");
    expect(header).toContain("Secure");
    expect(header).toContain("Path=/");
    const raw = readConsentCookie(`outro=1; ${header.split(";")[0]}`);
    const parsed = parseConsent(raw);
    expect(parsed?.analiticos).toBe(true);
    expect(parsed?.publicidade).toBe(false);
    expect(parsed?.ts).toBe(state.ts);
  });

  it("não usa Secure em http local", () => {
    expect(serializeConsentCookie(buildConsent({ analiticos: false, publicidade: false }), false)).not.toContain("Secure");
  });

  it("ignora valores inválidos ou de versão anterior", () => {
    expect(parseConsent("lixo")).toBeNull();
    expect(parseConsent(encodeURIComponent(JSON.stringify({ v: 0, analiticos: true, publicidade: true })))).toBeNull();
    expect(parseConsent(encodeURIComponent(JSON.stringify({ v: 1, analiticos: "sim", publicidade: true })))).toBeNull();
  });

  it("inventário: apenas o cookie necessário e nenhuma categoria opcional com serviços ativos", () => {
    expect(cookieInventory.map((c) => c.name)).toEqual([CONSENT_COOKIE_NAME]);
    expect(CONSENT_CATEGORIES.analiticos.activeServices).toEqual([]);
    expect(CONSENT_CATEGORIES.publicidade.activeServices).toEqual([]);
  });
});
