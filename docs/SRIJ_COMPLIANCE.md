# Matriz de conformidade — enquadramento português

Estado: **PASS** (implementado, com evidência), **FAIL**, **MANUAL REVIEW REQUIRED**, **NOT APPLICABLE**. Nenhum PASS sem evidência verificável. Este documento não constitui parecer jurídico.

Data de verificação de todos os itens: 2026-12-09.

| # | Requisito | Fonte | Implementação | Evidência | Ação pendente | Estado |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Apresentar apenas operadores licenciados pelo SRIJ | Registo SRIJ | `data/operators.ts`, `data/srij-register-snapshot.ts` | Teste unitário «não fabrica operadores»; `validate:data` regra `operator-in-register` | Reverificação mensal | PASS |
| 2 | Categorias apresentadas correspondem a licenças ativas | Registo SRIJ | `superRefine` em `lib/schemas/operator.ts` | Testes «as categorias apresentadas correspondem a licenças ativas», «rejeita categoria sem licença ativa» | — | PASS |
| 3 | Licenças suspensas identificadas e não contabilizadas como categoria | Registo SRIJ | Luckia 014, Nossa Aposta 012; página Apostas desportivas | Dados com `status: "suspensa-a-pedido-da-entidade"`; filtro «Apostas desportivas» devolve 4 operadores (teste e2e) | — | PASS |
| 4 | Data de verificação real em cada operador | Brief | `licenceVerificationDate`, componente `LicenceVerificationDate` | Todos os registos 2026-12-09 = data da consulta | Atualizar a cada verificação | PASS |
| 5 | Bloquear publicação com verificação desatualizada (> 35 dias) | Política interna | `checkProduction` | Teste «bloqueia verificações desatualizadas» | — | PASS |
| 6 | Proibição de jogo a menores; conteúdo 18+ | RJO art. 6.º; CP art. 21.º | Barra 18+ em todas as páginas, `AgeBadge`, termos | Teste e2e «aviso de jogo responsável e restrição 18+ visíveis» | — | PASS |
| 7 | Não dirigir conteúdo a menores | CP art. 21.º | Linguagem, ausência de personagens/elementos infantis | Revisão manual das páginas | Revisão por jurista | MANUAL REVIEW REQUIRED |
| 8 | Publicidade socialmente responsável: sem apelo a ganhos fáceis, sucesso social ou jogo excessivo | CP art. 21.º | Sem bónus, ganhos, pontuações ou CTA de registo | Teste e2e «nunca classificações» (sem bónus/promoções nas fichas); `politica-editorial` | Confirmar aplicabilidade a afiliados | MANUAL REVIEW REQUIRED |
| 9 | Informação sobre jogo responsável e apoio | SRIJ — apoio ao jogador | `/jogo-responsavel`, `ResponsibleGamblingPanel`, rodapé | Linha 1414 com horário e email verificados; testes e2e | — | PASS |
| 10 | Linha 1414 não apresentada como canal de autoexclusão ou reclamação | SRIJ | `/autoexclusao`, `/contactos` | Texto das páginas | — | PASS |
| 11 | Informação correta sobre autoexclusão | RJO art. 39.º; SRIJ | `/autoexclusao`, guia | Mínimo 3 meses/indeterminado; cessação 1 mês; link para plataforma oficial | — | PASS |
| 12 | Aviso sobre jogo ilegal e como confirmar domínio | SRIJ — jogo ilegal | Guia «operador autorizado ou ilegal», fichas | Domínio licenciado em destaque em cada ficha | — | PASS |
| 13 | O website não é operador nem oficial | Brief; Google | Rodapé, Informações legais, Termos, Sobre nós | Texto das páginas | — | PASS |
| 14 | Sem publicidade a operadores não licenciados | CP art. 21.º; RJO | Apenas domínios do registo; ligações só ao domínio `.pt` | Teste e2e de ligações externas; regra Zod de domínio | — | PASS |
| 15 | Promoções/bónus não publicados por defeito | Brief | Esquema sem campo de bónus | Teste e2e (fichas sem «bónus/promoç») | — | PASS |
| 16 | Divulgação de relações comerciais | Brief; boas práticas | `CommercialDisclosure`, `/transparencia-comercial` | Estado «não confirmado» visível; validação de produção bloqueia | Titular confirmar relações | FAIL (bloqueante — dados do titular em falta) |
| 17 | Identificação do editor | Regras de identificação do prestador | `/informacoes-legais` | Campos null mostrados como «Informação por confirmar»; `validate:production` falha | Titular fornecer dados | FAIL (bloqueante) |
| 18 | Regras de publicidade específicas do SRIJ para afiliados | Regulamentos SRIJ | — | Regulamentos não lidos | Jurista rever regulamentos SRIJ | MANUAL REVIEW REQUIRED |
| 19 | Uso de logótipos de operadores apenas com autorização | Propriedade intelectual; brief | `OperatorLogo` com fallback de texto; regra Zod | Teste «rejeita logótipo sem autorização»; nenhum logótipo de terceiros no repositório | — | PASS |
| 20 | Datas de termo de licença não inventadas | Brief | `licenceExpiryDateIfVerified: null` | Registo não publica termo | — | PASS |
| 21 | Atividade de afiliação em Portugal sujeita a registo/licença própria | — | — | Não investigado | Jurista confirmar | MANUAL REVIEW REQUIRED |
| 22 | Avaliações, classificações e testemunhos | Brief | Inexistentes | Teste unitário e e2e de JSON-LD; `checkSourceText` | — | PASS |
