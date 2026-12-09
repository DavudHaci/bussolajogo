export type FaqItem = { question: string; answer: string[] };

export const homeFaq: FaqItem[] = [
  {
    question: "Este website é um operador de jogo?",
    answer: [
      "Não. Este website é um guia editorial sobre operadores de jogos e apostas online licenciados em Portugal. Não exploramos jogos de fortuna ou azar, não aceitamos apostas, não recebemos depósitos e não gerimos contas de jogadores.",
    ],
  },
  {
    question: "Este website tem alguma ligação ao SRIJ ou ao Estado?",
    answer: [
      "Não. Somos um editor independente. Citamos o registo oficial do Serviço de Regulação e Inspeção de Jogos (SRIJ) como fonte, mas não somos um website oficial, não representamos o regulador e não temos qualquer parceria com ele.",
    ],
  },
  {
    question: "Como sei se um website de jogo é legal em Portugal?",
    answer: [
      "Consulte a lista de entidades licenciadas no website oficial do SRIJ e confirme que o domínio que está a visitar coincide exatamente com o domínio publicado. Uma licença noutro país não autoriza a exploração de jogo online em Portugal.",
    ],
  },
  {
    question: "Porque é que um operador não aparece numa determinada categoria?",
    answer: [
      "Só apresentamos um operador numa categoria — casino online, apostas desportivas ou poker online — quando o registo do SRIJ confirma uma licença ativa para esse tipo de jogo. Se a licença não existir, ou se a exploração estiver suspensa, o operador não aparece nessa categoria.",
    ],
  },
  {
    question: "Porque é que alguns campos aparecem como «Não confirmado»?",
    answer: [
      "Só publicamos informação que conseguimos verificar numa fonte concreta, com data de consulta. Quando ainda não verificámos um dado — por exemplo, métodos de pagamento ou horário do apoio ao cliente —, apresentamos «Não confirmado» em vez de o estimar.",
    ],
  },
  {
    question: "Como é definida a ordem dos operadores?",
    answer: [
      "A ordem predefinida é alfabética. Pode reordenar a lista por categoria autorizada ou por data da última verificação. Não atribuímos pontuações nem classificações, e eventuais relações comerciais não alteram a ordem.",
    ],
  },
  {
    question: "Onde posso pedir ajuda se o jogo se tornou um problema?",
    answer: [
      "A Linha 1414 presta aconselhamento psicológico gratuito, anónimo e confidencial, nos dias úteis das 10h00 às 18h00, e também por email através de 1414@icad.min-saude.pt. Para deixar de jogar em todos os websites licenciados, pode pedir a autoexclusão na plataforma do SRIJ.",
    ],
  },
  {
    question: "A Linha 1414 trata pedidos de autoexclusão?",
    answer: [
      "Não. A Linha 1414 é um serviço de aconselhamento. Os pedidos de autoexclusão do jogo online são feitos no website do operador (válidos só para esse website) ou na plataforma de autoexclusão do SRIJ (válidos para todos os websites licenciados).",
    ],
  },
];
