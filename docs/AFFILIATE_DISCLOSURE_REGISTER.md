# Registo de relações comerciais

## Estado atual (2026-12-09)

- **Nenhuma relação comercial confirmada.** `AFFILIATE_RELATIONSHIPS = []`.
- `AFFILIATE_RELATIONSHIPS_CONFIRMED_BY_OWNER = false`: o titular ainda não confirmou por escrito a inexistência de acordos.
- Todos os operadores têm `commercialRelationshipStatus: "nao-confirmado"`, apresentado publicamente como tal.
- Nenhuma página contém ligações comerciais, `rel="sponsored"`, parâmetros de afiliação ou URLs de rastreamento.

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
