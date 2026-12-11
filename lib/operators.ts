import { z } from "zod";
import { operatorRecords } from "@/data/operators";
import { operatorSchema, type Operator, type OperatorCategory } from "@/lib/schemas/operator";
import { sortOperators } from "@/lib/operator-sorting";

export { SORT_OPTIONS, sortOperators, filterOperators, categoryLabels, type SortKey } from "@/lib/operator-sorting";

export function parseOperatorRecords(records: unknown): Operator[] {
  const parsed = z.array(operatorSchema).safeParse(records);
  if (!parsed.success) {
    throw new Error(`Dados de operadores inválidos:\n${z.prettifyError(parsed.error)}`);
  }
  return parsed.data;
}

const allOperators: Operator[] = parseOperatorRecords(operatorRecords);

export function getAllOperatorRecords(): Operator[] {
  return allOperators;
}

/** Apenas registos publicados são apresentados publicamente. */
export function getPublishedOperators(): Operator[] {
  return sortOperators(
    allOperators.filter((op) => op.publicationStatus === "publicado"),
    "name",
  );
}

export function getOperatorBySlug(slug: string): Operator | undefined {
  return getPublishedOperators().find((op) => op.slug === slug);
}

export function getOperatorsByCategory(category: OperatorCategory): Operator[] {
  return getPublishedOperators().filter((op) => op.authorisedCategories.includes(category));
}

/** Domínios de operadores publicados com pelo menos uma licença ativa no SRIJ. */
export function getLicensedOutboundDomains(): ReadonlySet<string> {
  return new Set(
    getPublishedOperators()
      .filter((op) => op.licenceReferences.some((l) => l.status === "ativa"))
      .map((op) => op.officialPortugueseDomain),
  );
}

export function officialOperatorUrl(op: Pick<Operator, "officialPortugueseDomain">): string {
  return `https://${op.officialPortugueseDomain}/`;
}
