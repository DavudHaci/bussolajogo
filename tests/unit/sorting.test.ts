import { describe, expect, it } from "vitest";
import { filterOperators, sortOperators } from "@/lib/operator-sorting";
import type { OperatorCategory } from "@/lib/schemas/operator";

type Row = { brandName: string; authorisedCategories: OperatorCategory[]; licenceVerificationDate: string };

const rows: Row[] = [
  { brandName: "Zeta", authorisedCategories: ["casino"], licenceVerificationDate: "2026-12-01" },
  { brandName: "Álfa", authorisedCategories: ["casino", "sports", "poker"], licenceVerificationDate: "2026-11-01" },
  { brandName: "888", authorisedCategories: ["casino", "poker"], licenceVerificationDate: "2026-12-09" },
  { brandName: "beta", authorisedCategories: ["sports", "casino"], licenceVerificationDate: "2026-12-09" },
];
const names = (r: Row[]) => r.map((x) => x.brandName);

describe("ordenação", () => {
  it("nome A–Z com regras pt-PT (acentos e maiúsculas ignorados, números primeiro)", () => {
    expect(names(sortOperators(rows, "name"))).toEqual(["888", "Álfa", "beta", "Zeta"]);
  });
  it("categoria: mais categorias primeiro, empate alfabético", () => {
    expect(names(sortOperators(rows, "category"))).toEqual(["Álfa", "888", "beta", "Zeta"]);
  });
  it("verificação: mais recente primeiro, empate alfabético", () => {
    expect(names(sortOperators(rows, "verification"))).toEqual(["888", "beta", "Zeta", "Álfa"]);
  });
  it("não altera o array original", () => {
    const copy = [...rows];
    sortOperators(rows, "name");
    expect(rows).toEqual(copy);
  });
});

describe("filtros", () => {
  it("todos", () => expect(filterOperators(rows, "all")).toHaveLength(4));
  it("poker", () => expect(names(filterOperators(rows, "poker"))).toEqual(["Álfa", "888"]));
  it("apostas desportivas", () => expect(names(filterOperators(rows, "sports"))).toEqual(["Álfa", "beta"]));
});
