# Status de execução — Preciso de um Técnico

Checkpoint de reconciliação: 29/11/2026. Fonte primária: este repositório; manter este documento incrementalmente atualizado em cada rodada, pausa ou mudança de responsável. Não substituir o histórico de `roadmap.md` nem a especificação E360 da PR #9.

## Identidade e decisão vigente

- Projeto pioneiro e independente: **Preciso de um Técnico**, `hrq16000/precisodeumtecnico_2026`, branch conectada `main`, domínio canônico observado https://precisodeumtecnico.com.
- Editor Lovable: https://lovable.dev/projects/2b500118-071b-4717-8af5-0a679643d5ee (README e registro da PR #9).
- GitHub + Lovable exclusivamente. **Vercel proibido**, inclusive build, preview, publicação, DNS e gates. Não criar novo projeto, não reativar fila/Max Mode, não usar outro repositório. Lovable Cloud atual preservado; não há Supabase dedicado próprio, não usar banco de Encontre um Técnico, não migrar para Neon ou alterar dados/segredos neste escopo. Qualquer referência anterior conflitante é histórica.
- Não misturar regras, código, banco ou infraestrutura do Encontre um Técnico ou de outro produto.

## Feito / confirmado

- HEAD consultado da main: [fb57681a9103fc977a57b6834cb1a0efae899621](https://github.com/hrq16000/precisodeumtecnico_2026/commit/fb57681a9103fc977a57b6834cb1a0efae899621), autor `lovable-dev[bot]`; comparação com `86a8364`: 1 commit à frente, alteração apenas em roadmap.md.
- `roadmap.md` da main registra motion com reduced-motion, alinhamento dos artefatos TanStack/Nitro (7/7 testes reportados), comprovante local de OS sem substituir status oficial (15/15 E2E reportados), MCP/OAuth protegido (16 testes reportados), retirada do endpoint remoto legado com 404 reportado. Preservar tudo; evidências remotas anteriores não equivalem a nova homologação neste checkpoint.
- README confirma repositório e projeto Lovable; histórico E360-R1.21 na #9 registra tela Git Settings em `main` com Connected/In sync. Registro da #10 informa revisão "Removeu endpoint antigo" publicada no Lovable em 29/11 19:52 BRT e ausência de publicação pendente naquele momento. Isso é evidência histórica registrada, sem comprovação independente atual do SHA publicado.
- A presença de commit do bot comprova fluxo Lovable → GitHub; não comprova fluxo inverso para cada versão. Causa observada da maior parte das melhorias ausentes: PRs não integradas à `main`, não repositório incorreto demonstrado.
- Governança contextual, CRM e SEO/IA anteriores preservados em AGENTS.md e contratos locais. Esta rodada documenta o estado, não muda código de produto.

## Em andamento / candidatos ainda fora da main

| PR | Objetivo | Base / HEAD consultado | Estado |
|---|---|---|---|
| [#18](https://github.com/hrq16000/precisodeumtecnico_2026/pull/18) | fix(seo): emite FAQPage SSR nas rotas de cidade e Curitiba | `feat/e360-r1-ssr-governanca-20261129` / `e6ae5ec8` | Aberta; não integrada |
| [#17](https://github.com/hrq16000/precisodeumtecnico_2026/pull/17) | perf(bundle): adia auth e auditoria até rotas/ações necessárias | `feat/e360-r1-ssr-governanca-20261129` / `c20c80a4` | Aberta; conflito a revisar |
| [#16](https://github.com/hrq16000/precisodeumtecnico_2026/pull/16) | test(privacy): valida sanitização de coordenadas em analytics | `feat/e360-r1-ssr-governanca-20261129` / `59a993fd` | Aberta; conflito a revisar |
| [#15](https://github.com/hrq16000/precisodeumtecnico_2026/pull/15) | fix(seo): remove duplicate robots from /auth | `feat/e360-r1-ssr-governanca-20261129` / `2b6efa6e` | Aberta; conflito a revisar |
| [#13](https://github.com/hrq16000/precisodeumtecnico_2026/pull/13) | fix(home): esclarecer prazo de atendimento sem alterar a política | `main` / `aa236b7e` | Aberta; não integrada |
| [#11](https://github.com/hrq16000/precisodeumtecnico_2026/pull/11) | E360-R2.1 — preservar contexto do CTA no wizard de triagem V2 | `main` / `e0b1d6b0` | Aberta; não integrada |
| [#10](https://github.com/hrq16000/precisodeumtecnico_2026/pull/10) | fix(seo): prévia social SSR da consulta de ordem de serviço | `main` / `10008aa2` | Aberta; não integrada |
| [#9](https://github.com/hrq16000/precisodeumtecnico_2026/pull/9) | E360-R1.1–R1.18 — Estabilização SSR, triagem, OS, SEO, privacidade e conversão | `main` / `793c88b8` | Aberta; não integrada |
| [#8](https://github.com/hrq16000/precisodeumtecnico_2026/pull/8) | feat(ux): funil contextual e seletores inteligentes; norma permanente | `main` / `1d407d23` | Aberta; não integrada |
| [#7](https://github.com/hrq16000/precisodeumtecnico_2026/pull/7) | fix: container responsivo fluido e espaçamento premium | `main` / `b67b0679` | Aberta; não integrada |
| [#6](https://github.com/hrq16000/precisodeumtecnico_2026/pull/6) | fix(seo): emit locality FAQPage directly in SSR | `main` / `32785e85` | Draft |
| [#5](https://github.com/hrq16000/precisodeumtecnico_2026/pull/5) | docs: design engineering premium — R0 e R1.2/R1.3 Home | `main` / `8e1bf2f4` | Draft |
| [#4](https://github.com/hrq16000/precisodeumtecnico_2026/pull/4) | docs: padrão anti-site genérico — TasteSkill, Transitions e React Bits | `main` / `2be1bc7d` | Aberta; conflito a revisar |
| [#3](https://github.com/hrq16000/precisodeumtecnico_2026/pull/3) | Rodada 5/10 — Home com hierarquia de atendimento e localização voluntária | `main` / `b5c451dc` | Aberta; conflito a revisar |
| [#2](https://github.com/hrq16000/precisodeumtecnico_2026/pull/2) | docs(agents): adotar métodos compartilhados de QA e motion por contexto | `main` / `adf900f1` | Draft |

- PR #9: candidata principal E360-R1, HEAD `793c88b8` (revalidar antes de alterar). [CI #119](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46323738167) em andamento na consulta. Candidatas #15–#18 têm como base a branch da #9; reconciliar por diff e verificar se correções já foram absorvidas, sem cherry-pick duplicado.
- PR #10: Verify PASS em CI anterior, quatro shards E2E FAILURE (140 falhas reportadas), HOLD. PR #11: CI #65 FAILURE. PR #13: CI #103 FAILURE. PR #18: CI #118 FAILURE. Não mesclar enquanto gates obrigatórios estiverem vermelhos/pendentes. PRs antigas: conferir escopo, sobreposição, evidência e obsolescência antes de integrar ou fechar.
- Gate ainda em disputa: regressões E2E preexistentes e novas, FAQ visível versus SSR, privacidade e peso de scripts; o orçamento de JS existente não deve ser aumentado para mascarar a reprovação.
- PR #12 (Vercel/Neon) e #14 (hotfix Vercel): **fora do escopo vigente**; manter histórico e não promover como solução de host. Examinar somente eventual mudança genérica necessária a Lovable em PR independente, sem integração/configuração Vercel.
- Conector Lovable retornou erro interno nas consultas de workspace/projeto nesta sessão; a conexão atual e SHA sincronizado ainda exigem conferência no editor. Não desligar/recriar vínculo por inferência.

## Pendente — roadmap de 8 macro-rodadas

| Rodada | Estado | Próximo resultado verificável |
|---|---|---|
| R1 Estabilidade e governança | Em andamento | Aprovar candidata #9 e reconciliar subordinadas, integrar main, comprovar sync Lovable e publicação/produção; nenhuma rodada E360 integralmente homologada neste checkpoint. |
| R2 Triagem e assistente | Parcial | Preservar assistente existente, reconciliar #11 e #8; confirmar CTA e contexto, modal/sheet, autocomplete e prévia editável, sem envio real. |
| R3 WhatsApp e analytics/LGPD | Parcial | Validar contrato vigente de origem, consentimento, ausência de PII e atribuição real; não reintroduzir UTM bruta ao dataLayer. |
| R4 Conteúdo integrado | Pendente de evidência | Inventário do blog, menu, mapeamento de URLs equivalentes, migração/301/canonical/sitemap; não excluir conteúdo indiscriminadamente. |
| R5 Serviços, cidades e bairros | Parcial | QA de cobertura real e FAQ SSR; Curitiba/SJP, links contextuais sem páginas genéricas e descoberta pelo motor existente. |
| R6 Admin e OS | Parcial | Painel operacional protegido; validar gerenciamento/histórico/estados respeitando ACL e consulta oficial. |
| R7 UX e performance | Parcial | Integrar melhorias responsivas elegíveis, QA 390/768/1440, acessibilidade, estabilidade e budgets. |
| R8 SEO e homologação | Parcial | Metadados, Schema, sitemap, Search Console e IndexNow conforme acesso; homologar produção e distinguir indexação de publicação. |

## Próxima ação e gate

1. Reconsultar HEAD da main e #9/#15–#18, CI e diffs; preservar alterações paralelas. Corrigir somente bloqueio comprovado, sem relaxar gates.
2. Após todos os gates aplicáveis, integrar mudanças elegíveis em main sem force push, conferindo conflitos e segurança MCP/ACL.
3. No editor existente Lovable, confirmar conexão/branch e SHA reconhecido, preview, publicação própria e smoke no domínio real; registrar evidência e rollback. Nunca confundir merge/sync/publicação/indexação. Sem novo deploy nesta rodada documental.
4. Reconciliar #10/#11/#13 e PRs anteriores somente após avaliar sobreposição e testes. Continuar próxima micro-rodada na especificação E360 existente; não reiniciar planejamento.

## Continuidade entre agentes/chats

Antes de cada intervenção, ler AGENTS.md, roadmap e este checkpoint mais recentes; registrar **feito / em andamento / pendente / bloqueado** com responsável/frente quando identificável, base/HEAD/PR, arquivos, evidência/gates, situação de integração/sync/publicação/homologação, riscos/rollback e próximo passo. Atualizar na pausa e no encerramento; não sobrescrever histórico ou presumir status de outra frente. Publicar somente código elegível pelo fluxo do projeto; não gastar créditos Lovable desnecessários. Rollback desta documentação: revert do commit documental, sem afetar código ou banco.

## Atualização confirmada no editor Lovable e CI — mesma sessão, 29/11/2026

- **Sincronização bidirecional comprovada nesta sessão:** no editor existente, Configurações > Git > GitHub, o repositório `hrq16000/precisodeumtecnico_2026` e branch `main` aparecem Connected; popover diz “In sync with GitHub” e “Lovable and GitHub are on the same commit”. No histórico do chat, os dois commits recém-realizados foram mostrados como “Pushed from GitHub”: [e2e006d](https://github.com/hrq16000/precisodeumtecnico_2026/commit/e2e006d83853a0faeaac819398a5969b26850379) (checkpoint) e [06418f6](https://github.com/hrq16000/precisodeumtecnico_2026/commit/06418f671d286a090fb53d752827a1120217d226) (AGENTS). A comparação Git confirma que ambos são exclusivamente documentais. Evidência direta no [editor Git](https://lovable.dev/projects/2b500118-071b-4717-8af5-0a679643d5ee?view=more&subview=settings-git&git_provider=github). Nenhuma reconexão ou troca de branch. O erro do conector foi contornado com consulta direta ao editor; não foi falha de sync do projeto.
- **Publicação:** editor mostrava “há alterações não publicadas” após receber os commits. A prévia renderizou a home; não realizar publicação funcional sem gate. Estado de produção anterior preservado e nenhuma nova publicação executada; não afirmar correspondência do SHA público. Fila de 30 mensagens pausada, inclusive itens antigos incompatíveis com o escopo atual; não executar nem limpar automaticamente. O menu/rodapé ainda demanda revisão de descoberta do assistente e migração editorial; a prévia ainda exibe Blog e o texto de prazo que a #13 pretende esclarecer.
- **Conciliação paralela:** #9 avançou para `5723e8a861b2b11fcba2134989fce37bea4524ef` enquanto esta sessão trabalhava; mudança de documentação E360 (9 linhas). [CI #122](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46324639418) estava na fila. Não editar a candidata simultaneamente. Atualizar main/base com merge não destrutivo, preservar a norma e este registro. Nova leitura das 17 PRs ainda abertas reportou mergeable=false; distinguir estado de cálculo/atualização do GitHub de conflito efetivo antes de resolver.
- [CI #119](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46323738167) terminou FAILURE no HEAD anterior: build, unitários, sitemap, canonical, metadados/OG, preços, busca mobile, triagem Slow 3G e compressão Brotli PASS; gate de paridade FAQ/JSON-LD 119/120 (1 divergência). E2E shards 1 e 4 PASS; shards 2 e 3 FAILURE, ambos apontam robots duplicado em `/auth` (2 tags em vez de 1; specs robots-meta-dedup e description-source-of-truth). Security, Lighthouse, performance-localidades e smoke pós-deploy SKIPPED. Próxima prioridade: reconciliar #15 (robots), #18 (FAQ SSR) e demais candidatas subordinadas com a #9, sem duplicar correções nem afirmar aprovação até verificar os checks do HEAD resultante. Não relaxar gates.
- Continuidade: resolução de sincronização confirmada em ambas as direções; integração funcional e publicação permanecem HOLD por CI. R1 aberta, 0/8 macro-rodadas integralmente homologadas; demais etapas têm entregas parciais conforme tabela. Próxima ação: nova leitura do CI #122 e dos diffs das PRs empilhadas, edição somente após reservar escopo independente. Nenhuma alteração funcional, banco, domínio, credencial ou Vercel; não enviado prompt ao Lovable.

## Reconciliação das candidatas subordinadas #15 e #16 — 29/11/2026

- Base da candidata principal #9 conferida antes da intervenção: `a75e19a2580e3507898f41edf6a573f9d8f43241`, main então `1e767ea9d1582a8991e0b27e2c51f8ec1833962e`. A #9 estava com [CI 46327017552](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46327017552) em execução. A revisão anterior `5723e8a8` teve CI FAILURE (46324639418). O delta entre a base antiga das subordinadas (`78af9408`) e a #9 atual limita-se aos docs/AGENTS e ao ajuste de reduced-motion em `src/styles.css`, sem sobreposição com #15/#16.
- **Feito:** reconciliação não destrutiva nas duas branches existentes, preservando os dois pais e os blobs das correções, sem criar PR, sem alterar a branch da #9 ou código da main.
  - [#15](https://github.com/hrq16000/precisodeumtecnico_2026/pull/15): novo HEAD `8c9f97951480ab3f0e5b71cf50e81747c6d3517b`, comparação contra #9 exata 2 commits à frente/0 atrás; somente `src/pages/Auth.tsx`. [CI 46327534451](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46327534451) em execução.
  - [#16](https://github.com/hrq16000/precisodeumtecnico_2026/pull/16): novo HEAD `0c87905390e947a8f0e69b02d83cf424c626bbf0`, 2 à frente/0 atrás; somente `.github/workflows/ci.yml`, `src/lib/analytics.test.ts` e `src/lib/waAudit.test.ts`. [CI 46327539319](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46327539319) enfileirada.
- As duas candidatas já estão reconciliadas com a base observada, **não integradas à #9 nem homologadas**. #17/#18 permaneciam divergentes à consulta; #10 mantém CI FAILURE, sem alteração. Próxima ação executável: verificar resultado de cada CI no SHA exato, conferir a base #9 novamente e integrar deltas elegíveis na #9 (não diretamente na main); avaliar #10 somente após reconciliação da candidata agregadora, evitando dupla correção. Não desativar gates, não misturar frentes e não usar Vercel/Lovable AI/Max. Nenhuma publicação ou alteração de banco nesta micro-rodada.

## Complemento conciliado — candidata agregadora #9 e evidências (29/11/2026)

- Recorte anterior da #9 conciliado com main `1e767ea9d1582a8991e0b27e2c51f8ec1833962e`: HEAD `a75e19a2580e3507898f41edf6a573f9d8f43241`, preservando AGENTS e status. [CI #124](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46327017552) terminou FAILURE; não promover.
- Outra frente registrou #15 e #16 reconciliadas em `8c9f97951480ab3f0e5b71cf50e81747c6d3517b` / `0c87905390e947a8f0e69b02d83cf424c626bbf0`; [CI #125](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46327534451) e [#126](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46327539319) ainda enfileiradas. Logs das candidatas antigas mostram teste-alvo robots /auth aprovado na #15 e 4/4 analytics + 13/13 waAudit na #16. Não confundir esses resultados parciais com aprovação global dos novos SHAs.
- Conciliação local por árvore comprovou compatibilidade de 10 arquivos: delta robots #15, testes/guard de privacidade #16, FAQ SSR #18 (Verify anterior aprovado) e teste de regressão OG #10 adaptado ao título canônico da #9. Sem sobreposição entre os blobs analisados. #10 runtime antigo não deve substituir metadataFromRoute/staticRouteHead; reutilizar somente cobertura de teste pertinente. #17 não incorporada (falhas independentes em preços/E2E e orçamento JS ainda não provado).
- **HOLD coordenado:** após constatar a intervenção paralela e as CIs #125/#126 pendentes, não publicar a árvore local na #9 nem abrir PR concorrente. Próxima ação executar apenas uma integração agregadora, após CI das subordinadas e reserva do escopo por chat; confirmar diff atual da main, incorporar deltas elegíveis e teste OG, rodar todos os gates sem aumentar orçamento, então merge main + sincronização/publicação Lovable comprovada. GitHub e Lovable exclusivamente, nenhuma outra hospedagem. Nenhuma publicação nesta etapa.


## Integração focal R1 — CI #130 e diagnóstico de performance (29/11/2026)

- **Feito nesta execução:** a `main` observada era `a8519f8c40a14fa750fb515edb95dd0d3d8e91cd`. CI #124 da #9: Verify PASS (190 unitários, FAQ 120/120), performance-localidades PASS, E2E 1/4 PASS e 2/3 FAILURE (exclusivamente duplicidade robots /auth), security FAILURE (falso positivo da denylist GPS), Lighthouse desktop FAILURE (7 rotas, 382.204–429.693 bytes, limite 358.400). [#15 CI 125](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46327534451) comprova Verify + 4/4 E2E; [#16 CI 126](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46327539319) comprova Verify + security PASS, inclusive guard privacidade. Cada candidata ainda falha nos gates herdados da base que a outra corrige.
- **Integrado na candidata, NÃO na main:** [commit f9850e7](https://github.com/hrq16000/precisodeumtecnico_2026/commit/f9850e7a1cdd1126a790fd28654664a947455b89) da PR #9, avanço fast-forward com lease do HEAD a75e19a2; preserva a árvore da main a8519f8, incorpora blobs exatos de #15 (Auth.tsx) e #16 (ci.yml, analytics.test.ts, waAudit.test.ts) e registra E360. [CI #130](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46329740943) enfileirada, gate integral pendente. PRs #15 e #16 mantidas abertas até homologação agregada; sem PR nova ou relaxamento de orçamento/proteções.
- **Em andamento:** #17 (performance) — causa concreta de CI #117: `ReferenceError: lazy is not defined` no servidor, causando timeout de preview e falhas E2E, pois o root usa `lazy(...)` sem importar React lazy. Corrigir pontualmente na branch #17, conciliando com a #9 depois de nova checagem de HEAD; verificar auth/admin, preços e auditoria, medir Lighthouse sem elevar limite. #18 não duplicada: gate FAQ #124 120/120; validar as rotas específicas antes de declarar obsolescência. #10/#11/#13 e PRs antigas preservadas.
- **Pendente/bloqueado:** CI conjunta, JS inicial Lighthouse, ACL real de RPC legado telefone, merge principal e smoke/publicação exclusivamente Lovable. Conector Lovable retornou erro interno, e a tentativa de observar o editor existente foi bloqueada pela política de URL do navegador; não tentar contornar nem presumir sync atual. Última evidência autenticada permanece histórica e confirmou GitHub main Connected/In sync. Nenhum deploy nesta sessão, sem Vercel/Neon, alteração de banco, fila, Max ou crédito Lovable. R1 aberta; 0/8 macro-rodadas integralmente homologadas. Retomar por #130 e #17, sem reconstruir ou reiniciar auditoria.
