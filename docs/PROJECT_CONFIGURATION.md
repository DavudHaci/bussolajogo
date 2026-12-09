# Configuração do projeto

Toda a informação do editor está em `config/site.ts`. Campos com valor `null` aparecem no website como «Informação por confirmar» e bloqueiam `npm run validate:production`. **Nunca preencher com dados presumidos, fictícios ou de exemplo.**

## Variáveis de ambiente

| Variável | Obrigatória em produção | Descrição |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Sim | URL público em https, sem barra final (p. ex. o domínio definitivo). Usado em canonical, sitemap, Open Graph e JSON-LD. Lido em tempo de compilação. |

Não existem chaves de API, segredos ou identificadores de rastreamento no projeto. Não acrescentar IDs de Google Ads, de conversão ou de afiliação ao repositório.

## Campos de `siteConfig`

| Campo | Estado atual | Quem fornece | Notas |
| --- | --- | --- | --- |
| `WEBSITE_NAME` | «Bússola Jogo» (provisório) | Titular | Alterar e definir `WEBSITE_NAME_IS_PROVISIONAL: false`; depois `npm run brand:generate` |
| `WEBSITE_DOMAIN` | `http://localhost:3000` | Titular | Via `NEXT_PUBLIC_SITE_URL`. Google exige domínio próprio, controlado pelo anunciante e relacionado com o jogo; não usar subdomínios gratuitos |
| `PUBLISHER_LEGAL_NAME` | null | Titular | Nome ou denominação social exatos |
| `PUBLISHER_LEGAL_STATUS` | null | Titular | `pessoa-singular`, `empresario-em-nome-individual`, `sociedade-comercial`, `outra` |
| `COUNTRY_OF_ESTABLISHMENT` | null | Titular | |
| `PUBLISHER_ADDRESS` | null | Titular | Morada efetiva |
| `BUSINESS_REGISTRATION_NUMBER_IF_APPLICABLE` | null | Titular | Só mostrado se preenchido |
| `TAX_IDENTIFICATION_NUMBER_IF_LEGALLY_REQUIRED` | null | Titular / jurista | Publicar apenas se legalmente exigível |
| `PUBLICATION_RESPONSIBLE_PERSON` | null | Titular | |
| `DATA_CONTROLLER` | null | Titular | Responsável pelo tratamento (RGPD) |
| `CONTACT_EMAIL` | null | Titular | Endereço efetivamente monitorizado. Sem email não é mostrado contacto |
| `CONTACT_DATA_RETENTION` | null | Responsável pelo tratamento | Prazo real de conservação de emails |
| `SERVER_LOG_RETENTION` | null | Fornecedor de alojamento | Prazo de conservação de registos técnicos |
| `INTERNATIONAL_TRANSFERS` | null | Responsável / alojamento | País de tratamento e garantias do capítulo V do RGPD |
| `HOSTING_PROVIDER`, `_ADDRESS`, `_CONTACT` | null | Titular | Dados do contrato de alojamento |
| `AFFILIATE_RELATIONSHIPS` | `[]` | Titular | Só acordos assinados. Ver AFFILIATE_DISCLOSURE_REGISTER |
| `AFFILIATE_RELATIONSHIPS_CONFIRMED_BY_OWNER` | false | Titular | `true` só após confirmação escrita de que não há outros acordos |
| `GOOGLE_GAMBLING_CERTIFICATION_STATUS` | `desconhecido` | Titular | Uso interno; nunca apresentado como selo |
| `PAID_ADVERTISING_ENABLED` | false | Titular | A validação falha se `true` sem certificação `aprovada` |
| `CONTENT_VERIFICATION_DATE` | 2026-12-09 | Equipa editorial | Data real da última consulta ao registo do SRIJ. Atualizar manualmente; a validação de produção falha após 35 dias |

## Operadores

Editar `data/operators.ts`. Cada alteração tem de:

1. ser verificada no registo do SRIJ na data indicada em `licenceVerificationDate`;
2. atualizar `editorialReviewDate`;
3. passar `npm run validate:data` e `npm test`.

Para mudar a relação comercial de um operador, alterar `commercialRelationshipStatus` **e** registar a relação em `AFFILIATE_RELATIONSHIPS` (a validação cruza ambos).

## Logótipos de operadores

Colocar ficheiros autorizados em `public/images/operators/`, definir `approvedLogoPath`, `logoSource` e `logoPermissionStatus` (`autorizada-por-escrito` ou `kit-de-afiliado-autorizado`) e registar em BRAND_ASSET_REGISTER. Sem autorização, é apresentado o nome em texto.

## Introduzir serviços de terceiros (análise, publicidade)

Atualmente proibido por desenho. Se for decidido introduzir:

1. atualizar `data/cookies.ts` (inventário e `activeServices`) e incrementar `CONSENT_VERSION`;
2. carregar o script apenas quando `hasConsent(state, categoria)` for verdadeiro;
3. atualizar a CSP em `next.config.ts`;
4. atualizar política de privacidade, política de cookies e DATA_PROCESSING_INVENTORY;
5. ajustar os testes `tests/e2e/privacy.spec.ts` que hoje exigem zero pedidos a terceiros;
6. em publicidade, respeitar a política de anúncios personalizados da Google (jogo é categoria sensível).
