# Auditoria pré-lançamento

Data: 2026-12-09. Executada sobre a compilação de produção local (Next.js 16.5.1, Node 24.15.0, macOS).

**Conclusão: engenharia pronta; publicação NÃO autorizada.** `validate:production` termina com 24 erros, todos dependentes de informação do titular (identidade, domínio, alojamento, conservação de dados, relações comerciais). Nenhum foi preenchido com dados presumidos.

## 1. Verificações automatizadas executadas

| Verificação | Comando | Resultado |
| --- | --- | --- |
| Auditoria de dependências | `npm audit` | 0 vulnerabilidades |
| Tipos | `npm run typecheck` | Sem erros |
| Lint | `npm run lint` | Sem erros nem avisos |
| Testes unitários | `npm test` | 34/34 aprovados (atualizado 2026-12-10) |
| Validação de dados | `npm run validate:data` | 0 erros, 9 avisos (guias com menos de 400 palavras) |
| Compilação | `npm run build` | 45 rotas geradas (44 estáticas + `/comparar` dinâmica) |
| End-to-end | `npm run test:e2e` | 41/41 aprovados (atualizado 2026-12-10, inclui requisitos de certificação Google para afiliados) |
| Validação de produção | `npm run validate:production` | **FAIL** — 24 erros (esperado; ver secção 3) |

### Cobertura end-to-end

- Todas as páginas do sitemap: HTTP 200 sem redirecionamentos; todas as ligações internas: 200.
- axe-core (WCAG 2.0/2.1 A e AA + best practices) em 19 páginas: 0 violações, incluindo contraste.
- Sem deslocamento horizontal em 9 larguras (320–1440 px) × 19 páginas.
- Sem cookies nem `localStorage` antes do consentimento; rejeitar grava só o cookie necessário; preferências desligadas por defeito; revogação no rodapé.
- Zero pedidos a outras origens, antes e depois de aceitar cookies.
- Sem cloaking: `main` idêntico para Chrome, Googlebot e AdsBot, com e sem `gclid`.
- Cabeçalhos de segurança; robots/sitemap; JSON-LD limitado a Organization/WebSite/Article/BreadcrumbList.
- Filtros, ordenação, seleção para comparação (máx. 4), menu móvel, «Não confirmado» nas fichas.
- Certificação Google (afiliados/agregadores): todas as ligações externas de todas as páginas são para entidades públicas ou operadores com licença ativa; rodapé com declaração de ligações, entidades e n.º de licença, responsável pelo tratamento e termos em todas as páginas; aviso 18+ e Linha 1414 visíveis no ecrã inicial.

### Não executado

- **Lighthouse:** não executado. Não são reportadas pontuações.
- Leitores de ecrã reais (VoiceOver, NVDA) e dispositivos móveis reais.
- Testes em Firefox e Safari (apenas Chromium).

## 2. Decisões de implementação

| Decisão | Justificação |
| --- | --- |
| Sem modal de verificação de idade | Não verifica idade de facto; barra 18+ permanente em todas as páginas e conteúdo não dirigido a menores. Rever com jurista |
| Sem análise de audiência | Evita tratamento de dados e consentimento adicional |
| CSP com `'unsafe-inline'` em script/style | Necessário para scripts inline do Next.js em geração estática; sem origens externas. Alternativa com nonce exige renderização dinâmica — MANUAL REVIEW REQUIRED |
| Sem formulário de contacto | Não existe backend; apenas `mailto` quando houver email |
| 8 operadores | Selecionados do registo; sem fabricar operadores |
| Sem logótipos de operadores | Sem autorização documentada |
| Guias entre 217 e 541 palavras | Conteúdo original; 9 guias abaixo do recomendado — aprofundar antes de campanhas |

## 3. Bloqueantes (validate:production)

| Grupo | Itens |
| --- | --- |
| Identidade do editor | 13 campos em `config/site.ts` |
| Nome | Nome provisório |
| Domínio | `localhost`, sem https |
| Relações comerciais | 8 operadores com estado «não confirmado» |

## 4. Revisão jurídica necessária

- [ ] Aplicabilidade do art. 21.º do Código da Publicidade e regras do SRIJ a sites de afiliação
- [ ] Regulamentos do SRIJ (não lidos) — em especial publicidade e afiliados
- [ ] Necessidade de registo/licença para atividade de afiliação
- [ ] Identificação obrigatória do prestador (NIF, registo comercial)
- [ ] Política de privacidade e cookies face às orientações da CNPD e à Lei n.º 41/2004
- [ ] Termos e condições (lei aplicável, limitação de responsabilidade)
- [ ] Ausência de modal de idade

## 5. Lista de verificação manual

### Conteúdo
- [ ] Ler todas as páginas em pt-PT por revisor nativo
- [ ] Confirmar no registo do SRIJ os dados das 8 fichas na data de publicação
- [ ] Verificar campos operacionais dos operadores antes de os passar a «verificado»
- [ ] Confirmar que nenhuma página sugere ganhos, sucesso social ou urgência
- [ ] Confirmar contactos da Linha 1414, SRIJ e ICAD na data de publicação

### Acessibilidade
- [ ] Navegação completa por teclado (menu, filtros, comparador, diálogo de cookies)
- [ ] VoiceOver (iOS/macOS) e NVDA (Windows)
- [ ] Zoom de texto a 200 %
- [ ] `prefers-reduced-motion`

### Privacidade
- [ ] Inspecionar cookies em produção (DevTools → Application) antes e depois de cada escolha
- [ ] Confirmar que a plataforma de alojamento não injeta scripts

### Google Ads (se aplicável)
- [ ] Certificação pedida na conta Google Ads e aprovada antes de `PAID_ADVERTISING_ENABLED: true`
- [ ] Campanhas sem públicos personalizados com dados de jogo; exclusão de menores
- [ ] URL final = página no domínio, sem redirecionamentos
- [ ] Consultar o troubleshooter de certificação (2893932) — não revisto
