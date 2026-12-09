/**
 * Recursos oficiais citados no website. Cada entrada indica a data em que a
 * fonte foi efetivamente consultada durante a preparação do conteúdo.
 */

export type OfficialSource = {
  id: string;
  label: string;
  publisher: string;
  url: string;
  accessedOn: string | null;
  /** `false` quando a fonte não pôde ser consultada automaticamente. */
  verified: boolean;
};

export const SRIJ = {
  name: "Serviço de Regulação e Inspeção de Jogos",
  shortName: "SRIJ",
  website: "https://www.srij.turismodeportugal.pt/pt/",
  address: "Rua Ivone Silva, Lote 6, 1050-124 Lisboa",
  phone: "211 140 200",
  email: "info.srij@turismodeportugal.pt",
  selfExclusionEmail: "exclusao.online@turismodeportugal.pt",
  urls: {
    licensedOperators:
      "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    regulatedGames:
      "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/jogos-e-apostas-regulamentados",
    sportsCompetitions:
      "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/modalidades-e-competicoes",
    advertisingRules: "https://www.srij.turismodeportugal.pt/pt/publicidade/regras-da-publicidade",
    illegalGambling:
      "https://www.srij.turismodeportugal.pt/pt/jogo-seguro/o-problema-do-jogo-ilegal",
    selfExclusion:
      "https://www.srij.turismodeportugal.pt/pt/sos-jogadores/autoexclusao-e-proibicao",
    playerSupport:
      "https://www.srij.turismodeportugal.pt/pt/sos-jogadores/servicos-de-apoio-ao-jogador",
    controlStrategies:
      "https://www.srij.turismodeportugal.pt/pt/jogo-responsavel/estrategias-de-controlo-do-jogo",
    legalProtection:
      "https://www.srij.turismodeportugal.pt/pt/jogo-responsavel/protecao-legal-ao-jogador",
    playerRights:
      "https://www.srij.turismodeportugal.pt/pt/jogo-seguro/direitos-e-deveres-do-jogador",
    selfAssessment:
      "https://www.srij.turismodeportugal.pt/pt/autoavaliacao-de-problemas-do-jogo",
    legislation: "https://www.srij.turismodeportugal.pt/pt/legislacao",
    contacts: "https://www.srij.turismodeportugal.pt/pt/sobre-o-srij/contactos",
  },
} as const;

export const LINHA_1414 = {
  name: "Linha 1414 — SOS Jogador",
  phone: "1414",
  email: "1414@icad.min-saude.pt",
  /** Fonte: página "Serviços de apoio ao jogador" do SRIJ, consultada em 2026-12-09. */
  hours: "Dias úteis, das 10h00 às 18h00",
  characteristics: "Gratuita, anónima e confidencial",
  provider: "Instituto para os Comportamentos Aditivos e as Dependências (ICAD)",
  sourceUrl: SRIJ.urls.playerSupport,
  verifiedOn: "2026-12-09",
} as const;

export const ICAD = {
  name: "Instituto para os Comportamentos Aditivos e as Dependências",
  shortName: "ICAD",
  website: "https://www.icad.pt/",
  address: "Parque de Saúde Pulido Valente, Alameda das Linhas de Torres, n.º 117, Edifício ICAD, 1750-147 Lisboa",
  phone: "+351 211 119 000",
  email: "icad@icad.min-saude.pt",
  verifiedOn: "2026-12-09",
} as const;

export const CNPD = {
  name: "Comissão Nacional de Proteção de Dados",
  shortName: "CNPD",
  website: "https://www.cnpd.pt/",
  verifiedOn: "2026-12-09",
} as const;

export const LEGISLATION = {
  rjo: {
    label: "Decreto-Lei n.º 66/2015, de 29 de abril — Regime Jurídico dos Jogos e Apostas Online (RJO)",
    url: "https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2015-67110669",
    lastConsolidatedChange: "2020-03-31",
    accessedOn: "2026-12-09",
  },
  advertisingCodeArt21: {
    label: "Código da Publicidade (Decreto-Lei n.º 330/90), artigo 21.º — Jogos e apostas",
    url: "https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/1990-34537375-122152294",
    accessedOn: "2026-12-09",
  },
} as const;

export const OFFICIAL_SOURCES: OfficialSource[] = [
  { id: "srij-register", label: "Entidades licenciadas", publisher: "SRIJ", url: SRIJ.urls.licensedOperators, accessedOn: "2026-12-09", verified: true },
  { id: "srij-games", label: "Jogos e apostas regulamentados", publisher: "SRIJ", url: SRIJ.urls.regulatedGames, accessedOn: "2026-12-09", verified: true },
  { id: "srij-advertising", label: "Regras da publicidade", publisher: "SRIJ", url: SRIJ.urls.advertisingRules, accessedOn: "2026-12-09", verified: true },
  { id: "srij-illegal", label: "O problema do jogo ilegal", publisher: "SRIJ", url: SRIJ.urls.illegalGambling, accessedOn: "2026-12-09", verified: true },
  { id: "srij-self-exclusion", label: "Autoexclusão e proibição", publisher: "SRIJ", url: SRIJ.urls.selfExclusion, accessedOn: "2026-12-09", verified: true },
  { id: "srij-support", label: "Serviços de apoio ao jogador", publisher: "SRIJ", url: SRIJ.urls.playerSupport, accessedOn: "2026-12-09", verified: true },
  { id: "srij-control", label: "Estratégias de controlo do jogo", publisher: "SRIJ", url: SRIJ.urls.controlStrategies, accessedOn: "2026-12-09", verified: true },
  { id: "srij-protection", label: "Proteção legal ao jogador", publisher: "SRIJ", url: SRIJ.urls.legalProtection, accessedOn: "2026-12-09", verified: true },
  { id: "srij-rights", label: "Direitos e deveres do jogador", publisher: "SRIJ", url: SRIJ.urls.playerRights, accessedOn: "2026-12-09", verified: true },
  { id: "rjo", label: LEGISLATION.rjo.label, publisher: "Diário da República", url: LEGISLATION.rjo.url, accessedOn: "2026-12-09", verified: true },
  { id: "cp-art21", label: LEGISLATION.advertisingCodeArt21.label, publisher: "Diário da República", url: LEGISLATION.advertisingCodeArt21.url, accessedOn: "2026-12-09", verified: true },
  { id: "icad", label: "Instituto para os Comportamentos Aditivos e as Dependências", publisher: "ICAD", url: ICAD.website, accessedOn: "2026-12-09", verified: true },
  { id: "cnpd", label: "Comissão Nacional de Proteção de Dados", publisher: "CNPD", url: CNPD.website, accessedOn: "2026-12-09", verified: true },
];

export function sourceById(id: string): OfficialSource {
  const source = OFFICIAL_SOURCES.find((s) => s.id === id);
  if (!source) throw new Error(`Fonte oficial desconhecida: ${id}`);
  return source;
}
