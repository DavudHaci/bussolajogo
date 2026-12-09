# Bússola Jogo (nome provisório)

Guia editorial em português de Portugal sobre operadores de jogos e apostas online licenciados pelo SRIJ. O website não explora jogo, não aceita apostas nem pagamentos e não contém, nesta versão, ligações comerciais.

> **Estado:** engenharia concluída e testada; **publicação bloqueada** até o titular fornecer a identidade do editor, o domínio, o alojamento e a confirmação das relações comerciais. Ver [`docs/PRE_LAUNCH_AUDIT.md`](docs/PRE_LAUNCH_AUDIT.md).

## Stack

- Next.js 16 (App Router, geração estática), React 19, TypeScript estrito
- Tailwind CSS 4 (tokens em `app/globals.css`)
- Zod 4 para validação dos dados de operadores
- Vitest (unitários) e Playwright + axe-core (end-to-end, acessibilidade, responsividade)
- Sem scripts, tipos de letra, imagens ou serviços de terceiros em tempo de execução

## Requisitos

Node.js ≥ 20.9 (testado com 24.15.0).

## Comandos

| Comando | Função |
| --- | --- |
| `npm install` | Instalar dependências |
| `npm run dev` | Servidor de desenvolvimento (http://localhost:3000) |
| `npm run typecheck` | Verificação de tipos |
| `npm run lint` | ESLint |
| `npm test` | Testes unitários (Vitest) |
| `npm run validate:data` | Validação de dados, conteúdo pt-PT e código-fonte |
| `npm run validate:production` | Validação de prontidão para publicação (falha enquanto houver dados por confirmar) |
| `npm run build` | Compilação de produção |
| `npm run build:production` | `validate:production` seguido de `build` — usar no pipeline de publicação |
| `npx playwright install chromium` | Instalar o navegador de testes (uma vez) |
| `npm run test:e2e` | Testes end-to-end contra a compilação de produção (executar `npm run build` antes) |
| `npm run check` | typecheck + lint + test + validate:data + build |
| `npm run brand:generate` | Regenerar logótipos, favicons e imagem OG a partir de `lib/brand.ts` |

## Estrutura

```
app/                  Páginas (App Router), sitemap, robots, erros
components/           Componentes (layout, consentimento, operadores, legal)
config/site.ts        Configuração do editor — campos null = por confirmar
config/official-resources.ts  Fontes oficiais (SRIJ, ICAD, CNPD, legislação)
data/operators.ts     Registos de operadores (validados por Zod)
data/srij-register-snapshot.ts  Instantâneo do registo do SRIJ
data/guides.ts        12 guias editoriais
data/cookies.ts       Inventário de cookies e categorias de consentimento
lib/schemas/operator.ts  Esquema e regras de negócio dos operadores
lib/production-checks.ts  Regras de validação (usadas pelo script e pelos testes)
scripts/              Geração de marca e validação de produção
tests/unit, tests/e2e Testes
docs/                 Documentação de conformidade e operação
```

## Princípios de dados

- Nenhum dado de operador é apresentado sem fonte. Valores não verificados usam `{ status: "nao-confirmado" }` e aparecem como «Não confirmado».
- Categorias autorizadas têm de corresponder a licenças **ativas** (regra Zod).
- Ligação comercial só é aceite com estado `afiliado-ativo`, relação registada em `AFFILIATE_RELATIONSHIPS` e destino no domínio `.pt` licenciado.
- Logótipo de operador só com autorização documentada; caso contrário é apresentado o nome em texto.
- Sem pontuações, estrelas, testemunhos, bónus ou dados estruturados Review/AggregateRating.

## Documentação

| Documento | Conteúdo |
| --- | --- |
| [PROJECT_CONFIGURATION](docs/PROJECT_CONFIGURATION.md) | Campos de configuração e como preenchê-los |
| [PORTUGAL_REGULATORY_RESEARCH](docs/PORTUGAL_REGULATORY_RESEARCH.md) | Investigação regulamentar efetivamente realizada |
| [SRIJ_COMPLIANCE](docs/SRIJ_COMPLIANCE.md) | Matriz de requisitos legais portugueses |
| [GOOGLE_ADS_COMPLIANCE](docs/GOOGLE_ADS_COMPLIANCE.md) | Matriz de requisitos Google Ads |
| [OPERATOR_VERIFICATION](docs/OPERATOR_VERIFICATION.md) | Procedimento e registo de verificação de operadores |
| [BRAND_ASSET_REGISTER](docs/BRAND_ASSET_REGISTER.md) | Ativos de marca próprios e de terceiros |
| [AFFILIATE_DISCLOSURE_REGISTER](docs/AFFILIATE_DISCLOSURE_REGISTER.md) | Registo de relações comerciais |
| [DATA_PROCESSING_INVENTORY](docs/DATA_PROCESSING_INVENTORY.md) | Tratamentos de dados, cookies e subcontratantes |
| [DEPLOYMENT_CHECKLIST](docs/DEPLOYMENT_CHECKLIST.md) | Passos de publicação |
| [PRE_LAUNCH_AUDIT](docs/PRE_LAUNCH_AUDIT.md) | Auditoria pré-lançamento e lista de verificação manual |

O código-fonte não constitui aconselhamento jurídico. A conformidade final exige revisão por profissional qualificado em direito português do jogo e da proteção de dados.
