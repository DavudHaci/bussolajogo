import type { Operator } from "@/lib/schemas/operator";

/**
 * Ligação de saída para o domínio licenciado do operador. Usa a ligação com
 * parâmetros UTM definida em `outboundTrackingUrl` quando existe. Não é uma
 * ligação de afiliação: ligações comerciais usam `authorisedAffiliateUrl`.
 */
export function operatorOutboundUrl(op: Pick<Operator, "officialPortugueseDomain" | "outboundTrackingUrl">): string {
  return op.outboundTrackingUrl ?? `https://${op.officialPortugueseDomain}/`;
}
