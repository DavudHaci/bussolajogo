# Inventário de tratamento de dados

Responsável pelo tratamento: **por confirmar** (`DATA_CONTROLLER`). Revisão: 2026-12-09.

## Tratamentos

| Tratamento | Dados | Finalidade | Fundamento | Conservação | Destinatários | Transferências | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Registos técnicos do servidor | IP, data/hora, URL, user agent | Funcionamento e segurança | Art. 6.º(1)(f) RGPD | Por confirmar (`SERVER_LOG_RETENTION`) | Alojamento (por confirmar) | Por confirmar | MANUAL REVIEW REQUIRED |
| Cookie de consentimento | Escolhas, versão, data/hora | Respeitar e demonstrar consentimento | Art. 6.º(1)(c) e 7.º(1) RGPD | 180 dias, no dispositivo | Nenhum | Nenhuma | PASS |
| Email recebido | Endereço, nome, mensagem | Responder; exercício de direitos | Art. 6.º(1)(f)/(c) | Por confirmar (`CONTACT_DATA_RETENTION`) | Fornecedor de email (por confirmar) | Por confirmar | MANUAL REVIEW REQUIRED |

Não existem: formulários, contas, newsletter, análise de audiência, publicidade, píxeis, mapas, vídeos incorporados, tipos de letra externos, CDN de terceiros declarada no código.

## Cookies e armazenamento local

| Nome | Tipo | Primeira/terceira parte | Duração | Consentimento |
| --- | --- | --- | --- | --- |
| `consentimento_cookies` | Cookie | Primeira | 180 dias | Isento (estritamente necessário) |

`localStorage` e `sessionStorage` não são usados (teste e2e verifica `localStorage.length === 0`).

Evidência: `tests/e2e/privacy.spec.ts` — sem cookies antes da escolha; apenas este cookie após rejeitar; nenhum pedido a outra origem em 19 páginas, antes e depois de aceitar.

## Subcontratantes

| Fornecedor | Serviço | Localização | DPA | Estado |
| --- | --- | --- | --- | --- |
| Por confirmar | Alojamento | Por confirmar | Por confirmar | FAIL (bloqueante) |
| Por confirmar | Email | Por confirmar | Por confirmar | FAIL (bloqueante se for publicado email) |

## Alterações

Qualquer novo fornecedor ou script exige: atualização deste inventário, de `data/cookies.ts`, da CSP (`next.config.ts`), das políticas de privacidade e de cookies, e incremento de `CONSENT_VERSION`.
