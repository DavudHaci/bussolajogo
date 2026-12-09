# Matriz de conformidade — Google Ads

Este website **não tem certificação Google** e não a reivindica. Nada neste documento garante aprovação; a decisão é exclusiva da Google. Estado da certificação em `config/site.ts`: `desconhecido`. Publicidade paga: desativada.

## Fontes consultadas

| Política | URL | Data | Estado |
| --- | --- | --- | --- |
| Gambling and games | https://support.google.com/adspolicy/answer/6018017 | 2026-12-09 | Lida |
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

## Matriz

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
