import { describe, expect, it } from "vitest";
import { operatorRecords } from "@/data/operators";
import { operatorSchema } from "@/lib/schemas/operator";
import { getAllOperatorRecords, getPublishedOperators, officialOperatorUrl } from "@/lib/operators";
import { srijRegisterSnapshot } from "@/data/srij-register-snapshot";

const base = () => structuredClone(operatorRecords[0]!);

describe("esquema de operadores", () => {
  it("todos os registos são válidos", () => {
    for (const record of operatorRecords) {
      const result = operatorSchema.safeParse(record);
      expect(result.success, record.slug).toBe(true);
    }
  });

  it("não fabrica operadores: todos os domínios constam do registo do SRIJ", () => {
    const domains = new Set(srijRegisterSnapshot.map((r) => r.domain));
    for (const op of getAllOperatorRecords()) expect(domains.has(op.officialPortugueseDomain)).toBe(true);
  });

  it("as categorias apresentadas correspondem a licenças ativas", () => {
    for (const op of getAllOperatorRecords()) {
      const active = new Set(op.licenceReferences.filter((l) => l.status === "ativa").flatMap((l) => l.categories));
      expect([...active].sort()).toEqual([...op.authorisedCategories].sort());
    }
  });

  it("rejeita categoria sem licença ativa", () => {
    const record = base();
    record.authorisedCategories = ["casino", "sports", "poker"];
    record.licenceReferences = record.licenceReferences.map((l) => ({ ...l, categories: ["casino"] }));
    expect(operatorSchema.safeParse(record).success).toBe(false);
  });

  it("rejeita ligação comercial sem afiliação ativa", () => {
    const record = base();
    record.authorisedAffiliateUrl = `https://${record.officialPortugueseDomain}/?ref=x`;
    expect(operatorSchema.safeParse(record).success).toBe(false);
  });

  it("rejeita ligação comercial para domínio diferente do licenciado", () => {
    const record = base();
    record.commercialRelationshipStatus = "afiliado-ativo";
    record.authorisedAffiliateUrl = "https://tracker.example.com/click";
    expect(operatorSchema.safeParse(record).success).toBe(false);
  });

  it("rejeita logótipo sem autorização documentada", () => {
    const record = base();
    record.approvedLogoPath = "/images/operators/logo.svg";
    record.logoPermissionStatus = "solicitada";
    expect(operatorSchema.safeParse(record).success).toBe(false);
  });

  it("exige fonte do regulador", () => {
    const record = base();
    record.sources = record.sources.filter((s) => s.type !== "regulador");
    expect(operatorSchema.safeParse(record).success).toBe(false);
  });

  it("rejeita URL http", () => {
    const record = base();
    record.regulatorySourceUrl = "http://www.srij.turismodeportugal.pt/";
    expect(operatorSchema.safeParse(record).success).toBe(false);
  });

  it("estado inicial: sem ligações comerciais nem logótipos", () => {
    for (const op of getPublishedOperators()) {
      expect(op.authorisedAffiliateUrl).toBeNull();
      expect(op.approvedLogoPath).toBeNull();
      expect(officialOperatorUrl(op)).toBe(`https://${op.officialPortugueseDomain}/`);
    }
  });
});
