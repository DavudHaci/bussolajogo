import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { findForbiddenTerms } from "@/lib/content-language";
import { checkData, checkProduction, checkSourceText, MIN_GUIDES } from "@/lib/production-checks";
import { siteConfig } from "@/config/site";
import { getAllOperatorRecords } from "@/lib/operators";
import { getAllGuides } from "@/lib/guides";
import { srijRegisterSnapshot } from "@/data/srij-register-snapshot";
import { articleJsonLd, breadcrumbJsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/structured-data";

const ROOT = path.resolve(import.meta.dirname, "../..");

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const full = path.join(dir, n);
    return statSync(full).isDirectory() ? sourceFiles(full) : /\.tsx?$/.test(n) ? [full] : [];
  });
}

describe("língua pt-PT", () => {
  it("deteta termos do português do Brasil", () => {
    const found = findForbiddenTerms("Faça o cadastro, o saque e fale com o usuário no cassino.").map((i) => i.term.toLowerCase());
    expect(found).toEqual(expect.arrayContaining(["cadastro", "saque", "usuário", "cassino"]));
  });
  it("admite a designação oficial «saque ou crash»", () => {
    expect(findForbiddenTerms("roleta francesa e saque ou crash")).toEqual([]);
  });
  it("o código-fonte não contém termos proibidos, marcação de avaliações nem recursos externos", () => {
    const files = ["app", "components", "data", "config", "lib"]
      .flatMap((d) => sourceFiles(path.join(ROOT, d)))
      .filter((f) => !f.endsWith("content-language.ts") && !f.endsWith("production-checks.ts"))
      .map((f) => ({ file: path.relative(ROOT, f), text: readFileSync(f, "utf8") }));
    expect(checkSourceText(files)).toEqual([]);
  });
});

describe("dados e guias", () => {
  const input = {
    config: siteConfig,
    operators: getAllOperatorRecords(),
    guides: getAllGuides(),
    register: srijRegisterSnapshot,
    publicDir: path.join(ROOT, "public"),
  };
  it("validação de dados sem erros", () => {
    expect(checkData(input).filter((r) => r.level === "error")).toEqual([]);
  });
  it(`existem pelo menos ${MIN_GUIDES} guias com slugs e títulos únicos`, () => {
    const guides = getAllGuides();
    expect(guides.length).toBeGreaterThanOrEqual(MIN_GUIDES);
    expect(new Set(guides.map((g) => g.slug)).size).toBe(guides.length);
    expect(new Set(guides.map((g) => g.title)).size).toBe(guides.length);
  });
  it("publicidade paga sem certificação aprovada é bloqueada", () => {
    const result = checkData({ ...input, config: { ...siteConfig, PAID_ADVERTISING_ENABLED: true } as unknown as typeof siteConfig });
    expect(result.some((r) => r.id === "google-certification")).toBe(true);
  });
});

describe("prontidão para produção", () => {
  it("bloqueia enquanto a identidade do editor e as relações comerciais estão por confirmar", () => {
    const ids = new Set(checkProduction({ config: siteConfig, operators: getAllOperatorRecords(), now: new Date("2026-12-10") }).map((r) => r.id));
    expect(ids.has("publisher-identity")).toBe(true);
    expect(ids.has("commercial-status")).toBe(true);
    expect(ids.has("website-name")).toBe(true);
  });
  it("bloqueia verificações desatualizadas", () => {
    const ids = checkProduction({ config: siteConfig, operators: getAllOperatorRecords(), now: new Date("2027-03-01") }).map((r) => r.id);
    expect(ids).toContain("verification-age");
  });
});

describe("dados estruturados", () => {
  it("apenas tipos permitidos, sem Review nem AggregateRating", () => {
    const blobs = [
      organizationJsonLd(),
      websiteJsonLd(),
      breadcrumbJsonLd([{ name: "Início", path: "/" }]),
      articleJsonLd({ title: "t", description: "d", path: "/guias/x", publishedOn: "2026-12-09", updatedOn: "2026-12-09" }),
    ];
    const json = JSON.stringify(blobs);
    expect(json).not.toMatch(/Review|AggregateRating|ratingValue/);
    expect(blobs.map((b) => b["@type"])).toEqual(["Organization", "WebSite", "BreadcrumbList", "Article"]);
  });
});
