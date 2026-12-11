# Matriz de conformidade — Google Ads

Este website **não tem certificação Google** e não a reivindica. Nada neste documento garante aprovação; a decisão é exclusiva da Google. Estado da certificação em `config/site.ts`: `desconhecido`. Publicidade paga: desativada.

## Fontes consultadas

| Política | URL | Data | Estado |
| --- | --- | --- | --- |
| Gambling and games (incl. secção «Apply for certification to promote gambling») | https://support.google.com/adspolicy/answer/6018017 | 2026-12-09; reconsultada 2026-12-10 | Lida — sem alterações para Portugal nem para os requisitos de destino entre as duas consultas |
| Gambling and games Certification Eligibility Update (July 2026) | https://support.google.com/adspolicy/answer/17199930 | 2026-12-09 | Lida |
| Apply to advertise certain products & services | https://support.google.com/adspolicy/answer/16114090 | 2026-12-09 | Lida |
| Gambling in personalized advertising | https://support.google.com/adspolicy/answer/16701250 | 2026-12-09 | Lida |
| Circumventing systems (cloaking) | https://support.google.com/adspolicy/answer/15938075 | 2026-12-09 | Lida |
| Destination requirements | https://support.google.com/adspolicy/answer/6368661 | 2026-12-09 | Lida |
| EU user consent policy | https://www.google.com/about/company/user-consent-policy/ | 2026-12-09 | Lida |
| Gambling certification troubleshooter (2893932) | https://support.google.com/adspolicy/troubleshooter/2893932 | — | **MANUAL VERIFICATION REQUIRED** — não consultado |

## Factos relevantes

- Portugal admite «Online gambling-promoting content», limitado a sites agregadores ou afiliados que informam ou comparam serviços de jogo. Estes destinos não podem oferecer jogo nem ligar a serviços de jogo próprios, e todos os produtos promovidos têm de ter licença em Portugal.
- Landing pages devem apresentar informação sobre jogo responsável e nunca visar menores.
- A partir de 2026-11-19 os pedidos de certificação são feitos na conta Google Ads.
- Atualização com efeitos em 2026-09-14: boa saúde de políticas da conta; sem subdomínios gratuitos; domínio detido e controlado diretamente pelo anunciante; domínios sem relação com jogo são inelegíveis.
- Jogo é categoria sensível em publicidade personalizada; públicos definidos pelo anunciante não podem ser usados.
- O consentimento de utilizadores do EEE deve ser obtido, registado e revogável (EU user consent policy).
- Proibido cloaking e conteúdo diferente para a Google.

## Certificação para afiliados/agregadores («online gambling-promoting content») — análise de 2026-12-10

Texto da secção «Apply for certification to promote gambling» da política Gambling and games (versão inglesa, a única vinculativa):

> **Prerequisites and eligibility.** You must hold a valid local license for every region you intend to target and provide evidence of that licence. If the relationship of an advertiser to a licensee is unclear, advertisers must submit documentation which clearly describes the relationship between the advertising entity, the gambling entity, and the associated domain.
>
> **Destination site and app compliance.** Destination sites must prominently display an age warning, addiction resources, terms and conditions and a footer containing the licensee name, license number and a privacy policy identifying the data controller. […]
> Gambling-promoting content (Affiliates/Aggregators): If you are not required to hold a license yourself, you must link exclusively to fully licensed and authorized gambling entities in the targeted geographic region on the advertised domain. The site footer must feature a prominent statement confirming that all outbound links are exclusively to gambling entities licensed and authorized in the relevant geographic location.
>
> **How to apply.** […] If you want to target more than one country, you must submit a separate application form for each individual country. […] You must recertify in the event of any material change to the information you provided in your application.
>
> **Effect of the policy.** Certification is not available for sites hosted on free platforms, or those using a sub-domain whose root domain is a third party platform host or has no association with gambling. […] Submitting false information as part of your application […] will result in suspension.

Interpretação adotada (a confirmar com a Google ou com consultor — MANUAL REVIEW REQUIRED): um afiliado sem licença própria não tem «licensee name / license number» seus; o rodapé apresenta, por isso, a denominação e os números de licença SRIJ de **todas** as entidades licenciadas referidas no website. Nenhuma licença é atribuída ao editor.

### Matriz de requisitos de certificação

| # | Requisito | Implementação | Evidência | Ação pendente | Estado |
| --- | --- | --- | --- | --- | --- |
| C1 | Aviso de idade em destaque | Barra «18+» no topo de todas as páginas, antes do cabeçalho | `google-certification.spec.ts` — visível no ecrã inicial a 320 e 1440 px; `pages.spec.ts` em 19 páginas | — | PASS |
| C2 | Recursos de apoio à dependência em destaque | Linha 1414 na barra superior; painel no rodapé (1414, ICAD, autoexclusão SRIJ); `/jogo-responsavel` | Mesmos testes | — | PASS |
| C3 | Termos e condições | `/termos-e-condicoes`; ligação na linha inferior do rodapé e na coluna «Sobre e legal» | Teste de rodapé em todas as páginas do sitemap | Revisão jurídica do texto | PASS |
| C4 | Rodapé com nome do licenciado e n.º de licença | `components/layout/LicensedEntitiesNotice.tsx` — marca, domínio, entidade exploradora e todos os n.º de licença SRIJ (com estado), gerados a partir de `data/operators.ts` | Teste verifica entidade e cada n.º de licença em todas as páginas | Confirmar interpretação para afiliados | MANUAL REVIEW REQUIRED |
| C5 | Rodapé com política de privacidade que identifica o responsável pelo tratamento | Linha «Responsável pelo tratamento de dados» + ligação à política, em todas as páginas | Teste de rodapé | `DATA_CONTROLLER` por preencher — `validate:production` bloqueia | FAIL (bloqueante — dado do titular) |
| C6 | Ligações exclusivamente para entidades de jogo licenciadas no país visado | `lib/outbound-links.ts`: só entidades públicas (SRIJ, ICAD, CNPD, Diário da República) ou domínios `.pt` de operadores publicados com licença ativa; regra `outbound-links` em `validate:data`; a tabela das 19 marcas do registo apresenta domínios em texto, sem ligação | `google-certification.spec.ts` percorre todas as páginas do sitemap; `outbound-links.test.ts` (p. ex. Moosh, com exploração suspensa, é rejeitado) | — | PASS |
| C7 | Declaração em destaque no rodapé de que todas as ligações são para entidades licenciadas | Bloco com contorno dourado no rodapé: «Todas as ligações deste website para operadores de jogo encaminham exclusivamente para entidades licenciadas e autorizadas pelo SRIJ…» | Teste verifica visibilidade e texto em todas as páginas | — | PASS |
| C8 | Licença local própria ou documentação da relação anunciante ↔ entidade de jogo ↔ domínio | O editor não detém licença; não existem acordos | — | Preparar documentação (secção seguinte) e confirmar com jurista se a atividade exige licença/registo em Portugal | MANUAL REVIEW REQUIRED |
| C9 | Domínio próprio, não gratuito, relacionado com jogo | — | Domínio não definido; `validate:production` bloqueia `localhost` | Adquirir domínio | FAIL (bloqueante) |
| C10 | Um pedido por país | Apenas Portugal | — | Submeter só para Portugal | NOT APPLICABLE até ao pedido |
| C11 | Recertificar em caso de alteração material | Procedimento em DEPLOYMENT_CHECKLIST (secção E) | — | Cumprir após certificação | MANUAL REVIEW REQUIRED |
| C12 | Informação verdadeira no pedido | Nenhum dado inventado no website ou na documentação | `validate:production` | — | PASS |

### Documentação a preparar para o pedido (pelo titular)

1. Identificação do anunciante (deve coincidir com `/informacoes-legais` e com a verificação de anunciante da Google).
2. Prova de propriedade e controlo do domínio.
3. Declaração de que o editor não explora jogo nem detém ou controla qualquer operador.
4. Lista dos operadores promovidos com entidade, domínio e n.º de licença SRIJ (gerada a partir do rodapé / `docs/OPERATOR_VERIFICATION.md`).
5. Para cada relação de afiliação: contrato e descrição da relação entre anunciante, entidade de jogo e domínio (ver AFFILIATE_DISCLOSURE_REGISTER).
6. URLs finais das campanhas (páginas do domínio certificado, sem redirecionamentos).

São alterações materiais que exigem recertificação, entre outras: novo domínio, novo operador promovido, novo acordo de afiliação, alteração da identidade do editor ou perda/suspensão de licença de um operador promovido.

## Matriz geral (outras políticas)

| # | Requisito | Fonte | Implementação | Evidência | Ação pendente | Estado |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Site é agregador/afiliado informativo; não oferece jogo | 6018017 | Todo o site | Sem contas, apostas ou pagamentos; Informações legais | — | PASS |
| 2 | Não liga a serviços de jogo próprios | 6018017 | — | Editor sem operador próprio (declarar no pedido) | Titular confirmar por escrito | MANUAL REVIEW REQUIRED |
| 3 | Apenas operadores licenciados em Portugal | 6018017 | Dados validados contra registo SRIJ | Testes unitários | — | PASS |
| 4 | Informação de jogo responsável na landing page | 6018017 | Barra 18+/Linha 1414 em todas as páginas | Teste e2e em 19 páginas | — | PASS |
| 5 | Nunca visar menores | 6018017 | 18+ em todas as páginas; sem conteúdo infantil | Teste e2e; revisão manual | Configurar exclusões de idade nas campanhas | MANUAL REVIEW REQUIRED |
| 6 | Certificação obtida antes de anunciar | 6018017, 16114090 | `PAID_ADVERTISING_ENABLED` bloqueado sem `aprovada` | Teste «publicidade paga sem certificação aprovada é bloqueada» | Titular pedir certificação na conta Google Ads | FAIL (não solicitada) |
| 7 | Domínio próprio, controlado pelo anunciante, relacionado com jogo, sem subdomínio gratuito | 17199930 | `NEXT_PUBLIC_SITE_URL` | Domínio ainda não definido; `validate:production` falha | Titular adquirir domínio | FAIL (bloqueante) |
| 8 | Boa saúde de políticas da conta | 17199930 | Fora do website | — | Titular verificar | MANUAL REVIEW REQUIRED |
| 9 | Sem cloaking: mesmo conteúdo para Googlebot/AdsBot e utilizadores, com ou sem gclid | 15938075 | Páginas estáticas; sem deteção de agente | Teste e2e «sem cloaking» (3 user agents × com/sem gclid) | — | PASS |
| 10 | Sem redirecionamentos para outro domínio | 6368661 | Sem redirecionamentos; ligações externas explícitas | Teste e2e «200 sem redirecionamentos» em todas as páginas do sitemap | — | PASS |
| 11 | Destino rastreável pelo AdsBot | 6368661 | robots.txt `Allow: /` | Teste e2e robots; AdsBot devolve 200 no teste de cloaking | — | PASS |
| 12 | Destino funcional em dispositivos comuns | 6368661 | Layout responsivo | Teste e2e sem deslocamento horizontal 320–1440 px | Testar em dispositivos reais | PASS |
| 13 | Conteúdo original e com valor | 6368661 | 8 fichas, 12 guias, comparador | `validate:data` (conteúdo único, mínimo de palavras) | 9 guias abaixo de 400 palavras — aprofundar | MANUAL REVIEW REQUIRED |
| 14 | Não ser concebido apenas para enviar utilizadores para outro site | 6368661 | Sem ligações comerciais; conteúdo editorial | Inspeção | — | PASS |
| 15 | Mensagens de «não presta serviços» | 6368661 | O site declara não explorar jogo (exigido para clareza legal) | Texto em Informações legais | Confirmar que não é interpretado como «destino sem serviço» | MANUAL REVIEW REQUIRED |
| 16 | Consentimento UE registado e revogável | User consent policy | Banner, preferências, cookie com data/hora, ligação permanente no rodapé | Testes e2e de consentimento | — | PASS |
| 17 | Sem públicos personalizados com dados de jogo | 16701250 | Nenhuma ferramenta de publicidade instalada | Teste «nenhum pedido a terceiros» | Configurar campanhas em conformidade | NOT APPLICABLE (sem publicidade ativa) |
| 18 | Não publicar ID de cliente Google Ads, perfil de pagamento ou IDs de rastreamento | Brief | Nenhum ID no código | `grep` no repositório; CSP bloqueia scripts externos | — | PASS |
| 19 | Não exibir selo ou alegação de certificação | Brief | Sem selo | Informações legais declara ausência de certificação | — | PASS |
