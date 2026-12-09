# Investigação regulamentar — Portugal

Registo da investigação **efetivamente realizada** durante a preparação do website. Datas correspondem ao dia em que cada fonte foi consultada. Fontes que não foram lidas na íntegra estão assinaladas.

Legenda: **Lida** = conteúdo consultado e utilizado; **Parcial** = apenas parte relevante lida; **MANUAL VERIFICATION REQUIRED** = não acedida ou não revista.

## 1. Fontes consultadas

| Fonte | URL | Data | Estado | Método |
| --- | --- | --- | --- | --- |
| SRIJ — Entidades licenciadas | https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas | 2026-12-09 | Lida (19 marcas) | Navegador |
| SRIJ — Jogos e apostas regulamentados | https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/jogos-e-apostas-regulamentados | 2026-12-09 | Lida | Navegador |
| SRIJ — Regras da publicidade | https://www.srij.turismodeportugal.pt/pt/publicidade/regras-da-publicidade | 2026-12-09 | Lida | Navegador |
| SRIJ — O problema do jogo ilegal | https://www.srij.turismodeportugal.pt/pt/jogo-seguro/o-problema-do-jogo-ilegal | 2026-12-09 | Lida | Navegador |
| SRIJ — Autoexclusão e proibição | https://www.srij.turismodeportugal.pt/pt/sos-jogadores/autoexclusao-e-proibicao | 2026-12-09 | Lida | Navegador |
| SRIJ — Serviços de apoio ao jogador | https://www.srij.turismodeportugal.pt/pt/sos-jogadores/servicos-de-apoio-ao-jogador | 2026-12-09 | Lida | Navegador |
| SRIJ — Estratégias de controlo do jogo | https://www.srij.turismodeportugal.pt/pt/jogo-responsavel/estrategias-de-controlo-do-jogo | 2026-12-09 | Lida | Navegador |
| SRIJ — Proteção legal ao jogador | https://www.srij.turismodeportugal.pt/pt/jogo-responsavel/protecao-legal-ao-jogador | 2026-12-09 | Lida | Navegador |
| SRIJ — Direitos e deveres do jogador | https://www.srij.turismodeportugal.pt/pt/jogo-seguro/direitos-e-deveres-do-jogador | 2026-12-09 | Lida | Navegador |
| SRIJ — Contactos | https://www.srij.turismodeportugal.pt/pt/sobre-o-srij/contactos | 2026-12-09 | Lida | Navegador |
| DL n.º 66/2015 (RJO), versão consolidada | https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/2015-67110669 | 2026-12-09 | Parcial — artigos 6.º, 7.º, 30.º, 37.º, 38.º, 39.º, 40.º, 42.º | Navegador (o pedido HTTP simples devolve página vazia) |
| Código da Publicidade, art. 21.º | https://diariodarepublica.pt/dr/legislacao-consolidada/decreto-lei/1990-34537375-122152294 | 2026-12-09 | Parcial — art. 21.º | Navegador |
| ICAD | https://www.icad.pt/ | 2026-12-09 | Lida (contactos) | Pedido HTTP |
| CNPD | https://www.cnpd.pt/ | 2026-12-09 | Página inicial apenas. **MANUAL VERIFICATION REQUIRED** — orientações da CNPD sobre cookies não foram revistas | Pedido HTTP |
| SRIJ — Legislação (lista de regulamentos) | https://www.srij.turismodeportugal.pt/pt/legislacao | — | **MANUAL VERIFICATION REQUIRED** — regulamentos do SRIJ (p. ex. sobre publicidade e afiliados) não foram lidos | — |
| Lei n.º 41/2004 / Lei n.º 58/2019 (cookies e execução do RGPD) | — | — | **MANUAL VERIFICATION REQUIRED** — não consultadas; a implementação segue princípios gerais do RGPD e da Diretiva ePrivacy | — |

## 2. Factos apurados

### Registo do SRIJ (2026-12-09)

- 19 marcas listadas. Instantâneo completo em `data/srij-register-snapshot.ts`.
- O registo indica, por entidade: marca, domínio `.pt`, entidade exploradora, número e tipo de cada licença, averbamentos e a lista «Pode explorar os seguintes tipos de jogos e apostas».
- **Não são publicadas datas de termo das licenças** (`licenceExpiryDateIfVerified: null` em todos os registos).
- Situações especiais identificadas: Luckia — licença 014 (apostas desportivas) suspensa a pedido da entidade; Nossa Aposta — licença 012 (apostas desportivas) suspensa a pedido; Moosh — exploração temporariamente suspensa a pedido.
- Divergência assinalada: Bwin — o texto da licença 006 refere bacará ponto e banca e roleta americana, mas a lista de jogos publicada não os inclui. O website apresenta a lista publicada e assinala a divergência.

### RJO (DL 66/2015) — artigos utilizados

| Artigo | Conteúdo utilizado | Onde |
| --- | --- | --- |
| 6.º | Proibição de jogar a menores e outras pessoas | Jogo responsável |
| 30.º | Informação que o website do operador deve facultar | Guia «Termos e condições», Métodos de pagamento |
| 37.º | Registo do jogador e verificação de identidade | Guia «Verificação de identidade», fichas |
| 38.º | Direitos do jogador, incluindo informação sobre reclamações | Guia «Reclamação» |
| 39.º | Autoexclusão | Autoexclusão, guia |
| 40.º | Conta de jogador (sem saldo negativo, sem transferências) | Métodos de pagamento, guia |
| 42.º | Instrumentos de pagamento; proibição de empréstimos | Métodos de pagamento, guia |

Última alteração consolidada indicada no Diário da República: 2020-03-31.

### Código da Publicidade, art. 21.º

Publicidade a jogos e apostas: socialmente responsável, proteção de menores e grupos vulneráveis, não apelar a ganhos fáceis, não sugerir sucesso social, não encorajar práticas excessivas, proibição de publicidade dirigida a menores. O Código mostra uma alteração de 2026-09-16 (DL 184/2026) sem relação com o art. 21.º, cuja última redação resulta do DL 66/2015.

### Autoexclusão (SRIJ)

Período mínimo de 3 meses ou indeterminado; pedido de cessação produz efeitos 1 mês depois; dúvidas: exclusao.online@turismodeportugal.pt.

### Linha 1414 (SRIJ / ICAD)

Dias úteis, 10h00–18h00; gratuita, anónima e confidencial; 1414@icad.min-saude.pt; operada pelo ICAD. Não serve para pedidos de autoexclusão nem reclamações.

### Contactos oficiais

- SRIJ: Rua Ivone Silva, Lote 6, 1050-124 Lisboa; 211 140 200; info.srij@turismodeportugal.pt.
- ICAD: Parque de Saúde Pulido Valente, Alameda das Linhas de Torres, n.º 117, 1750-147 Lisboa; +351 211 119 000; icad@icad.min-saude.pt.

## 3. Questões em aberto (requerem jurista)

1. Se um website de comparação com comissões de afiliação está sujeito, em toda a sua extensão, ao art. 21.º do Código da Publicidade e às regras de publicidade do SRIJ, e que obrigações acrescidas existem para afiliados. — **MANUAL REVIEW REQUIRED**
2. Requisitos de identificação do prestador de serviços da sociedade da informação aplicáveis ao editor (consoante a sua forma jurídica e país). — **MANUAL REVIEW REQUIRED**
3. Necessidade de publicar NIF/registo comercial. — **MANUAL REVIEW REQUIRED**
4. Requisitos da CNPD para o banner de cookies (a implementação já cumpre rejeição tão fácil como aceitação e categorias desligadas por defeito). — **MANUAL REVIEW REQUIRED**
