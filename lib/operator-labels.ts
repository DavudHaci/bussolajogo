import type { CommercialRelationshipStatus, LicenceStatus, OperatorCategory } from "@/lib/schemas/operator";

export const CATEGORY_LABELS: Record<OperatorCategory, string> = {
  casino: "Casino online",
  sports: "Apostas desportivas",
  poker: "Poker online",
};

export const LICENCE_STATUS_LABELS: Record<LicenceStatus, string> = {
  ativa: "Ativa",
  "suspensa-a-pedido-da-entidade": "Exploração temporariamente suspensa a pedido da entidade",
  suspensa: "Suspensa",
  revogada: "Revogada",
  caducada: "Caducada",
};

export const COMMERCIAL_STATUS_LABELS: Record<CommercialRelationshipStatus, string> = {
  "nao-confirmado": "Não confirmado",
  "sem-relacao-comercial": "Sem relação comercial",
  "afiliado-ativo": "Relação de afiliação ativa",
  "afiliado-suspenso": "Relação de afiliação suspensa",
};
