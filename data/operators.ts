import type { z } from "zod";
import type { operatorSchema, SourceReference } from "@/lib/schemas/operator";

type OperatorInput = z.input<typeof operatorSchema>;

/** Data em que o registo oficial do SRIJ foi efetivamente consultado. */
const REGISTER_CHECKED_ON = "2026-12-09";

const srijRegister: SourceReference = {
  label: "SRIJ — Entidades licenciadas (registo oficial)",
  url: "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
  type: "regulador",
  accessedOn: REGISTER_CHECKED_ON,
};

const srijGames: SourceReference = {
  label: "SRIJ — Jogos e apostas regulamentados",
  url: "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/jogos-e-apostas-regulamentados",
  type: "regulador",
  accessedOn: REGISTER_CHECKED_ON,
};

function pending(action: string) {
  return { status: "nao-confirmado" as const, pendingAction: action };
}

function operatorPending(domain: string) {
  return {
    customerSupport: pending(`Confirmar canais, idiomas e horário de apoio na página oficial de ${domain}.`),
    paymentMethods: pending(`Confirmar métodos de pagamento publicados em ${domain} e registar URL e data.`),
    accountConditions: pending(`Rever os termos e condições de registo publicados em ${domain}.`),
    withdrawalConditions: pending(`Rever as condições de levantamento publicadas em ${domain}.`),
    documentedFeatures: pending(`Documentar funcionalidades da plataforma a partir de fontes oficiais de ${domain}.`),
    documentedLimitations: pending(`Documentar restrições contratuais publicadas nos termos de ${domain}.`),
    playerProtectionTools: pending(`Confirmar a implementação das ferramentas de limites, pausas e autoexclusão em ${domain}.`),
    responsibleGamblingUrl: pending(`Registar o URL da área de jogo responsável de ${domain}.`),
    termsAndConditionsUrl: pending(`Registar o URL dos termos e condições de ${domain}.`),
    privacyPolicyUrl: pending(`Registar o URL da política de privacidade de ${domain}.`),
  };
}

function noCommercialRelationshipConfirmed(brand: string): string {
  return `Não está confirmada qualquer relação comercial entre o editor deste website e ${brand}. Esta ficha não contém ligações de afiliação nem ligações patrocinadas.`;
}

const prorrogacao = "Prorrogação do prazo de vigência da licença";

export const operatorRecords: OperatorInput[] = [
  {
    id: "888",
    slug: "888",
    brandName: "888",
    legalEntity: "888 PORTUGAL LIMITED",
    officialPortugueseDomain: "www.888.pt",
    approvedLogoPath: null,
    logoSource: null,
    logoPermissionStatus: "nao-solicitada",
    licenceReferences: [
      {
        number: "016",
        licenceType: "Jogos de fortuna ou azar",
        registerDescription:
          "Jogos de fortuna ou azar (Jogos de máquinas, Póquer em modo de torneio, Póquer não bancado na variante «Hold´em», Póquer não bancado na variante «Omaha», Póquer sem descarte e Roleta Francesa)",
        categories: ["casino", "poker"],
        status: "ativa",
        endorsements: [
          { number: 1, description: "Póquer em modo de torneio, Póquer na variante «Hold´em» e Póquer na variante «Omaha» (em regime de liquidez partilhada)" },
          { number: 2, description: prorrogacao },
          { number: 3, description: "Alteração da sede" },
          { number: 4, description: prorrogacao },
          { number: 5, description: "Alteração da sede" },
        ],
      },
    ],
    authorisedGames: [
      "Jogos de máquinas",
      "Póquer em modo de torneio (incluindo em regime de liquidez partilhada)",
      "Póquer na variante «Hold´em» (incluindo em regime de liquidez partilhada)",
      "Póquer na variante «Omaha» (incluindo em regime de liquidez partilhada)",
      "Póquer sem descarte",
      "Roleta francesa",
    ],
    authorisedCategories: ["casino", "poker"],
    regulatorySourceUrl: srijRegister.url,
    licenceVerificationDate: REGISTER_CHECKED_ON,
    licenceStatus: "ativa",
    licenceExpiryDateIfVerified: null,
    regulatoryNotes: [
      "O registo do SRIJ não atribui a esta entidade licença para apostas desportivas à cota.",
      "Entre os operadores analisados neste website, é o único autorizado a explorar «póquer sem descarte».",
      "A lista de jogos autorizados não inclui blackjack/21, roleta americana, banca francesa nem saque ou crash.",
    ],
    ...operatorPending("www.888.pt"),
    commercialRelationshipStatus: "nao-confirmado",
    commercialDisclosure: noCommercialRelationshipConfirmed("888"),
    authorisedAffiliateUrl: null,
    outboundTrackingUrl:
      "https://www.888.pt/?utm_source=pt_guide&utm_medium=referral&utm_campaign=pt_casino_dec2026&utm_content=listing_888_01&utm_id=888PT_A7K92F",
    editorialSummary: [
      {
        heading: "Uma licença única centrada no póquer",
        paragraphs: [
          "A 888 opera em Portugal através da 888 PORTUGAL LIMITED, ao abrigo de uma única licença de jogos de fortuna ou azar, a licença n.º 016. Ao contrário de outros operadores que combinam uma licença de apostas desportivas com outra de jogos de fortuna ou azar, a 888 não tem, segundo o registo consultado, qualquer licença de apostas desportivas à cota.",
          "O texto da licença é invulgarmente detalhado no domínio do póquer: abrange póquer em modo de torneio, póquer não bancado nas variantes «Hold´em» e «Omaha» e póquer sem descarte. O primeiro averbamento estendeu as variantes de torneio, «Hold´em» e «Omaha» ao regime de liquidez partilhada, o que permite, nos termos regulamentares, que mesas e torneios incluam jogadores de outras jurisdições.",
        ],
      },
      {
        heading: "Âmbito de casino mais restrito",
        paragraphs: [
          "Na vertente de casino, a autorização limita-se a jogos de máquinas e roleta francesa. Quem procure informação sobre blackjack/21, roleta americana ou saque ou crash deve ter presente que estes tipos de jogo não constam da lista de jogos que o registo do SRIJ indica que esta entidade pode explorar.",
          "Os restantes averbamentos dizem respeito a duas prorrogações do prazo de vigência e a duas alterações da sede. O registo público não indica a data de termo da licença; por esse motivo, esse campo permanece sem valor nesta ficha.",
        ],
      },
    ],
    sources: [srijRegister, srijGames],
    editorialReviewDate: REGISTER_CHECKED_ON,
    publicationStatus: "publicado",
  },
  {
    id: "bacanaplay",
    slug: "bacanaplay",
    brandName: "Bacanaplay",
    legalEntity: "SKILL ON NET LIMITED",
    officialPortugueseDomain: "www.bacanaplay.pt",
    approvedLogoPath: null,
    logoSource: null,
    logoPermissionStatus: "nao-solicitada",
    licenceReferences: [
      {
        number: "025",
        licenceType: "Jogos de fortuna ou azar",
        registerDescription: "Jogos de fortuna ou azar (Jogos de máquinas, Blackjack/21, Roleta francesa e Roleta americana)",
        categories: ["casino"],
        status: "ativa",
        endorsements: [
          { number: 1, description: prorrogacao },
          { number: 2, description: "Alteração do local de representação" },
          { number: 3, description: prorrogacao },
        ],
      },
    ],
    authorisedGames: ["Blackjack/21", "Jogos de máquinas", "Roleta americana", "Roleta francesa"],
    authorisedCategories: ["casino"],
    regulatorySourceUrl: srijRegister.url,
    licenceVerificationDate: REGISTER_CHECKED_ON,
    licenceStatus: "ativa",
    licenceExpiryDateIfVerified: null,
    regulatoryNotes: [
      "O registo do SRIJ não atribui a esta entidade licença para apostas desportivas à cota nem para póquer.",
      "O âmbito autorizado não inclui banca francesa, bacará nem saque ou crash.",
    ],
    ...operatorPending("www.bacanaplay.pt"),
    commercialRelationshipStatus: "nao-confirmado",
    commercialDisclosure: noCommercialRelationshipConfirmed("Bacanaplay"),
    authorisedAffiliateUrl: null,
    outboundTrackingUrl:
      "https://www.bacanaplay.pt/?utm_source=pt_guide&utm_medium=referral&utm_campaign=pt_casino_dec2026&utm_content=listing_bacana_02&utm_id=BCPT_M4X81R",
    editorialSummary: [
      {
        heading: "Operador exclusivamente de casino",
        paragraphs: [
          "A marca Bacanaplay é explorada pela SKILL ON NET LIMITED, titular da licença n.º 025 de jogos de fortuna ou azar. É um dos operadores com o âmbito mais delimitado entre os analisados: não tem licença de apostas desportivas e não está autorizado a explorar póquer.",
          "O texto da licença abrange quatro tipos de jogo — jogos de máquinas, blackjack/21, roleta francesa e roleta americana — e a lista de jogos autorizados publicada pelo SRIJ coincide com essa descrição. Ao contrário de outros titulares, não existem averbamentos que tenham acrescentado novos tipos de jogo, como banca francesa ou saque ou crash.",
        ],
      },
      {
        heading: "Histórico administrativo da licença",
        paragraphs: [
          "Os três averbamentos registados respeitam a duas prorrogações do prazo de vigência e a uma alteração do local de representação. A entidade titular tem denominação estrangeira, o que é compatível com o regime português, desde que cumpridos os requisitos de licenciamento.",
          "Como o registo não publica a data de termo da licença nem dados sobre métodos de pagamento ou apoio ao cliente, esses elementos aparecem nesta ficha como «Não confirmado» até serem verificados em fontes oficiais do operador.",
        ],
      },
    ],
    sources: [srijRegister, srijGames],
    editorialReviewDate: REGISTER_CHECKED_ON,
    publicationStatus: "publicado",
  },
  {
    id: "betclic",
    slug: "betclic",
    brandName: "Betclic",
    legalEntity: "BEM OPERATIONS LIMITED",
    officialPortugueseDomain: "www.betclic.pt",
    approvedLogoPath: null,
    logoSource: null,
    logoPermissionStatus: "nao-solicitada",
    licenceReferences: [
      {
        number: "001",
        licenceType: "Apostas desportivas à cota",
        registerDescription: "Apostas desportivas à cota, em que o jogador joga contra a entidade exploradora",
        categories: ["sports"],
        status: "ativa",
        endorsements: [
          { number: 1, description: prorrogacao },
          { number: 2, description: prorrogacao },
          { number: 3, description: prorrogacao },
        ],
      },
      {
        number: "004",
        licenceType: "Jogos de fortuna ou azar",
        registerDescription: "Jogos de fortuna ou azar (Jogos de máquinas)",
        categories: ["casino"],
        status: "ativa",
        endorsements: [
          { number: 1, description: "Roleta francesa e Roleta americana" },
          { number: 2, description: "Blackjack/21" },
          { number: 3, description: prorrogacao },
          { number: 4, description: prorrogacao },
          { number: 5, description: "Banca francesa" },
          { number: 6, description: "Saque ou crash" },
          { number: 7, description: prorrogacao },
        ],
      },
    ],
    authorisedGames: [
      "Apostas desportivas à cota",
      "Blackjack/21",
      "Jogos de máquinas",
      "Roleta americana",
      "Roleta francesa",
      "Banca francesa",
      "Saque ou crash",
    ],
    authorisedCategories: ["sports", "casino"],
    regulatorySourceUrl: srijRegister.url,
    licenceVerificationDate: REGISTER_CHECKED_ON,
    licenceStatus: "ativa",
    licenceExpiryDateIfVerified: null,
    regulatoryNotes: [
      "O registo do SRIJ não atribui a esta entidade licença para póquer.",
      "A licença de jogos de fortuna ou azar foi emitida apenas para jogos de máquinas; os restantes jogos de casino foram acrescentados por averbamento.",
    ],
    ...operatorPending("www.betclic.pt"),
    commercialRelationshipStatus: "nao-confirmado",
    commercialDisclosure: noCommercialRelationshipConfirmed("Betclic"),
    authorisedAffiliateUrl: null,
    outboundTrackingUrl:
      "https://www.betclic.pt/?utm_source=pt_guide&utm_medium=referral&utm_campaign=pt_casino_dec2026&utm_content=listing_betclic_03&utm_id=BTPT_H9V62D",
    editorialSummary: [
      {
        heading: "Duas licenças: apostas desportivas e casino",
        paragraphs: [
          "A Betclic é explorada em Portugal pela BEM OPERATIONS LIMITED, que detém a licença n.º 001 de apostas desportivas à cota e a licença n.º 004 de jogos de fortuna ou azar. A licença de apostas desportivas cobre a modalidade em que o jogador aposta contra a entidade exploradora, e regista três prorrogações do prazo de vigência.",
          "As apostas desportivas à cota só podem incidir sobre as modalidades, competições e tipos de aposta constantes da lista aprovada pela Comissão de Jogos. Essa lista é pública no website do SRIJ e aplica-se a todos os operadores licenciados, incluindo a Betclic.",
        ],
      },
      {
        heading: "Uma licença de casino alargada por averbamentos",
        paragraphs: [
          "A licença n.º 004 foi emitida apenas para jogos de máquinas. Os averbamentos seguintes acrescentaram roleta francesa e roleta americana, blackjack/21, banca francesa e, mais recentemente, saque ou crash — o tipo de jogo regulado pelo Regulamento n.º 308/2023.",
          "O registo não atribui licença de póquer a esta entidade. Também não publica a data de termo das licenças, pelo que esse campo não é apresentado.",
        ],
      },
    ],
    sources: [srijRegister, srijGames],
    editorialReviewDate: REGISTER_CHECKED_ON,
    publicationStatus: "publicado",
  },
  {
    id: "bwin",
    slug: "bwin",
    brandName: "Bwin",
    legalEntity: "GOBET-ENTRETENIMENTO, S.A.",
    officialPortugueseDomain: "www.bwin.pt",
    approvedLogoPath: null,
    logoSource: null,
    logoPermissionStatus: "nao-solicitada",
    licenceReferences: [
      {
        number: "002",
        licenceType: "Apostas desportivas à cota",
        registerDescription:
          "Apostas desportivas à cota, em que o jogador joga contra a entidade exploradora e Prorrogação do prazo de vigência da licença",
        categories: ["sports"],
        status: "ativa",
        endorsements: [
          { number: 1, description: "Alteração de marca" },
          { number: 2, description: "Alteração do nome de domínio" },
          { number: 3, description: prorrogacao },
          { number: 4, description: "Alteração da sede" },
          { number: 5, description: prorrogacao },
        ],
      },
      {
        number: "006",
        licenceType: "Jogos de fortuna ou azar",
        registerDescription:
          "Jogos de fortuna ou azar (Jogos de máquinas, Blackjack/21, Bacará Ponto e Banca/Bacará Ponto e Banca Macau, Roleta Americana e Roleta Francesa)",
        categories: ["casino"],
        status: "ativa",
        endorsements: [
          { number: 1, description: prorrogacao },
          { number: 2, description: "Alteração de marca" },
          { number: 3, description: "Alteração do nome de domínio" },
          { number: 4, description: prorrogacao },
          { number: 5, description: "Alteração da sede" },
          { number: 6, description: "Prorrogação do prazo de vigência da licença e alteração da morada da sede" },
          { number: 7, description: "Saque ou Crash" },
        ],
      },
    ],
    authorisedGames: ["Apostas desportivas à cota", "Blackjack/21", "Jogos de máquinas", "Roleta francesa", "Saque ou Crash"],
    authorisedCategories: ["sports", "casino"],
    regulatorySourceUrl: srijRegister.url,
    licenceVerificationDate: REGISTER_CHECKED_ON,
    licenceStatus: "ativa",
    licenceExpiryDateIfVerified: null,
    regulatoryNotes: [
      "O registo do SRIJ não atribui a esta entidade licença para póquer.",
      "A descrição da licença n.º 006 menciona bacará ponto e banca e roleta americana, mas a lista de jogos que a entidade pode explorar, publicada na mesma página, não inclui esses jogos. Apresentamos a lista publicada e assinalamos a divergência para verificação manual junto do SRIJ.",
      "Ambas as licenças registam averbamentos de alteração de marca e de nome de domínio.",
    ],
    ...operatorPending("www.bwin.pt"),
    commercialRelationshipStatus: "nao-confirmado",
    commercialDisclosure: noCommercialRelationshipConfirmed("Bwin"),
    authorisedAffiliateUrl: null,
    outboundTrackingUrl:
      "https://www.bwin.pt/?utm_source=pt_guide&utm_medium=referral&utm_campaign=pt_casino_dec2026&utm_content=listing_bwin_04&utm_id=BWPT_R3N85K",
    editorialSummary: [
      {
        heading: "Marca e domínio alterados ao longo da licença",
        paragraphs: [
          "A Bwin é explorada pela GOBET-ENTRETENIMENTO, S.A., titular da licença n.º 002 de apostas desportivas à cota e da licença n.º 006 de jogos de fortuna ou azar. Ambas as licenças registam averbamentos de «alteração de marca» e de «alteração do nome de domínio», o que indica que a designação comercial e o endereço do website mudaram desde a emissão original.",
          "Para o consumidor, este histórico reforça uma recomendação prática: confirmar sempre no registo do SRIJ o domínio atualmente associado à licença, em vez de confiar em endereços antigos, motores de pesquisa ou ligações partilhadas por terceiros.",
        ],
      },
      {
        heading: "Divergência no âmbito de casino",
        paragraphs: [
          "O texto da licença n.º 006 refere jogos de máquinas, blackjack/21, bacará ponto e banca, roleta americana e roleta francesa. No entanto, a lista «Pode explorar os seguintes tipos de jogos e apostas» publicada pelo SRIJ para esta entidade indica apenas apostas desportivas, blackjack/21, jogos de máquinas, roleta francesa e saque ou crash.",
          "Seguindo a nossa metodologia, apresentamos como autorizados apenas os jogos da lista publicada, que é a mais restritiva, e assinalamos a divergência para esclarecimento junto do regulador. O registo não atribui licença de póquer a esta entidade.",
        ],
      },
    ],
    sources: [srijRegister, srijGames],
    editorialReviewDate: REGISTER_CHECKED_ON,
    publicationStatus: "publicado",
  },
  {
    id: "esc-online",
    slug: "esc-online",
    brandName: "ESCOnline",
    legalEntity: "ESTORIL SOL DIGITAL, ONLINE GAMING PRODUCTS AND SERVICES, S.A.",
    officialPortugueseDomain: "www.estorilsolcasinos.pt",
    approvedLogoPath: null,
    logoSource: null,
    logoPermissionStatus: "nao-solicitada",
    licenceReferences: [
      {
        number: "003",
        licenceType: "Jogos de fortuna ou azar",
        registerDescription: "Jogos de fortuna ou azar (Blackjack/21, Jogos de máquinas e Roleta francesa)",
        categories: ["casino", "poker"],
        status: "ativa",
        endorsements: [
          { number: 1, description: "Alteração de marca" },
          { number: 2, description: prorrogacao },
          { number: 3, description: "Banca francesa" },
          {
            number: 4,
            description:
              "Póquer em modo de torneio, Póquer na variante «Hold´em», Póquer na variante «Omaha» (incluindo em regime de liquidez partilhada) e Roleta Americana",
          },
          { number: 5, description: prorrogacao },
          { number: 6, description: "Saque ou Crash" },
          { number: 7, description: prorrogacao },
        ],
      },
      {
        number: "008",
        licenceType: "Apostas desportivas à cota",
        registerDescription: "Apostas desportivas à cota, em que o jogador joga contra a entidade exploradora",
        categories: ["sports"],
        status: "ativa",
        endorsements: [
          { number: 1, description: prorrogacao },
          { number: 2, description: prorrogacao },
          { number: 3, description: prorrogacao },
        ],
      },
    ],
    authorisedGames: [
      "Apostas desportivas à cota",
      "Blackjack/21",
      "Jogos de máquinas",
      "Roleta francesa",
      "Banca francesa",
      "Roleta americana",
      "Póquer em modo de torneio, incluindo em regime de liquidez partilhada",
      "Póquer na variante «Hold´em», incluindo em regime de liquidez partilhada",
      "Póquer na variante «Omaha», incluindo em regime de liquidez partilhada",
      "Saque ou Crash",
    ],
    authorisedCategories: ["casino", "sports", "poker"],
    regulatorySourceUrl: srijRegister.url,
    licenceVerificationDate: REGISTER_CHECKED_ON,
    licenceStatus: "ativa",
    licenceExpiryDateIfVerified: null,
    regulatoryNotes: [
      "O domínio associado à marca ESCOnline no registo do SRIJ é www.estorilsolcasinos.pt, que não coincide com o nome da marca.",
      "Entre os operadores analisados neste website, é o único com autorização simultânea para casino, apostas desportivas e póquer.",
    ],
    ...operatorPending("www.estorilsolcasinos.pt"),
    commercialRelationshipStatus: "nao-confirmado",
    commercialDisclosure: noCommercialRelationshipConfirmed("ESCOnline"),
    authorisedAffiliateUrl: null,
    outboundTrackingUrl:
      "https://www.estorilsolcasinos.pt/?utm_source=pt_guide&utm_medium=referral&utm_campaign=pt_casino_dec2026&utm_content=listing_esc_05&utm_id=ESCPT_T8L41W",
    editorialSummary: [
      {
        heading: "Marca e domínio com nomes diferentes",
        paragraphs: [
          "A marca ESCOnline é explorada pela ESTORIL SOL DIGITAL, ONLINE GAMING PRODUCTS AND SERVICES, S.A. Um aspeto importante para o consumidor é que o domínio associado à marca no registo do SRIJ é www.estorilsolcasinos.pt, e não um endereço com o nome «ESCOnline».",
          "Esta diferença torna especialmente relevante verificar o endereço no registo oficial antes de introduzir credenciais ou dados de pagamento. Websites com nomes semelhantes, mas domínios diferentes dos publicados pelo SRIJ, não beneficiam da proteção do regime português.",
        ],
      },
      {
        heading: "O âmbito mais amplo entre os operadores analisados",
        paragraphs: [
          "A entidade detém a licença n.º 003 de jogos de fortuna ou azar e a licença n.º 008 de apostas desportivas à cota. A licença n.º 003 foi emitida para blackjack/21, jogos de máquinas e roleta francesa, e foi alargada por averbamento a banca francesa, roleta americana, saque ou crash e três variantes de póquer.",
          "O póquer — em modo de torneio e nas variantes «Hold´em» e «Omaha» — está autorizado também em regime de liquidez partilhada. Com isto, a ESCOnline é o único operador desta lista com autorização simultânea para as três categorias que analisamos: casino, apostas desportivas e póquer.",
        ],
      },
    ],
    sources: [srijRegister, srijGames],
    editorialReviewDate: REGISTER_CHECKED_ON,
    publicationStatus: "publicado",
  },
  {
    id: "goldenpark",
    slug: "goldenpark",
    brandName: "GoldenPark",
    legalEntity: "Azartia Games, S.A.",
    officialPortugueseDomain: "www.goldenpark.pt",
    approvedLogoPath: null,
    logoSource: null,
    logoPermissionStatus: "nao-solicitada",
    licenceReferences: [
      {
        number: "029",
        licenceType: "Apostas desportivas à cota",
        registerDescription: "Apostas desportivas à cota, em que o jogador joga contra a entidade exploradora",
        categories: ["sports"],
        status: "ativa",
        endorsements: [
          { number: 1, description: "Alteração da sede" },
          { number: 2, description: "Alteração da sede" },
          { number: 3, description: prorrogacao },
        ],
      },
      {
        number: "030",
        licenceType: "Jogos de fortuna ou azar",
        registerDescription: "Jogos de fortuna ou azar (Jogos de máquinas)",
        categories: ["casino"],
        status: "ativa",
        endorsements: [
          { number: 1, description: "Alteração da sede" },
          { number: 2, description: "Alteração da sede" },
          { number: 3, description: prorrogacao },
        ],
      },
    ],
    authorisedGames: ["Apostas desportivas à cota", "Jogos de máquinas"],
    authorisedCategories: ["sports", "casino"],
    regulatorySourceUrl: srijRegister.url,
    licenceVerificationDate: REGISTER_CHECKED_ON,
    licenceStatus: "ativa",
    licenceExpiryDateIfVerified: null,
    regulatoryNotes: [
      "Na vertente de casino, a autorização abrange apenas jogos de máquinas; não inclui roleta, blackjack/21, banca francesa nem saque ou crash.",
      "O registo do SRIJ não atribui a esta entidade licença para póquer.",
    ],
    ...operatorPending("www.goldenpark.pt"),
    commercialRelationshipStatus: "nao-confirmado",
    commercialDisclosure: noCommercialRelationshipConfirmed("GoldenPark"),
    authorisedAffiliateUrl: null,
    outboundTrackingUrl:
      "https://www.goldenpark.pt/?utm_source=pt_guide&utm_medium=referral&utm_campaign=pt_casino_dec2026&utm_content=listing_goldenpark_06&utm_id=GPPT_C6P93Y",
    editorialSummary: [
      {
        heading: "Licenças emitidas em paralelo",
        paragraphs: [
          "A GoldenPark é explorada pela Azartia Games, S.A., titular da licença n.º 029 de apostas desportivas à cota e da licença n.º 030 de jogos de fortuna ou azar. As duas licenças têm números consecutivos e um histórico de averbamentos idêntico: duas alterações da sede e uma prorrogação do prazo de vigência.",
          "As apostas desportivas estão sujeitas, como para todos os operadores, à lista de modalidades e competições aprovada pela Comissão de Jogos.",
        ],
      },
      {
        heading: "Casino limitado a jogos de máquinas",
        paragraphs: [
          "A licença de jogos de fortuna ou azar abrange apenas jogos de máquinas, e não existe nenhum averbamento que acrescente outros tipos de jogo. Assim, segundo o registo consultado, a GoldenPark não está autorizada em Portugal a explorar roleta, blackjack/21, banca francesa, bacará ou saque ou crash.",
          "Este é um bom exemplo de que a presença de uma marca num mercado não implica que todos os produtos que oferece noutros países estejam autorizados em Portugal. O âmbito relevante é sempre o que consta do registo do SRIJ.",
        ],
      },
    ],
    sources: [srijRegister, srijGames],
    editorialReviewDate: REGISTER_CHECKED_ON,
    publicationStatus: "publicado",
  },
  {
    id: "luckia",
    slug: "luckia",
    brandName: "Luckia",
    legalEntity: "LUCKIA PORTUGAL, S.A.",
    officialPortugueseDomain: "www.luckia.pt",
    approvedLogoPath: null,
    logoSource: null,
    logoPermissionStatus: "nao-solicitada",
    licenceReferences: [
      {
        number: "014",
        licenceType: "Apostas desportivas à cota",
        registerDescription: "Apostas desportivas à cota, em que o jogador joga contra a entidade exploradora",
        categories: ["sports"],
        status: "suspensa-a-pedido-da-entidade",
        endorsements: [
          { number: 1, description: prorrogacao },
          { number: 2, description: prorrogacao },
          { number: 3, description: "Alteração de sede" },
        ],
      },
      {
        number: "015",
        licenceType: "Jogos de fortuna ou azar",
        registerDescription: "Jogos de fortuna ou azar (Jogos de máquinas)",
        categories: ["casino"],
        status: "ativa",
        endorsements: [
          { number: 1, description: "Roleta francesa" },
          { number: 2, description: prorrogacao },
          { number: 3, description: prorrogacao },
          { number: 4, description: "Alteração de sede" },
        ],
      },
    ],
    authorisedGames: [
      "Apostas desportivas à cota (exploração temporariamente suspensa a pedido da entidade exploradora)",
      "Jogos de máquinas",
      "Roleta francesa",
    ],
    authorisedCategories: ["casino"],
    regulatorySourceUrl: srijRegister.url,
    licenceVerificationDate: REGISTER_CHECKED_ON,
    licenceStatus: "ativa-com-restricoes",
    licenceExpiryDateIfVerified: null,
    regulatoryNotes: [
      "A exploração da licença n.º 014 (apostas desportivas à cota) está temporariamente suspensa a pedido da entidade exploradora, segundo o registo do SRIJ. Por esse motivo, a Luckia não aparece neste website na categoria de apostas desportivas.",
      "Na vertente de casino, a autorização abrange jogos de máquinas e roleta francesa.",
    ],
    ...operatorPending("www.luckia.pt"),
    commercialRelationshipStatus: "nao-confirmado",
    commercialDisclosure: noCommercialRelationshipConfirmed("Luckia"),
    authorisedAffiliateUrl: null,
    outboundTrackingUrl:
      "https://www.luckia.pt/?utm_source=pt_guide&utm_medium=referral&utm_campaign=pt_casino_dec2026&utm_content=listing_luckia_07&utm_id=LKPT_Z2F74M",
    editorialSummary: [
      {
        heading: "Apostas desportivas suspensas a pedido do operador",
        paragraphs: [
          "A Luckia é explorada pela LUCKIA PORTUGAL, S.A., que detém a licença n.º 014 de apostas desportivas à cota e a licença n.º 015 de jogos de fortuna ou azar. O registo do SRIJ indica que a exploração ao abrigo da licença n.º 014 está temporariamente suspensa a pedido da própria entidade exploradora.",
          "Uma suspensão a pedido do operador é diferente de uma suspensão ou revogação aplicada pelo regulador: o registo não indica qualquer sanção. Ainda assim, enquanto a suspensão se mantiver, este website não apresenta a Luckia na categoria de apostas desportivas.",
        ],
      },
      {
        heading: "Casino: máquinas e roleta francesa",
        paragraphs: [
          "A licença n.º 015 foi emitida para jogos de máquinas e alargada por averbamento à roleta francesa. Não existem averbamentos para blackjack/21, roleta americana, banca francesa ou saque ou crash, nem licença de póquer.",
          "Revemos o estado da licença de apostas desportivas em cada verificação periódica do registo. Se a suspensão for levantada, a categoria será reposta após nova verificação documentada.",
        ],
      },
    ],
    sources: [srijRegister, srijGames],
    editorialReviewDate: REGISTER_CHECKED_ON,
    publicationStatus: "publicado",
  },
  {
    id: "nossa-aposta",
    slug: "nossa-aposta",
    brandName: "Nossa Aposta",
    legalEntity: "A NOSSA APOSTA - JOGOS E APOSTAS ONLINE, S.A.",
    officialPortugueseDomain: "www.nossaaposta.pt",
    approvedLogoPath: null,
    logoSource: null,
    logoPermissionStatus: "nao-solicitada",
    licenceReferences: [
      {
        number: "011",
        licenceType: "Jogos de fortuna ou azar",
        registerDescription: "Jogos de fortuna ou azar (Jogos de máquinas)",
        categories: ["casino"],
        status: "ativa",
        endorsements: [
          { number: 1, description: "Roleta francesa" },
          { number: 2, description: "Blackjack/21" },
          { number: 3, description: prorrogacao },
          { number: 4, description: prorrogacao },
          { number: 5, description: "Alteração da sede" },
          { number: 6, description: "Alteração da sede" },
          { number: 7, description: prorrogacao },
        ],
      },
      {
        number: "012",
        licenceType: "Apostas desportivas à cota",
        registerDescription: "Apostas desportivas à cota, em que o jogador joga contra a entidade exploradora",
        categories: ["sports"],
        status: "suspensa-a-pedido-da-entidade",
        endorsements: [
          { number: 1, description: prorrogacao },
          { number: 2, description: prorrogacao },
          { number: 3, description: "Alteração da sede" },
          { number: 4, description: "Alteração da sede" },
        ],
      },
    ],
    authorisedGames: [
      "Apostas desportivas à cota (exploração temporariamente suspensa a pedido da entidade exploradora)",
      "Blackjack/21",
      "Jogos de máquinas",
      "Roleta francesa",
    ],
    authorisedCategories: ["casino"],
    regulatorySourceUrl: srijRegister.url,
    licenceVerificationDate: REGISTER_CHECKED_ON,
    licenceStatus: "ativa-com-restricoes",
    licenceExpiryDateIfVerified: null,
    regulatoryNotes: [
      "A exploração da licença n.º 012 (apostas desportivas à cota) está temporariamente suspensa a pedido da entidade exploradora, segundo o registo do SRIJ. Por esse motivo, a Nossa Aposta não aparece neste website na categoria de apostas desportivas, apesar do nome da marca.",
      "Na vertente de casino, a autorização abrange jogos de máquinas, roleta francesa e blackjack/21.",
    ],
    ...operatorPending("www.nossaaposta.pt"),
    commercialRelationshipStatus: "nao-confirmado",
    commercialDisclosure: noCommercialRelationshipConfirmed("Nossa Aposta"),
    authorisedAffiliateUrl: null,
    outboundTrackingUrl:
      "https://www.nossaaposta.pt/?utm_source=pt_guide&utm_medium=referral&utm_campaign=pt_casino_dec2026&utm_content=listing_nossa_08&utm_id=NAPT_Q5J86S",
    editorialSummary: [
      {
        heading: "O nome da marca não define o âmbito autorizado",
        paragraphs: [
          "A Nossa Aposta é explorada pela A NOSSA APOSTA - JOGOS E APOSTAS ONLINE, S.A., titular da licença n.º 011 de jogos de fortuna ou azar e da licença n.º 012 de apostas desportivas à cota. Apesar de o nome sugerir uma marca de apostas, o registo do SRIJ indica que a exploração das apostas desportivas está temporariamente suspensa a pedido da entidade.",
          "Este caso ilustra porque é que este website não deduz o âmbito autorizado a partir do nome ou da imagem de uma marca. Enquanto a suspensão se mantiver, a Nossa Aposta aparece apenas na categoria de casino online.",
        ],
      },
      {
        heading: "Licença de casino com sete averbamentos",
        paragraphs: [
          "A licença n.º 011 foi emitida para jogos de máquinas e alargada por averbamento a roleta francesa e blackjack/21. Os restantes averbamentos dizem respeito a três prorrogações do prazo de vigência e a duas alterações da sede. A licença n.º 012 regista igualmente duas alterações da sede.",
          "Não existe licença de póquer nem autorização para roleta americana, banca francesa ou saque ou crash. A data de termo das licenças não é publicada no registo consultado.",
        ],
      },
    ],
    sources: [srijRegister, srijGames],
    editorialReviewDate: REGISTER_CHECKED_ON,
    publicationStatus: "publicado",
  },
];
