export type ConsentCategory = "necessarios" | "analiticos" | "publicidade";

export const CONSENT_COOKIE_NAME = "consentimento_cookies";
export const CONSENT_COOKIE_MAX_AGE_DAYS = 180;
/** Incrementar quando as finalidades mudarem, para voltar a pedir consentimento. */
export const CONSENT_VERSION = 1;

export type CookieInventoryEntry = {
  name: string;
  provider: string;
  category: ConsentCategory;
  purpose: string;
  duration: string;
  requiresConsent: boolean;
};

/**
 * Inventário completo dos cookies e armazenamento local utilizados.
 * Deve ser atualizado antes de introduzir qualquer script de terceiros.
 */
export const cookieInventory: CookieInventoryEntry[] = [
  {
    name: CONSENT_COOKIE_NAME,
    provider: "Este website (primeira parte)",
    category: "necessarios",
    purpose: "Guardar as suas escolhas de consentimento de cookies, para não voltar a perguntar em cada página.",
    duration: `${CONSENT_COOKIE_MAX_AGE_DAYS} dias`,
    requiresConsent: false,
  },
];

export const CONSENT_CATEGORIES: Record<
  ConsentCategory,
  { label: string; description: string; required: boolean; activeServices: string[] }
> = {
  necessarios: {
    label: "Estritamente necessários",
    description:
      "Indispensáveis para o funcionamento do website e para guardar as suas escolhas de privacidade. Não podem ser desativados.",
    required: true,
    activeServices: [CONSENT_COOKIE_NAME],
  },
  analiticos: {
    label: "Medição de audiência",
    description:
      "Permitiriam medir, de forma agregada, como o website é utilizado. Atualmente não está ativo nenhum serviço desta categoria.",
    required: false,
    activeServices: [],
  },
  publicidade: {
    label: "Publicidade",
    description:
      "Permitiriam medir campanhas publicitárias. Atualmente não está ativo nenhum serviço desta categoria. Nunca criamos públicos publicitários com base em comportamentos de jogo.",
    required: false,
    activeServices: [],
  },
};
