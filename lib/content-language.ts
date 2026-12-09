/**
 * Termos de português do Brasil que não devem aparecer no conteúdo (pt-PT).
 * «Saque ou crash» é a designação oficial de um tipo de jogo regulado
 * (Regulamento n.º 308/2023) e é a única exceção admitida.
 */
export const FORBIDDEN_TERMS: { pattern: RegExp; replacement: string }[] = [
  { pattern: /\bsaques?\b(?!\s+ou\s+crash)/giu, replacement: "levantamento" },
  { pattern: /\bcadastr\p{L}*/giu, replacement: "registo" },
  { pattern: /\busuári\p{L}*/giu, replacement: "utilizador" },
  { pattern: /\bcassinos?\b/giu, replacement: "casino" },
  { pattern: /\bregistr[oa]s?\b/giu, replacement: "registo" },
  { pattern: /\bcelular\p{L}*/giu, replacement: "telemóvel" },
  { pattern: /\besportiv\p{L}*/giu, replacement: "desportivo" },
  { pattern: /\bcontato\p{L}*/giu, replacement: "contacto" },
];

export type LanguageIssue = { term: string; replacement: string; index: number };

export function findForbiddenTerms(text: string): LanguageIssue[] {
  const issues: LanguageIssue[] = [];
  for (const { pattern, replacement } of FORBIDDEN_TERMS) {
    for (const match of text.matchAll(new RegExp(pattern.source, pattern.flags))) {
      issues.push({ term: match[0], replacement, index: match.index ?? 0 });
    }
  }
  return issues;
}

/** Tipos Schema.org que não podem ser publicados (avaliações fictícias). */
export const FORBIDDEN_SCHEMA_TYPES = ["Review", "AggregateRating", "Rating"] as const;
