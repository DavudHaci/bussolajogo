import { CNPD, ICAD, LEGISLATION, SRIJ } from "@/config/official-resources";

/** Entidades públicas (não operadores de jogo) para as quais o website pode ligar. */
export const OFFICIAL_HOSTS: ReadonlySet<string> = new Set(
  [SRIJ.website, ICAD.website, CNPD.website, LEGISLATION.rjo.url, LEGISLATION.advertisingCodeArt21.url].map(
    (url) => new URL(url).hostname,
  ),
);

export type OutboundClass = "oficial" | "operador-licenciado" | "nao-autorizado";

/**
 * A política de certificação da Google para sites afiliados/agregadores exige
 * ligações exclusivamente para entidades de jogo licenciadas no país visado.
 * Qualquer ligação externa que não seja para uma entidade pública ou para o
 * domínio de um operador com licença ativa no SRIJ é «nao-autorizado».
 */
export function classifyOutboundUrl(url: string, licensedDomains: ReadonlySet<string>): OutboundClass {
  let host: string;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return "nao-autorizado";
    host = parsed.hostname;
  } catch {
    return "nao-autorizado";
  }
  if (OFFICIAL_HOSTS.has(host)) return "oficial";
  if (licensedDomains.has(host)) return "operador-licenciado";
  return "nao-autorizado";
}
