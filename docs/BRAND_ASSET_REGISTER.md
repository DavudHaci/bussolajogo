# Registo de ativos de marca

## Ativos próprios (originais)

Gerados por `scripts/generate-brand-assets.ts` a partir de `lib/brand.ts` (símbolo de losango com agulha de bússola e marca nominativa). Não derivam de logótipos de terceiros.

| Ficheiro | Formato | Uso | Origem | Estado |
| --- | --- | --- | --- | --- |
| `public/brand/logo.svg` | SVG | Logótipo principal | Gerado | Provisório (nome provisório) |
| `public/brand/logo-dark.svg` | SVG | Fundos escuros | Gerado | Provisório |
| `public/brand/logo-light.svg` | SVG | Fundos claros | Gerado | Provisório |
| `public/brand/favicon.svg`, `public/favicon.svg` | SVG | Favicon | Gerado | Provisório |
| `app/favicon.ico` | ICO (16/32/48) | Favicon legado | Gerado | Provisório |
| `public/apple-touch-icon.png` | PNG 180×180 | iOS | Gerado | Provisório |
| `public/brand/icon-512.png` | PNG 512×512 | Logótipo no JSON-LD | Gerado | Provisório |
| `public/brand/og-image.png` | PNG 1200×630 | Open Graph | Gerado | Provisório |

**Ação pendente:** pesquisa de anterioridade de marca para o nome definitivo (INPI / EUIPO) — MANUAL REVIEW REQUIRED. Após definir o nome, executar `npm run brand:generate`.

Tipos de letra: Manrope e Sora (SIL Open Font License), servidos a partir do próprio domínio via `next/font`.

Ícones: lucide-react (licença ISC).

## Ativos de operadores

Nenhum logótipo de operador está incluído. Todos os operadores são apresentados com o nome em texto.

| Operador | Logótipo | Fonte | Autorização | Data | Estado |
| --- | --- | --- | --- | --- | --- |
| 888 | — | — | não solicitada | — | Texto |
| Bacanaplay | — | — | não solicitada | — | Texto |
| Betclic | — | — | não solicitada | — | Texto |
| Bwin | — | — | não solicitada | — | Texto |
| ESCOnline | — | — | não solicitada | — | Texto |
| GoldenPark | — | — | não solicitada | — | Texto |
| Luckia | — | — | não solicitada | — | Texto |
| Nossa Aposta | — | — | não solicitada | — | Texto |

Para incluir um logótipo: obter autorização escrita ou kit de afiliado autorizado; guardar a prova fora do repositório; registar aqui fonte, data e âmbito; preencher `approvedLogoPath`, `logoSource` e `logoPermissionStatus`. Nunca recriar, redesenhar ou copiar logótipos de sites de terceiros.
