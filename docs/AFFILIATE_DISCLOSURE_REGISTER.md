# Registo de relações comerciais

## Estado atual (2026-12-09)

- **Nenhuma relação comercial confirmada.** `AFFILIATE_RELATIONSHIPS = []`.
- `AFFILIATE_RELATIONSHIPS_CONFIRMED_BY_OWNER = false`: o titular ainda não confirmou por escrito a inexistência de acordos.
- Todos os operadores têm `commercialRelationshipStatus: "nao-confirmado"`, apresentado publicamente como tal.
- Nenhuma página contém ligações comerciais, `rel="sponsored"`, parâmetros de afiliação ou URLs de rastreamento.

## Ligações de acompanhamento (UTM) — não comerciais

Desde 2026-12-11, as ligações para os operadores usam URLs com parâmetros UTM fornecidos pelo titular (`outboundTrackingUrl` em `data/operators.ts`). Apontam diretamente para o domínio licenciado (regra Zod), são únicas por operador (`utm_content`, `utm_id`) e **não são ligações de afiliação**: sem `rel="sponsored"`, sem comissões, estado comercial inalterado («não confirmado»). Se algum `utm_id` corresponder a um acordo comercial com o operador, tem de ser registado como relação de afiliação abaixo.

| Operador | utm_content | utm_id |
| --- | --- | --- |
| 888 | listing_888_01 | 888PT_A7K92F |
| Bacanaplay | listing_bacana_02 | BCPT_M4X81R |
| Betclic | listing_betclic_03 | BTPT_H9V62D |
| Bwin | listing_bwin_04 | BWPT_R3N85K |
| ESCOnline | listing_esc_05 | ESCPT_T8L41W |
| GoldenPark | listing_goldenpark_06 | GPPT_C6P93Y |
| Luckia | listing_luckia_07 | LKPT_Z2F74M |
| Nossa Aposta | listing_nossa_08 | NAPT_Q5J86S |

Parâmetros comuns: `utm_source=pt_guide`, `utm_medium=referral`, `utm_campaign=pt_casino_dec2026`.

## Registo

| Operador | Programa | Acordo verificado em | Modelo de remuneração | Influencia ordenação? | Ligação autorizada | Estado |
| --- | --- | --- | --- | --- | --- | --- |
| — | — | — | — | — | — | Sem registos |

## Regras

1. Registar apenas acordos efetivamente assinados; guardar o contrato fora do repositório.
2. Cada relação: entrada em `config/site.ts` → `AFFILIATE_RELATIONSHIPS` + `commercialRelationshipStatus: "afiliado-ativo"` no operador + `authorisedAffiliateUrl` no domínio `.pt` licenciado. A validação Zod e `validate:data` rejeitam combinações inconsistentes.
3. O destino final da ligação (após redirecionamentos do programa) tem de ser verificado manualmente: tem de terminar no domínio licenciado. Redirecionamentos para outro domínio violam a política de destino da Google.
4. Ligações comerciais usam `rel="sponsored noopener noreferrer"` (componente `ExternalLink` com `sponsored`) e são identificadas visualmente.
5. A ordem predefinida é alfabética e não depende de relações comerciais. Se isso mudar, `influencesOrdering: true` e divulgação explícita em `/transparencia-comercial`.
6. Sem ID de afiliado, IDs de campanha ou URLs de rastreamento inventados.
7. Antes de publicar, `validate:production` exige que cada operador publicado tenha estado confirmado (`sem-relacao-comercial` com confirmação do titular, ou relação registada).
