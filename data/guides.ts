export type GuideSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  list?: string[];
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  topic: "Licenças" | "Proteção do jogador" | "Conta e pagamentos" | "Direitos e reclamações" | "Transparência";
  publishedOn: string;
  updatedOn: string;
  sections: GuideSection[];
  /** Identificadores de `OFFICIAL_SOURCES`. */
  sourceIds: string[];
};

const D = "2026-12-09";

export const guides: Guide[] = [
  {
    slug: "como-verificar-uma-licenca-srij",
    title: "Como verificar uma licença SRIJ",
    description:
      "Passo a passo para confirmar, no registo oficial do SRIJ, se um website de jogos e apostas online está autorizado em Portugal e para que tipos de jogo.",
    topic: "Licenças",
    publishedOn: D,
    updatedOn: D,
    sourceIds: ["srij-register", "srij-games", "srij-illegal", "rjo"],
    sections: [
      {
        id: "porque-verificar",
        heading: "Porque é que a verificação é importante",
        paragraphs: [
          "Em Portugal, só as entidades licenciadas pelo Serviço de Regulação e Inspeção de Jogos (SRIJ) podem explorar jogos e apostas online. Um website que não conste do registo oficial está a atuar ilegalmente, mesmo que tenha aspeto profissional, aceite pagamentos em euros ou apresente textos em português.",
          "Jogar num website licenciado significa beneficiar das regras do Regime Jurídico dos Jogos e Apostas Online (RJO): verificação de identidade, conta de jogador com regras próprias, mecanismos de autoexclusão e limites, e supervisão de um regulador nacional. Num website ilegal, nenhuma destas proteções está garantida.",
        ],
      },
      {
        id: "passo-a-passo",
        heading: "Verificação passo a passo",
        paragraphs: ["A verificação demora poucos minutos e deve ser repetida sempre que tiver dúvidas sobre um endereço."],
        list: [
          "Abra diretamente o website oficial do SRIJ (srij.turismodeportugal.pt), escrevendo o endereço no navegador em vez de seguir ligações de terceiros.",
          "Aceda à página «Entidades licenciadas», na secção de jogos e apostas online.",
          "Procure a marca e confirme o domínio exato publicado (por exemplo, www.marca.pt). Compare-o, carácter a carácter, com o endereço que está a visitar.",
          "Confirme a entidade exploradora — a empresa que detém a licença — e verifique se coincide com a identificada nos termos e condições do website.",
          "Leia a lista «Pode explorar os seguintes tipos de jogos e apostas» e os números das licenças. É aqui que fica a saber se a entidade está autorizada para casino, apostas desportivas, póquer ou outros jogos.",
          "Repare em notas como «exploração temporariamente suspensa». Uma licença pode existir e, ainda assim, a atividade não estar a ser explorada.",
        ],
      },
      {
        id: "dominio",
        heading: "O domínio é o elemento mais importante",
        paragraphs: [
          "A licença está associada a um nome de domínio concreto. Uma marca conhecida pode ter websites noutros países com domínios diferentes, e esses websites não estão abrangidos pela licença portuguesa. Do mesmo modo, um endereço com um nome muito parecido ao de uma marca licenciada pode pertencer a terceiros.",
          "Há casos em que o nome da marca e o domínio não coincidem. No registo consultado em dezembro de 2026, por exemplo, a marca ESCOnline está associada ao domínio www.estorilsolcasinos.pt. O critério correto é sempre o domínio publicado pelo SRIJ, e não o nome comercial.",
        ],
      },
      {
        id: "ambito",
        heading: "Licença para quê? O âmbito conta",
        paragraphs: [
          "Uma licença de apostas desportivas à cota não autoriza a exploração de jogos de casino, e o contrário também é verdade. Os jogos de fortuna ou azar, por sua vez, estão divididos em tipos — jogos de máquinas, roleta francesa, blackjack/21, póquer, entre outros — e cada licença indica quais estão abrangidos.",
          "Se um website licenciado disponibilizar um tipo de jogo que não consta da lista publicada para essa entidade, trata-se de uma questão a reportar ao regulador. Neste guia editorial, só apresentamos um operador numa categoria quando o registo confirma a autorização correspondente.",
        ],
      },
      {
        id: "sinais-alerta",
        heading: "Sinais de alerta",
        paragraphs: ["Desconfie de qualquer website que apresente uma ou mais das seguintes características:"],
        list: [
          "Não conste do registo do SRIJ ou utilize um domínio diferente do publicado.",
          "Afirme estar licenciado noutro país e sugira que essa licença é válida em Portugal.",
          "Peça pagamentos através de meios que não permitam identificar o titular, ou proponha transferências para contas de terceiros.",
          "Permita jogar sem verificação de identidade ou sem confirmação de maioridade.",
          "Não apresente informação clara sobre a entidade exploradora, apoio ao jogador ou autoexclusão.",
        ],
      },
    ],
  },
  {
    slug: "operador-autorizado-ou-operador-ilegal",
    title: "O que distingue um operador autorizado de um operador ilegal",
    description:
      "As diferenças práticas e legais entre jogar num website licenciado pelo SRIJ e num website não autorizado, e os riscos que corre o jogador.",
    topic: "Licenças",
    publishedOn: D,
    updatedOn: D,
    sourceIds: ["srij-illegal", "srij-register", "srij-protection", "rjo"],
    sections: [
      {
        id: "definicao",
        heading: "O que torna um operador ilegal",
        paragraphs: [
          "Segundo o SRIJ, todos os operadores com websites acessíveis a partir de Portugal que disponibilizem jogos e apostas online sem a licença necessária estão a atuar ilegalmente. Não é relevante se o operador tem licença noutro país, se o website está em português ou se aceita jogadores residentes em Portugal sem restrições.",
          "A exploração ilícita de jogos e apostas online é punível com pena de prisão até 5 anos ou multa até 500 dias. Os jogadores também não estão isentos de consequências: o SRIJ indica que a prática de jogo online ilegal pode constituir contraordenação punível com coima entre 2 500 € e 25 000 €.",
        ],
      },
      {
        id: "o-que-perde",
        heading: "O que perde ao jogar num website ilegal",
        paragraphs: ["O SRIJ resume os riscos do jogo ilegal em vários planos:"],
        list: [
          "Segurança: a proteção do seu dinheiro e dos seus dados pessoais não está assegurada.",
          "Confiança: não há garantia de que os jogos não estejam adulterados.",
          "Regulação: não existe controlo, inspeção ou regulação por qualquer entidade nacional.",
          "Proteção legal: não beneficia da proteção do regime jurídico português.",
          "Adição: não há garantia de acesso aos mecanismos de proteção que os operadores licenciados são obrigados a disponibilizar, como a autoexclusão central do SRIJ.",
        ],
      },
      {
        id: "obrigacoes",
        heading: "O que um operador licenciado é obrigado a garantir",
        paragraphs: [
          "As entidades licenciadas estão sujeitas a deveres concretos definidos no RJO. Entre outros, devem verificar a identidade e a maioridade dos jogadores antes de o registo se tornar efetivo, manter uma conta de jogador que nunca pode ter saldo negativo e transferir os saldos apenas para uma conta de pagamento da titularidade do jogador.",
          "Devem também disponibilizar mecanismos de autoexclusão, limites de depósitos e de apostas, alertas contra práticas excessivas e os contactos de entidades de apoio a jogadores com problemas de dependência. Estas obrigações aplicam-se a todas as entidades licenciadas.",
        ],
      },
      {
        id: "menores",
        heading: "Menores e jogo ilegal",
        paragraphs: [
          "O jogo é proibido a menores no universo regulado. O SRIJ alerta que, precisamente por isso, existe o risco de os menores serem atraídos por plataformas ilegais, que não fazem verificação de idade e prometem dinheiro fácil. Pais e educadores podem consultar a lista de entidades licenciadas para reconhecer os websites legais.",
        ],
      },
      {
        id: "denunciar",
        heading: "Como denunciar",
        paragraphs: [
          "Se tiver conhecimento de uma atividade de jogo ilegal — nomeadamente oferta de jogo a menores ou suspeitas de fraude ou branqueamento de capitais — pode denunciá-la ao SRIJ, inclusivamente de forma anónima, através do formulário de denúncias disponível no website do regulador.",
        ],
      },
    ],
  },
  {
    slug: "como-funciona-a-regulacao-do-jogo-online-em-portugal",
    title: "Como funciona a regulação do jogo online em Portugal",
    description:
      "Uma visão geral do Regime Jurídico dos Jogos e Apostas Online, do papel do SRIJ e da Comissão de Jogos e das categorias de jogo autorizadas.",
    topic: "Licenças",
    publishedOn: D,
    updatedOn: D,
    sourceIds: ["rjo", "srij-games", "srij-register", "cp-art21", "srij-advertising"],
    sections: [
      {
        id: "enquadramento",
        heading: "O enquadramento legal",
        paragraphs: [
          "O jogo online em Portugal é regulado pelo Regime Jurídico dos Jogos e Apostas Online (RJO), aprovado pelo Decreto-Lei n.º 66/2015, de 29 de abril. O diploma define as categorias de jogo autorizadas, as condições de atribuição de licenças, as obrigações das entidades exploradoras, os direitos e deveres dos jogadores e o regime sancionatório.",
          "A versão consolidada publicada no Diário da República, consultada em dezembro de 2026, indica como data da última alteração 31 de março de 2020. A regulamentação técnica de cada jogo consta de regulamentos próprios, publicados separadamente.",
        ],
      },
      {
        id: "quem-regula",
        heading: "Quem regula",
        paragraphs: [
          "O controlo, a inspeção e a regulação do jogo online cabem ao Turismo de Portugal, I.P., através do Serviço de Regulação e Inspeção de Jogos (SRIJ) e da Comissão de Jogos. O SRIJ mantém o registo público das entidades licenciadas, a plataforma de autoexclusão central e a informação oficial dirigida aos jogadores.",
          "Os jogos sociais do Estado, como o Euromilhões, o Totoloto ou a raspadinha, estão fora do âmbito de controlo do SRIJ e são explorados em exclusivo pela Santa Casa da Misericórdia de Lisboa.",
        ],
      },
      {
        id: "categorias",
        heading: "Categorias de jogo autorizadas",
        paragraphs: ["Segundo o SRIJ, as categorias de jogos e apostas online cuja exploração pode ser autorizada são:"],
        list: [
          "Apostas desportivas à cota.",
          "Apostas hípicas, mútuas e à cota.",
          "Bingo.",
          "Jogos de fortuna ou azar: bacará ponto e banca, banca francesa, blackjack/21, jogos de máquinas, póquer em modo de torneio, póquer não bancado nas variantes «omaha», «hold’em» e «póquer sintético», póquer sem descarte, roleta americana, roleta francesa e saque ou crash.",
        ],
      },
      {
        id: "proibicao",
        heading: "O que não está regulamentado é proibido",
        paragraphs: [
          "A exploração e a prática de jogos e apostas online não regulamentados são proibidas. Novos tipos de jogos de fortuna ou azar só podem ser explorados depois de autorizados pela Comissão de Jogos e de as respetivas regras de execução serem fixadas em regulamento.",
          "As apostas desportivas à cota só podem incidir sobre modalidades, competições e tipos de aposta constantes de uma lista aprovada pela Comissão de Jogos, após audição das federações desportivas com utilidade pública reconhecida.",
        ],
      },
      {
        id: "publicidade",
        heading: "Regras de publicidade",
        paragraphs: [
          "A publicidade a jogos e apostas é regulada pelo artigo 21.º do Código da Publicidade. Deve ser socialmente responsável, proteger os menores e outros grupos vulneráveis, não menosprezar os não jogadores, não apelar à obtenção fácil de ganhos, não sugerir sucesso ou êxito social por efeito do jogo e não encorajar práticas excessivas. É proibida a publicidade dirigida a menores ou que os utilize como intervenientes.",
        ],
      },
    ],
  },
  {
    slug: "o-que-significa-uma-licenca-de-jogos-de-fortuna-ou-azar",
    title: "O que significa uma licença de jogos de fortuna ou azar",
    description:
      "Como ler uma licença de jogos de fortuna ou azar no registo do SRIJ: tipos de jogo, averbamentos, liquidez partilhada e suspensões.",
    topic: "Licenças",
    publishedOn: D,
    updatedOn: D,
    sourceIds: ["srij-register", "srij-games", "rjo"],
    sections: [
      {
        id: "conceito",
        heading: "Uma licença, vários tipos de jogo",
        paragraphs: [
          "No registo do SRIJ, as licenças de jogos de fortuna ou azar são emitidas para tipos de jogo concretos, indicados entre parênteses — por exemplo, «Jogos de fortuna ou azar (Jogos de máquinas)». Uma licença com esta descrição não autoriza, por si só, a exploração de roleta ou blackjack.",
          "Por isso, «casino online licenciado» não é uma categoria homogénea. Dois operadores com licença de jogos de fortuna ou azar podem ter âmbitos muito diferentes: um pode estar limitado a jogos de máquinas e outro pode explorar roleta, blackjack, banca francesa, póquer e saque ou crash.",
        ],
      },
      {
        id: "averbamentos",
        heading: "O que são averbamentos",
        paragraphs: [
          "Os averbamentos são alterações registadas à licença original. No registo do SRIJ encontram-se, entre outros, averbamentos para:",
        ],
        list: [
          "Acrescentar novos tipos de jogo (por exemplo, «Averbamento n.º 2 — Blackjack/21»).",
          "Prorrogar o prazo de vigência da licença.",
          "Alterar a marca, o nome de domínio, a sede ou o local de representação da entidade.",
        ],
      },
      {
        id: "lista-autorizada",
        heading: "A lista «Pode explorar» é a referência prática",
        paragraphs: [
          "Para cada entidade, o SRIJ publica uma lista dos tipos de jogos e apostas que pode explorar. Essa lista resume a licença original e os averbamentos. Na grande maioria dos casos coincide com o texto das licenças.",
          "Quando encontramos divergências entre o texto da licença e a lista publicada, apresentamos apenas os jogos da lista mais restritiva e assinalamos a questão para verificação junto do regulador.",
        ],
      },
      {
        id: "liquidez",
        heading: "Liquidez partilhada no póquer",
        paragraphs: [
          "Algumas licenças de póquer indicam «incluindo em regime de liquidez partilhada». Na prática, esta autorização permite que mesas e torneios reúnam jogadores registados noutras jurisdições, nos termos fixados pela regulamentação aplicável. Não altera as obrigações do operador perante os jogadores registados em Portugal.",
        ],
      },
      {
        id: "suspensao",
        heading: "Licenças suspensas a pedido da entidade",
        paragraphs: [
          "O registo pode indicar que a exploração de uma licença está «temporariamente suspensa a pedido da entidade exploradora». Neste caso, a licença existe, mas a atividade correspondente não está a ser explorada. Este website não apresenta o operador na categoria afetada enquanto a suspensão se mantiver.",
        ],
      },
    ],
  },
  {
    slug: "como-interpretar-os-termos-e-condicoes",
    title: "Como interpretar os termos e condições",
    description:
      "Que cláusulas ler com atenção nos termos e condições de um operador licenciado e que informação a lei obriga o operador a disponibilizar.",
    topic: "Direitos e reclamações",
    publishedOn: D,
    updatedOn: D,
    sourceIds: ["rjo", "srij-rights"],
    sections: [
      {
        id: "porque-ler",
        heading: "Porque vale a pena ler",
        paragraphs: [
          "Os termos e condições são o contrato entre o jogador e a entidade exploradora. Regulam o registo, a conta de jogador, os depósitos, os levantamentos, o encerramento de contas e a forma de apresentar reclamações. Ler estas cláusulas antes do registo evita surpresas — sobretudo em matéria de verificação de identidade e de levantamentos.",
        ],
      },
      {
        id: "informacao-obrigatoria",
        heading: "Informação que o operador é obrigado a disponibilizar",
        paragraphs: ["O artigo 30.º do RJO determina que o website do operador deve facultar ao jogador, entre outros elementos:"],
        list: [
          "Informação clara, verdadeira, completa e atualizada sobre as regras dos jogos, os instrumentos de pagamento admitidos, os valores mínimos e máximos de aposta e as regras de cálculo e pagamento dos prémios.",
          "Informação sobre o modo de acesso aos seus dados pessoais.",
          "Informação sobre as proibições de jogar, nomeadamente relativas a menores.",
          "Alertas contra práticas excessivas e informação sobre o direito de autoexclusão.",
          "Contactos de entidades que prestam apoio a jogadores com problemas de dependência.",
          "Logótipo e contactos da entidade exploradora e do regulador, e referência à licença detida.",
        ],
      },
      {
        id: "clausulas",
        heading: "Cláusulas a ler com atenção",
        paragraphs: ["Recomendamos especial atenção às seguintes matérias:"],
        list: [
          "Identificação da entidade exploradora: deve coincidir com a entidade indicada no registo do SRIJ.",
          "Verificação de identidade: que documentos podem ser pedidos e em que momento.",
          "Conta de pagamento: o jogador deve ser o titular da conta indicada para receber os saldos.",
          "Levantamentos: procedimentos, eventuais valores mínimos e documentação exigida.",
          "Inatividade e encerramento de conta: o que acontece ao saldo.",
          "Reclamações: canais, prazos de resposta indicados pelo operador e entidades a quem recorrer.",
        ],
      },
      {
        id: "comunicacoes",
        heading: "Comunicações comerciais",
        paragraphs: [
          "Muitos operadores pedem consentimento para enviar comunicações comerciais. Ao abrigo do RGPD, o consentimento deve ser livre e pode ser retirado a qualquer momento; verifique nas definições da conta como o fazer. Se está a tentar reduzir o seu jogo, desativar estas comunicações é um passo útil.",
        ],
      },
      {
        id: "duvidas",
        heading: "Se uma cláusula não for clara",
        paragraphs: [
          "Contacte o apoio ao cliente do operador por escrito e guarde a resposta. O RJO dá ao jogador o direito de conhecer, a todo o momento, a identificação e os contactos da entidade exploradora e o modo de apresentar uma reclamação.",
        ],
      },
    ],
  },
  {
    slug: "como-funcionam-os-limites-de-deposito",
    title: "Como funcionam os limites de depósito",
    description:
      "Os mecanismos de limites de depósitos, limites de apostas e pausas que os operadores licenciados são obrigados a disponibilizar, e como os usar.",
    topic: "Proteção do jogador",
    publishedOn: D,
    updatedOn: D,
    sourceIds: ["srij-control", "srij-protection", "rjo"],
    sections: [
      {
        id: "obrigacao",
        heading: "Uma obrigação de todos os operadores licenciados",
        paragraphs: [
          "Os operadores licenciados em Portugal são obrigados a disponibilizar no seu website mecanismos de controlo de jogo que permitam limitar os montantes dos depósitos e das apostas. São ferramentas para que o jogador defina antecipadamente quanto está disposto a gastar, antes de tomar decisões no momento.",
        ],
      },
      {
        id: "tipos",
        heading: "Tipos de limites",
        paragraphs: ["Segundo o SRIJ, nos websites das entidades licenciadas encontra os seguintes mecanismos:"],
        list: [
          "Limites de depósitos: limitam as quantias depositadas na conta de jogador. É possível definir, no mínimo, um limite diário, semanal ou mensal.",
          "Limites de apostas: limitam os valores apostados, igualmente com períodos diários, semanais ou mensais.",
          "Pausas de jogo: suspendem a atividade por um período escolhido pelo jogador, sendo revogáveis a qualquer altura.",
          "Consulta do histórico: permite rever apostas, prémios e perdas para conhecer os seus hábitos de jogo.",
        ],
      },
      {
        id: "ambito",
        heading: "Os limites aplicam-se a um website de cada vez",
        paragraphs: [
          "Os limites definidos num website de jogos e apostas online aplicam-se apenas à atividade nesse website. Se tiver conta em vários operadores, terá de definir limites em cada um. Esta é uma das razões pelas quais o SRIJ disponibiliza também uma autoexclusão central, válida para todos os websites licenciados.",
        ],
      },
      {
        id: "como-definir",
        heading: "Como definir limites de forma útil",
        paragraphs: [
          "Um limite só é eficaz se for definido com calma, antes de começar a jogar. Algumas orientações práticas:",
        ],
        list: [
          "Defina o limite com base no dinheiro de que pode efetivamente prescindir, nunca em valores destinados a despesas essenciais.",
          "Não trate o jogo como forma de obter rendimento nem como forma de recuperar perdas.",
          "Combine limites financeiros com limites de tempo e pausas regulares.",
          "Se sentir vontade frequente de aumentar os limites, considere uma pausa prolongada ou a autoexclusão, e procure apoio.",
        ],
      },
      {
        id: "ajuda",
        heading: "Quando os limites não chegam",
        paragraphs: [
          "Se tiver dificuldade em respeitar os limites que definiu, isso pode ser um sinal de alerta. A Linha 1414 presta aconselhamento gratuito, anónimo e confidencial sobre comportamentos aditivos, incluindo a dependência de jogo.",
        ],
      },
    ],
  },
  {
    slug: "o-que-e-a-autoexclusao",
    title: "O que é a autoexclusão",
    description:
      "Como funciona a autoexclusão do jogo online em Portugal: diferença entre autoexclusão num operador e através do SRIJ, prazos e consequências.",
    topic: "Proteção do jogador",
    publishedOn: D,
    updatedOn: D,
    sourceIds: ["srij-self-exclusion", "rjo", "srij-support"],
    sections: [
      {
        id: "conceito",
        heading: "O que é",
        paragraphs: [
          "A autoexclusão é um direito do jogador, previsto no artigo 39.º do RJO, que o impede de jogar durante um período por si indicado. Destina-se a quem tem dificuldade em controlar o tempo ou o dinheiro gasto com o jogo, ou a quem simplesmente decide parar.",
        ],
      },
      {
        id: "duas-vias",
        heading: "Duas vias com efeitos diferentes",
        paragraphs: ["Há duas formas de pedir a autoexclusão do jogo online, com âmbitos diferentes:"],
        list: [
          "No website de um operador: a autoexclusão é válida apenas para esse website.",
          "Na plataforma de autoexclusão do SRIJ: a autoexclusão é válida para todos os websites de jogos e apostas online licenciados em Portugal.",
        ],
      },
      {
        id: "prazos",
        heading: "Duração",
        paragraphs: [
          "Em ambos os casos pode escolher entre autoexclusão por período determinado, com duração mínima de 3 meses, ou por período indeterminado. Se não indicar um período, a autoexclusão mantém-se por tempo indeterminado.",
          "A autoexclusão começa a produzir efeitos após a formalização do pedido. O jogador pode comunicar o seu termo ou antecipação — respeitado o mínimo de 3 meses —, mas essa comunicação só produz efeitos um mês depois.",
        ],
      },
      {
        id: "consequencias",
        heading: "O que acontece às contas e ao saldo",
        paragraphs: [
          "Durante a autoexclusão não pode jogar. As contas são suspensas (autoexclusão por período determinado) ou canceladas (por período indeterminado). Quem ainda não está registado não pode abrir conta em nenhum operador abrangido.",
          "Na autoexclusão por período determinado, o jogador pode levantar os fundos da sua conta. Na autoexclusão por período indeterminado, o saldo é transferido para a conta de pagamento de que o jogador é titular.",
        ],
      },
      {
        id: "1414",
        heading: "A Linha 1414 não processa pedidos de autoexclusão",
        paragraphs: [
          "A Linha 1414 presta aconselhamento psicológico, mas não deve ser usada para pedir a autoexclusão. Para isso, utilize a plataforma do SRIJ ou o website do operador. Em caso de dúvida sobre o processo, o SRIJ disponibiliza o endereço exclusao.online@turismodeportugal.pt.",
        ],
      },
    ],
  },
  {
    slug: "como-pedir-apoio-em-caso-de-jogo-problematico",
    title: "Como pedir apoio em caso de jogo problemático",
    description:
      "Sinais de alerta de jogo problemático e os serviços públicos de apoio disponíveis em Portugal, incluindo a Linha 1414 e as respostas do ICAD.",
    topic: "Proteção do jogador",
    publishedOn: D,
    updatedOn: D,
    sourceIds: ["srij-support", "icad", "srij-self-exclusion"],
    sections: [
      {
        id: "sinais",
        heading: "Sinais de alerta",
        paragraphs: ["O SRIJ sugere algumas perguntas para reconhecer um problema com o jogo. Considere procurar apoio se:"],
        list: [
          "Tem dificuldade em controlar o tempo ou o dinheiro que gasta a jogar.",
          "Tenta frequentemente recuperar o dinheiro perdido.",
          "É incapaz de parar de jogar ou de reduzir o tempo e os montantes gastos.",
          "O jogo começou a ter impacto negativo na sua vida pessoal, familiar, profissional ou financeira.",
          "Esconde de outras pessoas quanto tempo ou dinheiro dedica ao jogo.",
        ],
      },
      {
        id: "linha-1414",
        heading: "Linha 1414 — SOS Jogador",
        paragraphs: [
          "A Linha 1414 é um serviço de aconselhamento psicológico gratuito, anónimo e confidencial na área dos comportamentos aditivos e dependências, incluindo a dependência de jogo. É assegurada por psicólogos clínicos e disponibilizada pelo Instituto para os Comportamentos Aditivos e as Dependências (ICAD).",
          "Segundo o SRIJ, funciona nos dias úteis, das 10h00 às 18h00. Existe também um serviço de aconselhamento por email: 1414@icad.min-saude.pt. A linha destina-se a quem tem comportamentos aditivos, a quem está em risco de os desenvolver e também a familiares, amigos e profissionais.",
        ],
      },
      {
        id: "icad",
        heading: "Apoio especializado através do ICAD",
        paragraphs: [
          "O ICAD disponibiliza um módulo de inscrição pública que permite a pré-inscrição numa equipa de tratamento à escolha e uma avaliação da gravidade da situação. É uma forma de aceder diretamente a apoio especializado no Serviço Nacional de Saúde.",
        ],
      },
      {
        id: "medidas",
        heading: "Medidas imediatas que pode tomar",
        paragraphs: ["Enquanto procura apoio, há medidas práticas que reduzem o risco:"],
        list: [
          "Pedir a autoexclusão através da plataforma do SRIJ, válida para todos os operadores licenciados.",
          "Definir limites de depósito baixos ou fazer uma pausa nos operadores onde tem conta.",
          "Desativar comunicações comerciais e notificações dos operadores.",
          "Falar com alguém de confiança sobre a situação.",
        ],
      },
      {
        id: "familia",
        heading: "Se a preocupação é com outra pessoa",
        paragraphs: [
          "Familiares e amigos também podem ligar para a Linha 1414 para obter informação e orientação. Mostrar disponibilidade, evitar julgamentos e encorajar o contacto com profissionais costuma ser mais útil do que assumir o controlo das finanças da pessoa sem o seu acordo.",
        ],
      },
    ],
  },
  {
    slug: "como-apresentar-uma-reclamacao",
    title: "Como apresentar uma reclamação",
    description:
      "Os passos para apresentar uma reclamação a um operador licenciado, que informação reunir e quando contactar o regulador.",
    topic: "Direitos e reclamações",
    publishedOn: D,
    updatedOn: D,
    sourceIds: ["srij-rights", "srij-support", "rjo"],
    sections: [
      {
        id: "direito",
        heading: "Um direito previsto na lei",
        paragraphs: [
          "O artigo 38.º do RJO garante ao jogador o direito de conhecer, a todo o momento, a identificação e os contactos da entidade exploradora e o modo como deve proceder para apresentar uma reclamação. Esta informação deve estar disponível no website do operador.",
        ],
      },
      {
        id: "primeiro-passo",
        heading: "Primeiro passo: contactar o operador",
        paragraphs: [
          "O SRIJ indica que as reclamações sobre transações de jogo devem ser dirigidas diretamente à entidade exploradora, através dos contactos disponibilizados no respetivo website. Antes de contactar, reúna a informação relevante:",
        ],
        list: [
          "Nome de utilizador e identificação da conta (nunca envie a palavra-passe).",
          "Data, hora e descrição objetiva do problema.",
          "Referências das transações, apostas ou pedidos de levantamento envolvidos.",
          "Capturas de ecrã ou mensagens trocadas com o apoio ao cliente.",
          "A cláusula dos termos e condições que considera aplicável.",
        ],
      },
      {
        id: "por-escrito",
        heading: "Prefira comunicações escritas",
        paragraphs: [
          "Sempre que possível, apresente a reclamação por escrito (email ou formulário) e guarde comprovativos. Isto facilita o acompanhamento e permite demonstrar mais tarde o que foi comunicado e quando.",
        ],
      },
      {
        id: "regulador",
        heading: "Quando contactar o regulador",
        paragraphs: [
          "Se considerar que o operador não cumpriu as suas obrigações legais — por exemplo, em matéria de autoexclusão, limites ou informação ao jogador —, pode contactar o SRIJ através dos contactos oficiais publicados no seu website. Se suspeitar de jogo ilegal, utilize o formulário de denúncias do SRIJ.",
          "A Linha 1414 não deve ser usada para reclamações sobre operadores: é um serviço de aconselhamento psicológico.",
        ],
      },
      {
        id: "este-website",
        heading: "O papel deste website",
        paragraphs: [
          "Este website é um guia editorial e não gere contas de jogadores nem intervém em litígios entre jogadores e operadores. Se encontrar informação incorreta numa das nossas fichas, pode reportá-la através da página de contactos.",
        ],
      },
    ],
  },
  {
    slug: "como-funciona-a-verificacao-de-identidade",
    title: "Como funciona a verificação de identidade",
    description:
      "Que dados os operadores licenciados recolhem no registo, como verificam a identidade e porque é que o registo só fica ativo depois da verificação.",
    topic: "Conta e pagamentos",
    publishedOn: D,
    updatedOn: D,
    sourceIds: ["rjo", "srij-rights"],
    sections: [
      {
        id: "porque",
        heading: "Porque é obrigatória",
        paragraphs: [
          "A verificação de identidade permite ao operador confirmar que o jogador é maior de idade, que não está proibido de jogar — por exemplo, por estar autoexcluído — e que é titular da conta de pagamento indicada. É também um instrumento de prevenção da fraude e do branqueamento de capitais.",
        ],
      },
      {
        id: "dados",
        heading: "Que dados são pedidos",
        paragraphs: [
          "O artigo 37.º do RJO determina que o registo do jogador contém o nome completo, a data de nascimento, a nacionalidade, a profissão, a morada, o número de identificação civil ou do passaporte, o número de identificação fiscal, o endereço de email e os elementos identificadores da conta de pagamento.",
        ],
      },
      {
        id: "como",
        heading: "Como é feita a verificação",
        paragraphs: ["A lei prevê os seguintes meios de verificação, por esta ordem:"],
        list: [
          "Consulta, em tempo real, de bases de dados de entidades públicas através de ligação ao regulador.",
          "Verificação diretamente no website do operador, através do cartão de cidadão ou da chave móvel digital.",
          "Quando não é possível nenhuma das anteriores, envio de cópia de documento de identificação com fotografia e data de nascimento.",
        ],
      },
      {
        id: "efetivo",
        heading: "Quando o registo fica ativo",
        paragraphs: [
          "O registo só se torna efetivo depois de verificada a identidade e confirmada a inexistência de proibição de jogar. Só a partir desse momento o jogador pode começar a jogar. Cada jogador só pode ter um registo por website.",
        ],
      },
      {
        id: "cuidados",
        heading: "Cuidados a ter",
        paragraphs: [
          "Envie documentos apenas através da área de cliente do domínio licenciado, confirmado no registo do SRIJ. Desconfie de pedidos de documentos por redes sociais, aplicações de mensagens ou emails que não provenham do operador. Este website nunca pede documentos de identificação.",
        ],
      },
    ],
  },
  {
    slug: "como-interpretar-condicoes-de-pagamento-e-levantamento",
    title: "Como interpretar condições de pagamento e levantamento",
    description:
      "As regras legais sobre conta de jogador, instrumentos de pagamento e levantamentos, e que condições verificar antes de depositar.",
    topic: "Conta e pagamentos",
    publishedOn: D,
    updatedOn: D,
    sourceIds: ["rjo", "srij-rights", "srij-self-exclusion"],
    sections: [
      {
        id: "conta",
        heading: "A conta de jogador",
        paragraphs: [
          "Cada jogador tem, em cada website, uma única conta de jogador onde são registadas todas as transações. Segundo o artigo 40.º do RJO, essa conta nunca pode apresentar saldo negativo, só pode ser movimentada por iniciativa do jogador e não são permitidas transferências entre contas de jogadores.",
        ],
      },
      {
        id: "instrumentos",
        heading: "Instrumentos de pagamento admitidos",
        paragraphs: [
          "O artigo 42.º do RJO admite apenas instrumentos de pagamento eletrónicos em moeda com curso legal em Portugal, fornecidos por prestadores de serviços de pagamento autorizados e que permitam identificar o ordenante. Os operadores estão proibidos de conceder empréstimos aos jogadores ou de disponibilizar mecanismos de empréstimo entre jogadores.",
          "Os métodos concretos disponíveis variam entre operadores e podem mudar. Nas nossas fichas, só os indicamos quando confirmados numa fonte oficial do operador; caso contrário, aparecem como «Não confirmado».",
        ],
      },
      {
        id: "levantamentos",
        heading: "Levantamentos",
        paragraphs: [
          "Os saldos da conta de jogador só podem ser transferidos para uma conta de pagamento de que o jogador seja titular, indicada no registo. O jogador deve fornecer comprovativo dessa titularidade. Antes de depositar, verifique nos termos do operador:",
        ],
        list: [
          "Que métodos permitem levantamentos, e não apenas depósitos.",
          "Se existem valores mínimos de levantamento ou custos associados.",
          "Que documentação pode ser pedida antes do primeiro levantamento.",
          "Os prazos indicados pelo operador para processar pedidos — que são indicativos e não garantias.",
        ],
      },
      {
        id: "autoexclusao",
        heading: "Saldo e autoexclusão",
        paragraphs: [
          "Em caso de autoexclusão por período determinado, o jogador pode levantar os fundos da conta. Na autoexclusão por período indeterminado, o saldo é transferido para a conta de pagamento do jogador.",
        ],
      },
      {
        id: "nunca",
        heading: "Sinais de alerta",
        paragraphs: [
          "Desconfie de qualquer pedido para pagar uma «taxa» para desbloquear um levantamento, para transferir dinheiro para uma conta de terceiros ou para usar meios que não identifiquem o ordenante. Estas práticas não são compatíveis com as regras aplicáveis aos operadores licenciados.",
        ],
      },
    ],
  },
  {
    slug: "como-identificamos-e-divulgamos-relacoes-comerciais",
    title: "Como identificamos e divulgamos relações comerciais",
    description:
      "Como este website regista, divulga e limita a influência de eventuais relações comerciais com operadores licenciados.",
    topic: "Transparência",
    publishedOn: D,
    updatedOn: D,
    sourceIds: ["cp-art21", "srij-advertising"],
    sections: [
      {
        id: "modelo",
        heading: "O nosso modelo",
        paragraphs: [
          "Este website é um guia editorial. Podemos vir a receber comissões de operadores licenciados através de programas de afiliação, ou seja, quando um leitor segue uma ligação identificada como comercial. Não exploramos jogos, não aceitamos apostas e não gerimos contas de jogadores.",
        ],
      },
      {
        id: "registo",
        heading: "Como registamos as relações comerciais",
        paragraphs: [
          "Cada ficha de operador tem um campo de estado da relação comercial, com quatro valores possíveis: «Não confirmado», «Sem relação comercial», «Relação de afiliação ativa» e «Relação de afiliação suspensa». O estado só muda quando existe documentação que o suporte.",
          "Uma ligação comercial só pode ser publicada se existir uma relação de afiliação ativa e documentada, se o destino final for o domínio licenciado do operador e se a ligação estiver marcada como patrocinada.",
        ],
      },
      {
        id: "influencia",
        heading: "O que as relações comerciais não alteram",
        paragraphs: ["Independentemente de qualquer relação comercial:"],
        list: [
          "A ordem predefinida dos operadores é alfabética.",
          "Um operador só aparece numa categoria se o registo do SRIJ confirmar a autorização correspondente.",
          "Não atribuímos pontuações, estrelas ou classificações.",
          "Informação não verificada é sempre apresentada como «Não confirmado».",
          "Não publicamos ofertas promocionais por defeito.",
        ],
      },
      {
        id: "estado-atual",
        heading: "Estado atual",
        paragraphs: [
          "À data da última revisão editorial, não existe nenhuma relação comercial confirmada com os operadores apresentados, e nenhuma ficha contém ligações de afiliação. Esta informação é atualizada na página de transparência comercial sempre que houver alterações.",
        ],
      },
    ],
  },
];
