import path from "node:path";
import { describe, expect, it } from "vitest";
import { classifyOutboundUrl, OFFICIAL_HOSTS } from "@/lib/outbound-links";
import { getAllOperatorRecords, getLicensedOutboundDomains } from "@/lib/operators";
import { checkData } from "@/lib/production-checks";
import { siteConfig } from "@/config/site";
import { getAllGuides } from "@/lib/guides";
import { srijRegisterSnapshot } from "@/data/srij-register-snapshot";

const licensed = getLicensedOutboundDomains();

describe("ligações externas (política Google para afiliados/agregadores)", () => {
  it("entidades públicas são permitidas", () => {
    expect(OFFICIAL_HOSTS.has("www.srij.turismodeportugal.pt")).toBe(true);
    expect(classifyOutboundUrl("https://www.icad.pt/", licensed)).toBe("oficial");
  });

  it("apenas domínios de operadores com licença ativa", () => {
    expect(licensed.size).toBe(8);
    expect(classifyOutboundUrl("https://www.betclic.pt/", licensed)).toBe("operador-licenciado");
    // Marca do registo com exploração suspensa e sem ficha publicada.
    expect(classifyOutboundUrl("https://www.moosh.pt/", licensed)).toBe("nao-autorizado");
    expect(classifyOutboundUrl("https://www.betclic.com/", licensed)).toBe("nao-autorizado");
    expect(classifyOutboundUrl("https://tracker.example.com/?go=betclic", licensed)).toBe("nao-autorizado");
    expect(classifyOutboundUrl("http://www.betclic.pt/", licensed)).toBe("nao-autorizado");
  });

  it("a validação de dados rejeita fontes de operadores fora da lista autorizada", () => {
    const operators = structuredClone(getAllOperatorRecords());
    operators[0]!.sources.push({ label: "Site de afiliados", url: "https://comparador.example.com/", type: "editorial", accessedOn: "2026-12-10" });
    const results = checkData({
      config: siteConfig,
      operators,
      guides: getAllGuides(),
      register: srijRegisterSnapshot,
      publicDir: path.resolve(import.meta.dirname, "../../public"),
    });
    expect(results.some((r) => r.id === "outbound-links")).toBe(true);
  });
});
