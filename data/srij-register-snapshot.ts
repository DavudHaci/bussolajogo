/**
 * Instantâneo da lista de entidades licenciadas publicada pelo SRIJ,
 * transcrito em 2026-12-09. Serve apenas para ajudar o leitor a reconhecer
 * domínios legais; não constitui análise editorial destas entidades.
 * A fonte de referência é sempre o registo oficial.
 */
export const SRIJ_REGISTER_SNAPSHOT_DATE = "2026-12-09";

export type RegisterEntry = {
  brand: string;
  domain: string;
  entity: string;
  /** Indica se a marca tem ficha editorial neste website. */
  coveredSlug: string | null;
  note?: string;
};

export const srijRegisterSnapshot: RegisterEntry[] = [
  { brand: "Betclic", domain: "www.betclic.pt", entity: "BEM OPERATIONS LIMITED", coveredSlug: "betclic" },
  { brand: "Bwin", domain: "www.bwin.pt", entity: "GOBET-ENTRETENIMENTO, S.A.", coveredSlug: "bwin" },
  { brand: "ESCOnline", domain: "www.estorilsolcasinos.pt", entity: "ESTORIL SOL DIGITAL, ONLINE GAMING PRODUCTS AND SERVICES, S.A.", coveredSlug: "esc-online" },
  { brand: "Pokerstars", domain: "www.pokerstars.pt", entity: "REEL EUROPE LIMITED", coveredSlug: null },
  { brand: "Casino Portugal", domain: "www.casinoportugal.pt", entity: "SFP ONLINE S.A.", coveredSlug: null },
  { brand: "Casino Solverde", domain: "www.solverde.pt", entity: "SOLVERDE - SOCIEDADE DE INVESTIMENTOS TURÍSTICOS DA COSTA VERDE, S.A.", coveredSlug: null },
  { brand: "Nossa Aposta", domain: "www.nossaaposta.pt", entity: "A NOSSA APOSTA - JOGOS E APOSTAS ONLINE, S.A.", coveredSlug: "nossa-aposta" },
  { brand: "Placard.pt", domain: "www.placard.pt", entity: "SAS APOSTAS SOCIAIS, JOGOS E APOSTAS ONLINE, S.A.", coveredSlug: null },
  { brand: "Luckia", domain: "www.luckia.pt", entity: "LUCKIA PORTUGAL, S.A.", coveredSlug: "luckia" },
  { brand: "888", domain: "www.888.pt", entity: "888 PORTUGAL LIMITED", coveredSlug: "888" },
  { brand: "Betano", domain: "www.betano.pt", entity: "KAIZEN GAMING INTERNATIONAL LIMITED", coveredSlug: null },
  { brand: "Moosh", domain: "www.moosh.pt", entity: "CARAVEL ENTERTAINMENT LIMITED", coveredSlug: null, note: "Exploração temporariamente suspensa a pedido da entidade exploradora." },
  { brand: "VS Versus Bet", domain: "www.versusbet.pt", entity: "VERSUS PORTUGAL SA", coveredSlug: null },
  { brand: "Bacanaplay", domain: "www.bacanaplay.pt", entity: "SKILL ON NET LIMITED", coveredSlug: "bacanaplay" },
  { brand: "LeBull", domain: "www.lebull.pt", entity: "SOUTHERN STINGRAY, S.A.", coveredSlug: null },
  { brand: "GoldenPark", domain: "www.goldenpark.pt", entity: "Azartia Games, S.A.", coveredSlug: "goldenpark" },
  { brand: "YOBINGO", domain: "www.yobingo.pt", entity: "BINGOSOFT P.L.C.", coveredSlug: null },
  { brand: "Retabet", domain: "www.retabet.pt", entity: "Retabet Portugal, S.A.", coveredSlug: null },
  { brand: "Vincino", domain: "www.vincino.pt", entity: "Play Jogo Limited", coveredSlug: null },
];
