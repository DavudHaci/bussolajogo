/**
 * Configuração central do projeto.
 *
 * Os campos com valor `null` correspondem a informação que ainda não foi
 * fornecida pelo titular do website. Nunca devem ser preenchidos com dados
 * inventados: o script `npm run validate:production` impede a publicação
 * enquanto existirem campos obrigatórios por preencher.
 */

export type PublisherLegalStatus =
  | "pessoa-singular"
  | "empresario-em-nome-individual"
  | "sociedade-comercial"
  | "outra";

export type GoogleGamblingCertificationStatus =
  | "desconhecido"
  | "nao-solicitada"
  | "pedido-em-analise"
  | "aprovada"
  | "recusada"
  | "revogada";

export type AffiliateRelationship = {
  operatorId: string;
  programmeName: string;
  agreementVerifiedOn: string;
  compensationModel: "cpa" | "revenue-share" | "hibrido" | "outro";
  influencesOrdering: boolean;
  notes: string;
};

function siteUrlFromEnv(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw && /^https?:\/\//.test(raw)) return raw.replace(/\/+$/, "");
  return "http://localhost:3000";
}

export const siteConfig = {
  /** Nome provisório de trabalho. Substituir pelo nome definitivo do projeto. */
  WEBSITE_NAME: "Bússola Jogo",
  WEBSITE_NAME_IS_PROVISIONAL: true,
  /** Domínio público (definido via NEXT_PUBLIC_SITE_URL em cada ambiente). */
  WEBSITE_DOMAIN: siteUrlFromEnv(),
  WEBSITE_DESCRIPTION:
    "Guia editorial independente sobre operadores de jogos e apostas online licenciados pelo SRIJ em Portugal, licenças, condições de utilização e jogo responsável.",

  PUBLISHER_LEGAL_NAME: null as string | null,
  PUBLISHER_LEGAL_STATUS: null as PublisherLegalStatus | null,
  COUNTRY_OF_ESTABLISHMENT: null as string | null,
  PUBLISHER_ADDRESS: null as string | null,
  BUSINESS_REGISTRATION_NUMBER_IF_APPLICABLE: null as string | null,
  TAX_IDENTIFICATION_NUMBER_IF_LEGALLY_REQUIRED: null as string | null,
  PUBLICATION_RESPONSIBLE_PERSON: null as string | null,
  DATA_CONTROLLER: null as string | null,
  /** Endereço de email efetivamente monitorizado. */
  CONTACT_EMAIL: null as string | null,
  /** Prazo real de conservação das mensagens recebidas por email (definido pelo responsável). */
  CONTACT_DATA_RETENTION: null as string | null,
  /** Prazo de conservação dos registos técnicos do servidor, conforme o fornecedor de alojamento. */
  SERVER_LOG_RETENTION: null as string | null,
  /** Transferências internacionais decorrentes do alojamento (p. ex. país e garantias aplicáveis). */
  INTERNATIONAL_TRANSFERS: null as string | null,

  HOSTING_PROVIDER: null as string | null,
  HOSTING_PROVIDER_ADDRESS: null as string | null,
  HOSTING_PROVIDER_CONTACT: null as string | null,

  /** Apenas relações comerciais efetivamente contratadas e documentadas. */
  AFFILIATE_RELATIONSHIPS: [] as AffiliateRelationship[],
  /**
   * `true` apenas depois de o titular confirmar por escrito que não existe
   * qualquer acordo comercial com nenhum operador listado.
   */
  AFFILIATE_RELATIONSHIPS_CONFIRMED_BY_OWNER: false,

  /** Uso interno. Nunca é apresentado publicamente como selo ou aprovação. */
  GOOGLE_GAMBLING_CERTIFICATION_STATUS: "desconhecido" as GoogleGamblingCertificationStatus,
  /** Não ativar publicidade paga sem certificação Google aprovada. */
  PAID_ADVERTISING_ENABLED: false,

  /** Data em que o registo oficial do SRIJ foi efetivamente consultado. */
  CONTENT_VERIFICATION_DATE: "2026-12-09",

  LOCALE: "pt-PT",
  CURRENCY: "EUR",
} as const;

export type SiteConfig = typeof siteConfig;

export const REQUIRED_PUBLISHER_FIELDS = [
  "PUBLISHER_LEGAL_NAME",
  "PUBLISHER_LEGAL_STATUS",
  "COUNTRY_OF_ESTABLISHMENT",
  "PUBLISHER_ADDRESS",
  "PUBLICATION_RESPONSIBLE_PERSON",
  "DATA_CONTROLLER",
  "CONTACT_EMAIL",
  "HOSTING_PROVIDER",
  "HOSTING_PROVIDER_ADDRESS",
  "HOSTING_PROVIDER_CONTACT",
  "CONTACT_DATA_RETENTION",
  "SERVER_LOG_RETENTION",
  "INTERNATIONAL_TRANSFERS",
] as const satisfies readonly (keyof SiteConfig)[];

export const PUBLISHER_LEGAL_STATUS_LABELS: Record<PublisherLegalStatus, string> = {
  "pessoa-singular": "Pessoa singular",
  "empresario-em-nome-individual": "Empresário em nome individual",
  "sociedade-comercial": "Sociedade comercial",
  outra: "Outra forma jurídica",
};

export const PENDING_LABEL = "Informação por confirmar pelo titular do website";
