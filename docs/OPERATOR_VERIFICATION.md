# Verificação de operadores

## Seleção

O website apresenta 8 dos 19 operadores do registo do SRIJ consultado em 2026-12-09. Não foram criados operadores fictícios nem incluídos operadores não licenciados. A seleção é editorial e não depende de relações comerciais (nenhuma está confirmada). As restantes 11 marcas aparecem na tabela completa do registo em `/licencas-srij#registo`.

## Registo de verificação (fonte: registo do SRIJ, 2026-12-09)

| Marca | Entidade exploradora | Domínio | Licenças | Categorias apresentadas | Notas |
| --- | --- | --- | --- | --- | --- |
| 888 | 888 PORTUGAL LIMITED | www.888.pt | 016 (jogos de fortuna ou azar) | Casino, Poker | Único com póquer sem descarte; sem apostas desportivas |
| Bacanaplay | SKILL ON NET LIMITED | www.bacanaplay.pt | 025 (JFA) | Casino | |
| Betclic | BEM OPERATIONS LIMITED | www.betclic.pt | 001 (apostas desportivas), 004 (JFA) | Casino, Apostas | |
| Bwin | GOBET-ENTRETENIMENTO, S.A. | www.bwin.pt | 002 (apostas), 006 (JFA) | Casino, Apostas | Divergência entre texto da licença 006 e lista de jogos publicada — assinalada |
| ESCOnline | ESTORIL SOL DIGITAL, ONLINE GAMING PRODUCTS AND SERVICES, S.A. | www.estorilsolcasinos.pt | 003 (JFA, incl. póquer), 008 (apostas) | Casino, Apostas, Poker | |
| GoldenPark | Azartia Games, S.A. | www.goldenpark.pt | 029 (apostas), 030 (JFA) | Casino, Apostas | JFA limitada a jogos de máquinas |
| Luckia | LUCKIA PORTUGAL, S.A. | www.luckia.pt | 014 (apostas — suspensa a pedido), 015 (JFA) | Casino | |
| Nossa Aposta | A NOSSA APOSTA - JOGOS E APOSTAS ONLINE, S.A. | www.nossaaposta.pt | 011 (JFA), 012 (apostas — suspensa a pedido) | Casino | |

Nenhuma data de termo de licença é publicada no registo.

## Campos por verificar (todos os operadores)

Os campos seguintes **não foram verificados** e aparecem como «Não confirmado»: apoio ao cliente, métodos de pagamento, condições de conta, condições de levantamento, funcionalidades, limitações, ferramentas de proteção do jogador, URL de jogo responsável, termos e condições e política de privacidade do operador. A verificação exige consulta direta ao website de cada operador (a partir de Portugal) e registo da fonte e data em cada campo (`status: "verificado"`, `source`).

## Procedimento de reverificação (mínimo mensal)

1. Abrir o registo oficial do SRIJ.
2. Para cada operador: confirmar marca, entidade, domínio, números e estados de licença, averbamentos e lista de jogos autorizados.
3. Confirmar se surgiram suspensões, revogações ou novas licenças; atualizar `licenceReferences`, `authorisedGames`, `authorisedCategories`, `regulatoryNotes`.
4. Se um operador deixar de estar licenciado: `publicationStatus: "retirado"` imediatamente.
5. Atualizar `licenceVerificationDate`, `editorialReviewDate` e `CONTENT_VERIFICATION_DATE` **com a data real da consulta**.
6. Atualizar `data/srij-register-snapshot.ts` e `SRIJ_REGISTER_SNAPSHOT_DATE`.
7. Executar `npm run validate:data && npm test` e publicar.

## Histórico

| Data | Responsável | Âmbito | Resultado |
| --- | --- | --- | --- |
| 2026-12-09 | Preparação inicial (assistente de engenharia) | 19 marcas do registo; 8 fichas | Dados transcritos; campos operacionais por verificar |
