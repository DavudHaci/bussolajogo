import { describe, expect, it } from "vitest";
import { operatorRecords } from "@/data/operators";
import { operatorSchema } from "@/lib/schemas/operator";
import { getPublishedOperators } from "@/lib/operators";
import { operatorOutboundUrl } from "@/lib/tracking";

describe("ligações de acompanhamento (UTM) para operadores", () => {
  const operators = getPublishedOperators();

  it("cada operador tem uma ligação única para o seu domínio licenciado", () => {
    const urls = operators.map((op) => operatorOutboundUrl(op));
    expect(new Set(urls).size).toBe(operators.length);
    for (const op of operators) {
      const url = new URL(operatorOutboundUrl(op));
      expect(url.protocol).toBe("https:");
      expect(url.hostname).toBe(op.officialPortugueseDomain);
      expect(url.searchParams.get("utm_medium")).toBe("referral");
    }
  });

  it("identificadores utm_id e utm_content únicos", () => {
    const ids = operators.map((op) => new URL(operatorOutboundUrl(op)).searchParams.get("utm_id"));
    const contents = operators.map((op) => new URL(operatorOutboundUrl(op)).searchParams.get("utm_content"));
    expect(new Set(ids).size).toBe(operators.length);
    expect(new Set(contents).size).toBe(operators.length);
  });

  it("rejeita ligação de acompanhamento para outro domínio", () => {
    const record = structuredClone(operatorRecords[0]!);
    record.outboundTrackingUrl = "https://tracker.example.com/?utm_source=pt_guide";
    expect(operatorSchema.safeParse(record).success).toBe(false);
  });

  it("não são ligações de afiliação nem patrocinadas", () => {
    for (const op of operators) {
      expect(op.authorisedAffiliateUrl).toBeNull();
      expect(op.commercialRelationshipStatus).not.toBe("afiliado-ativo");
    }
  });
});
