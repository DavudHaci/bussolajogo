# Lista de publicação

## A. Bloqueantes (titular)

- [ ] Nome definitivo; `WEBSITE_NAME_IS_PROVISIONAL: false`; `npm run brand:generate`
- [ ] Domínio próprio relacionado com jogo (não subdomínio gratuito); DNS configurado
- [ ] Todos os `REQUIRED_PUBLISHER_FIELDS` preenchidos com dados reais em `config/site.ts`
- [ ] Email de contacto efetivamente monitorizado
- [ ] Fornecedor de alojamento, contrato e DPA; prazos de conservação; transferências internacionais
- [ ] Relações comerciais: confirmação escrita; `AFFILIATE_RELATIONSHIPS` e estados dos operadores atualizados
- [ ] Revisão jurídica (ver PRE_LAUNCH_AUDIT, secção «Revisão jurídica»)

## B. Compilação

```bash
npm ci
npm run typecheck
npm run lint
npm test
NEXT_PUBLIC_SITE_URL=https://<domínio> npm run build:production   # inclui validate:production
npx playwright install chromium && npm run test:e2e
```

`validate:production` tem de terminar sem erros. Não contornar a validação.

## C. Alojamento

- [ ] Node.js ≥ 20.9 (ou plataforma compatível com Next.js 16)
- [ ] Variável `NEXT_PUBLIC_SITE_URL` definida no ambiente de compilação
- [ ] HTTPS obrigatório; redirecionamento http→https e apex↔www configurados **na plataforma** (o único redirecionamento admissível; o destino tem de ser o mesmo domínio)
- [ ] Cabeçalhos de segurança presentes em produção (`curl -I https://<domínio>/`): CSP, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy
- [ ] Registos do servidor configurados com o prazo declarado na política de privacidade
- [ ] Sem scripts injetados pela plataforma (analytics, «speed insights», etc.) — violariam a CSP e a política de cookies
- [ ] Website acessível a partir de Portugal

## D. Após publicação

- [ ] Abrir todas as páginas do sitemap em produção
- [ ] Verificar `robots.txt` e `sitemap.xml` com o domínio correto
- [ ] Inspecionar com user agent AdsBot-Google (Chrome DevTools → Network conditions) — conteúdo idêntico
- [ ] Executar Lighthouse e registar resultados **reais** em PRE_LAUNCH_AUDIT
- [ ] Testar em iOS Safari e Android Chrome reais
- [ ] Google Search Console: verificar propriedade do domínio
- [ ] Só depois: pedido de certificação Google na conta Google Ads (se aplicável)

## E. Manutenção

- [ ] Depois de certificado pela Google: recertificar perante qualquer alteração material (novo domínio, novo operador promovido, novo acordo de afiliação, alteração do editor, operador promovido com licença suspensa ou revogada)
- [ ] Se um operador perder a licença ativa: retirar a ficha (`publicationStatus: "retirado"`) — a lista de ligações autorizadas e o rodapé atualizam-se automaticamente
- [ ] Reverificação mensal do registo do SRIJ (OPERATOR_VERIFICATION)
- [ ] `npm audit` e atualização de dependências mensal
- [ ] Rever políticas Google e regulamentação a cada trimestre
