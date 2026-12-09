import type { Operator, OperatorCategory } from "@/lib/schemas/operator";
import { CATEGORY_LABELS } from "@/lib/operator-labels";

export const SORT_OPTIONS = {
  name: {
    label: "Nome A–Z",
    description: "Ordem alfabética pelo nome da marca registado no SRIJ (ordem predefinida).",
  },
  category: {
    label: "Categoria autorizada",
    description:
      "Operadores com mais categorias autorizadas primeiro (casino, apostas desportivas, poker); em caso de empate, ordem alfabética.",
  },
  verification: {
    label: "Data da última verificação",
    description: "Verificações mais recentes primeiro; em caso de empate, ordem alfabética.",
  },
} as const;

export type SortKey = keyof typeof SORT_OPTIONS;

const collator = new Intl.Collator("pt-PT", { sensitivity: "base", numeric: true });

type Sortable = Pick<Operator, "brandName" | "authorisedCategories" | "licenceVerificationDate">;

export function sortOperators<T extends Sortable>(operators: readonly T[], key: SortKey): T[] {
  const byName = (a: T, b: T) => collator.compare(a.brandName, b.brandName);
  const copy = [...operators];
  switch (key) {
    case "name":
      return copy.sort(byName);
    case "category":
      return copy.sort((a, b) => b.authorisedCategories.length - a.authorisedCategories.length || byName(a, b));
    case "verification":
      return copy.sort(
        (a, b) => b.licenceVerificationDate.localeCompare(a.licenceVerificationDate) || byName(a, b),
      );
  }
}

export function filterOperators<T extends Pick<Operator, "authorisedCategories">>(
  operators: readonly T[],
  category: OperatorCategory | "all",
): T[] {
  if (category === "all") return [...operators];
  return operators.filter((op) => op.authorisedCategories.includes(category));
}

export function categoryLabels(categories: readonly OperatorCategory[]): string[] {
  const order: OperatorCategory[] = ["casino", "sports", "poker"];
  return order.filter((c) => categories.includes(c)).map((c) => CATEGORY_LABELS[c]);
}
