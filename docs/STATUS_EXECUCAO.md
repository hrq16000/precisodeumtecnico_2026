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

- **Sincronização — evidência histórica:** o registro de 29/11 relata que a tela Git Settings do projeto 2b500118-071b-4717-8af5-0a679643d5ee mostrou Connected/In sync em main. Essa observação é histórica e não foi revalidada nesta sessão; não comprova o SHA atualmente recebido, o build ou a publicação.
- **Publicação — evidência histórica:** em 29/11 foi registrado que a prévia do projeto correto renderizou a Home e havia alterações não publicadas. Esse estado não foi revalidado nesta sessão; não afirmar preview ou publicação atuais.
- **Conciliação paralela:** #9 avançou para `5723e8a861b2b11fcba2134989fce37bea4524ef` enquanto esta sessão trabalhava; mudança de documentação E360 (9 linhas). [CI #122](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46324639418) estava na fila. Não editar a candidata simultaneamente. Atualizar main/base com merge não destrutivo, preservar a norma e este registro. Nova leitura das 17 PRs ainda abertas reportou mergeable=false; distinguir estado de cálculo/atualização do GitHub de conflito efetivo antes de resolver.
- [CI #119](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46323738167) terminou FAILURE no HEAD anterior: build, unitários, sitemap, canonical, metadados/OG, preços, busca mobile, triagem Slow 3G e compressão Brotli PASS; gate de paridade FAQ/JSON-LD 119/120 (1 divergência). E2E shards 1 e 4 PASS; shards 2 e 3 FAILURE, ambos apontam robots duplicado em `/auth` (2 tags em vez de 1; specs robots-meta-dedup e description-source-of-truth). Security, Lighthouse, performance-localidades e smoke pós-deploy SKIPPED. Próxima prioridade: reconciliar #15 (robots), #18 (FAQ SSR) e demais candidatas subordinadas com a #9, sem duplicar correções nem afirmar aprovação até verificar os checks do HEAD resultante. Não relaxar gates.
- Continuidade: há evidência histórica de conexão GitHub–Lovable em 29/11; sincronização atual, build, preview e publicação continuam sem confirmação independente. Nenhuma alteração funcional, banco, domínio, credencial ou Vercel foi realizada nesta sessão.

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


### Fechamento da micro-intervenção #17 — mesma execução

- **Feito:** PR #17 reconciliada com a candidata agregadora #9 `f9850e7`, sem force push nem nova PR. [Commit 4cc59ef](https://github.com/hrq16000/precisodeumtecnico_2026/commit/4cc59efc81ae9c69228f23c7e406067eb2da2c92) preserva o HEAD anterior `c20c80a4` e a nova base como pais; inclui o import ausente de React.lazy em src/routes/__root.tsx. Comparação GitHub exata contra #9: 2 commits à frente/0 atrás, somente src/routes/__root.tsx e src/components/triage/GlobalTriageLauncher.tsx. A busca estática por useAuth() identificou uso em Auth e Admin, além da declaração do hook; não prova validade de hidratação/auth. Nenhuma nova dependência ou alteração de valores, banco, contratos comerciais, guardas ou orçamento.
- **Em andamento:** [CI #130 da #9](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46329740943) e [CI #132 da #17](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46329880905) em execução. A causa de erro de referência foi corrigida no código candidato; nova compilação/E2E e Lighthouse não homologados. Não promover otimização de bundle até resultados dos sete URLs (limite 358.400 B), preços, acesso Auth/Admin, triagem, consentimento e segurança. #15/#16 preservadas; não repetir cherry-pick dos mesmos blobs.
- **Próxima ação:** observar os dois runs no SHA exato, priorizar #17 somente se houver ganho comprovado e nenhum novo erro; avaliar ACL real do RPC legado, reconciliar delta documental da main sem conflito, integrar candidata que passe todos os gates e então confirmar sync e publicar pelo Lovable. Não executar Vercel/banco/AI Lovable. Publicação de aplicação permanece HOLD; apenas checkpoint documental versionado na main, sem alteração funcional na produção. Rollback de cada candidata: revert focal, não reset/force-push e não reintroduzir bugs já corrigidos.


## Continuidade focal #18 — FAQ SSR determinístico (29/11/2026)

- **Feito:** [PR #18](https://github.com/hrq16000/precisodeumtecnico_2026/pull/18) reconciliada com a #9 `f9850e7`. [Commit a8360e5](https://github.com/hrq16000/precisodeumtecnico_2026/commit/a8360e563fb960335d2cec91e93ffacfabd88020) mantém os dois pais (HEAD antigo e6ae5ec + #9), sem force push. Diff remoto: 2 commits à frente/0 atrás, seis arquivos: helper SEO, duas páginas, duas rotas e e2e/faq-city-ssr.spec.ts. Preserva copy/FAQ existente, remove apenas a duplicidade potencial da emissão via Helmet e emite FAQPage no head nativo; guarda Object.hasOwn no catálogo de cidades. Dois testes novos exigem exatamente uma FAQ no HTML SSR, na hidratação e após abrir as respostas nas rotas /regioes/colombo e /servicos/tvs/curitiba. A amostra 120/120 anterior não comprova cobertura SSR específica dessas rotas: o script usa espaçamento determinístico nas URLs dos sitemaps de cidades/bairros/nacional e inspeciona DOM após 800 ms, não o head HTML bruto. Sem alteração de #9, #17, banco, preços, motion, credenciais ou budget.
- **Em andamento:** [CI #134](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46330447126) enfileirada no SHA a8360e5. [CI #130](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46329740943) Verify + E2E shards 1/3/4 SUCCESS na última consulta; shard 2, security, Lighthouse e localidades em execução. [CI #132](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46329880905) Verify chegou até FAQ (anterior ReferenceError lazy não interrompeu mais preview), mas 119/120, 1 divergência; E2E 1/3/4 SUCCESS, shard 2 em execução, security/Lighthouse/localidades SKIPPED por Verify. Artefato seo-reports 15338015581 retornou HTTP 503 no download, inclusive retry; rota específica não confirmada. Não inferir que #18 resolve essa divergência sem confirmar artefato ou CI.
- **Pendente/bloqueado:** concluir CI no SHA exato; se aplicável, combinar deltas elegíveis em uma única candidata preservando os três ramos e recalcular o Lighthouse (teto 358.400 B); manter #13 no histórico — diff comercial focal de 2 arquivos, merge-tree sem conflito com #9, ainda não integrado. #10/#11 e demais PRs preservadas. ACL real do RPC telefone pendente. Conector Lovable novamente erro interno, política de navegador anterior impediu observação direta; não foi realizada publicação ou nova sincronização confirmada. 8 macro-rodadas permanecem sem homologação integral, R1 em andamento e seis parciais. Continuar exclusivamente GitHub + Lovable, sem Vercel/Neon, sem fila/Max/créditos de geração. Rollback de #18: revert focal na própria candidata, main/produção não alteradas funcionalmente.

### Acompanhamento consolidado — atualização de status (29/11/2026 BRT)

- **Feito:** a candidata #9 (`f9850e7`, 36 commits/172 arquivos na consulta) reúne entregas R1 e correções de robots #15 e privacidade #16; #17 (`4cc59ef`) corrigiu import ausente e #18 (`a8360e5`) está reconciliada, com regressões FAQ específicas. Nada disso implica merge na main ou deploy. Preservadas as atualizações documentais concorrentes acima.
- **Em andamento:** [CI #130](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46329740943) Verify PASS, E2E 1/3/4 PASS, shard 2 e security em execução, localidades PASS; **Lighthouse desktop FAILURE** (não homologado). [CI #132](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46329880905) Verify FAILURE por FAQ 119/120; E2E 1/3/4 PASS, 2 em execução; security/Lighthouse/localidades SKIPPED. [CI #134](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46330447126) agora em execução (Verify e quatro shards E2E). Nenhuma dessas três execuções tem aprovação integral. Esta fotografia não presume que agente Lovable esteja executando.
- **Pendente e bloqueado:** resolver Lighthouse sem aumentar teto 358.400 B, confirmar segurança e FAQ, validar ACL real RPC legado de telefone, reconciliar somente deltas elegíveis e a main documental atual, depois merge main + SHA sincronizado no Lovable + preview/publicação/smoke. R1 aberta, 0/8 macro-rodadas integralmente homologadas; R2–R8 seguem a tabela deste documento.
- **Publicação:** HOLD funcional, conector Lovable apresentou erro interno na leitura; não há confirmação atual do SHA publicado. Nenhuma intervenção em créditos/fila/Max, Vercel, banco ou outro projeto. Checkpoint documental na main apenas, rollback por revert focal. Próxima sessão: ler este registro e confirmar os resultados finais dos três runs, sem refazer correções já absorvidas.


- **Atualização da evidência:** CI #130 Lighthouse desktop FAILURE nas 7 rotas por `resource-summary.script.size` (382.206–429.696 B; limite 358.400 B), performance-localidades SUCCESS. Não aumentar o orçamento. CI #134 iniciou; nenhum novo commit nas candidatas enquanto seus checks estão ativos. O comentário "amostra rotativa" no teste #18 deve ser ajustado na próxima alteração, pois o sampler é determinístico por stride; a divergência de #132 continua sem URL verificada. A inspeção do DOM após espera fixa de 800 ms não substitui o teste de SSR bruto. Se persistir falha, registrar URLs e contagens divergentes nos próprios logs sem relaxar asserções, para não depender apenas do ZIP indisponível.


## Micro-rodada de correção FAQ SSR — 29/11/2026 BRT (continuidade)

- **Base oficial conferida:** `main` = `028a226a7f74775ad9aa59d3d04ae47659c669d7` (documentação apenas). A candidata agregadora #9 permanece separada da main. Projeto correto: Preciso de um Técnico, GitHub `hrq16000/precisodeumtecnico_2026` + Lovable existente; Vercel/Neon e banco dedicado continuam fora do escopo.
- **Evidência do CI #134:** o artefato `seo-reports` (15337946717) foi baixado e lido. A única divergência de FAQ era `/servicos/configuracao-wifi/colombo`: 11 perguntas visíveis e zero FAQPage SSR/DOM. O E2E também revelou que `/regioes/curitiba` tinha FAQPage, embora o teste antigo exigisse zero; o componente realmente renderiza cinco perguntas da cidade e o schema deve refletir exatamente o conteúdo visível. Não se deve suprimir conteúdo visível nem relaxar paridade.
- **Feito, somente na branch da PR #18 (sem alterar main ou PR #9):** [HEAD `5f33375703921282b3a698537dcde7b3b6bb14f4`](https://github.com/hrq16000/precisodeumtecnico_2026/commit/5f33375703921282b3a698537dcde7b3b6bb14f4). Helper SSR comum para FAQs do catálogo de sintomas; adicionado head às três rotas regionais de serviço (configuração Wi-Fi, reparo Smart TV e troca de tela TV); removida duplicação FAQPage do Helmet em `ServicoCidadeRegiao`; E2E passa a verificar 5 perguntas/respostas visíveis + exatamente um FAQPage em `/regioes/curitiba`; teste SSR determinístico inclui `/servicos/configuracao-wifi/colombo`. Sem alteração de copy, preços, dados, banco, permissões ou contratos.
- **CI em andamento:** [PR #18 — CI #145](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46332543066), no SHA acima, foi criada e estava `queued` na consulta; nenhum resultado presumido. PR #18 aberta, 9 commits/11 arquivos, mergeável contra base `f9850e7a1cdd1126a790fd28654664a947455b89`, mas não integrada.
- **Performance pendente:** CI #130 comprovou que o bundle excedeu o teto vigente de 358.400 bytes nas 7 rotas (382.206–429.696 bytes). A PR #17 (`4cc59ef`) contém o split de Auth e auditoria de WhatsApp; seu CI #132 foi bloqueado pela divergência FAQ herdada e não chegou ao Lighthouse. Após #18 passar, reconciliar #18 e #17 na candidata #9 e medir novamente. Não aumentar o orçamento nem desativar gates.
- **Publicação e segurança:** a candidata #9 ainda não foi integrada à main; nenhuma publicação funcional foi realizada. O conector Lovable falhou internamente nas consultas de projeto, edições e status do banco; por isso não foi possível confirmar o SHA sincronizado, estado de publicação nem ACL real do RPC legado de telefone. Não publicar sem esses requisitos e sem CI completo. Não modificar Lovable Cloud/banco. Sem Vercel/Neon, sem fila/Max, sem geração paga.
- **Próxima sequência:** (1) aguardar CI #145 no SHA exato; (2) corrigir apenas falhas comprovadas; (3) integrar #18 e #17 à branch agregadora #9 e rodar CI completo, incluindo Lighthouse <=358.400 B, E2E e security; (4) conferir ACL real da função legada por canal autorizado; (5) só então integrar #9 na main, comprovar sincronização no projeto Lovable existente, publicar e fazer smoke de produção. R1 continua aberta; 0/8 macro-rodadas integralmente homologadas.


## Evidência Lovable, rastreio E2E e orçamento Lighthouse — 30/11/2026

- **Correção de identificação Lovable — 30/11/2026:** a aba de navegador consultada nesta sessão era 0WEB Growth Engine (projeto 18313c7b-223e-4a34-8548-d2c238b6caf1), não Preciso de um Técnico. A aba Encontreumtecnico (projeto a076cf2a-1c8c-437c-a886-12350bb01bfd) também pertence a outro projeto. Portanto, as mensagens “Pushed from GitHub”, “Build malsucedido”, preview desatualizado e fila pausada observadas nessa aba são evidência de 0WEB e ficam **explicitamente invalidadas para este projeto**. O projeto correto é 2b500118-071b-4717-8af5-0a679643d5ee e não estava entre as abas abertas. Nenhuma alteração, publicação ou ação de fila foi executada em 0WEB ou Encontre um Técnico.
- **Publicação:** nenhuma publicação funcional foi iniciada. O estado atual do build/preview do projeto correto não foi verificado; não presumir que esteja desatualizado nem que esteja saudável. O conector Lovable falhou internamente ao consultar o project_id correto, então manter HOLD até confirmar o projeto, SHA, build e preview.
- **CI #130 — evidência Lighthouse baixada:** script transfer size excedeu o limite de 358.400 B nas seis rotas reportadas, entre 382.206 B e 429.696 B. O maior recurso comum é index-CLbUhwVD.js (290.041 B); a Home inclui ainda proxy-DUWeNbou.js (40.875 B). Os demais principais chunks comuns incluem Layout (32.225 B) e button (13.942 B). Não elevar o budget; validar a economia real da PR #17 em Lighthouse depois de compor a candidata.
- **CI #134 — diagnóstico E2E:** o Verify falhou na paridade FAQ 119/120, resolvida na candidata atual #18 5f333757 com FAQ SSR para as rotas regionais e teste específico de /servicos/configuracao-wifi/colombo. O shard 1 também falhou no teste de acessibilidade da Home: waitHomeHydrated não observou body[data-wa-audit-ready=true] em 15 s. O trace mostrou o HTML da Home renderizado e respostas HTTP 429 dos provedores externos ipwho.is/ipapi.co; a relação causal com o marcador não foi comprovada. Não enfraquecer o teste; a PR #17 retira AuthProvider do root público e será reavaliada na candidata agregada.
- **Branches e conciliação:** main atual consultada f52d21a27dfde79c97f8f199ac8714c4c34df259; PR #9 candidata f9850e7a1cdd1126a790fd28654664a947455b89, 36 commits à frente e 5 atrás. Os cinco commits exclusivos da main desde o ancestral comum alteram somente docs/STATUS_EXECUCAO.md; preservar seu histórico ao atualizar a candidata antes do merge final. PR #17 permanece 4cc59ef; PR #18 está em 5f333757, com CI #145 ainda queued na última consulta. Nenhuma delas está integrada à main.
- **Próxima sequência:** (1) aguardar #145 e corrigir apenas falhas comprovadas; (2) incorporar #18 à candidata #9; (3) reconciliar #17 com a nova base e rodar CI agregado; (4) obter Lighthouse abaixo de 358.400 B, Verify, E2E e security aprovados; (5) reconciliar os commits documentais da main na candidata; (6) integrar à main; (7) resolver o build/preview Lovable, confirmar SHA recebido e só então publicar e executar smoke. R1 aberta, 0/8 macro-rodadas integralmente homologadas. Nenhuma alteração de banco, dados, credenciais ou infraestrutura.


## Conciliação da frente paralela R7 e fila de CI — 30/11/2026

- **R7 paralela identificada:** PR #19, branch feat/r7-cinematic-motion-20261129, base main, HEAD a5a2c4e1d357b2d6d5cb6a4364a0a024351031b3, 16 arquivos. Inclui skill de motion, hero 3D, progress bar, scroll motion e mudanças em GlobalReveal/Reveal/RouteMotion. Está aberta e foi reportada mergeable=false na consulta; não integrar nem rebasear durante a estabilização R1.
- **Sobreposição real #9 × #19:** AGENTS.md, e2e/global-motion.spec.ts, src/components/home/HeroSection.tsx, src/components/layout/Layout.tsx e src/styles.css. Arquivos exclusivos de #19 incluem docs/SKILL_CINEMATIC_MOTION_ENGINE.md, e2e/cinematic-motion.spec.ts, GlobalReveal.tsx, Reveal.tsx, RouteMotion.tsx, seções de benefícios/regiões/serviços, PublicPhotoBand.tsx e src/styles/cinematic-motion.css. Preservar os dois trabalhos; fazer merge-tree/3-way review após R1, especialmente reduced-motion, Layout e motion global. A PR #19 não é parte da candidata R1 nem deve ser tratada como homologada.
- **CI da main antiga:** CI #137 no SHA 028a226 terminou FAILURE no gate de title/description únicos/og:image e nos quatro shards E2E; security, Lighthouse e performance foram skipped por Verify. É evidência de que a main anterior à candidata ainda não estava homologada, não uma regressão introduzida pelos commits documentais. CI #146 (SHA f52d21a) e #147 (SHA 813897bb) ficaram queued após novas atualizações documentais.
- **Fila de CI:** PR #18 recebeu commits sucessivos de conciliação; os runs #141/#143/#144 são de SHAs anteriores e #145 corresponde ao HEAD atual 5f333757. Há também três runs ativos da PR #19. Focar a leitura no CI #145 e nos SHAs mais recentes; não criar novos commits enquanto os gates atuais estiverem na fila e não cancelar automaticamente trabalhos de outra frente.
- **Coordenação:** R1 permanece prioritária até a candidata #9 passar Verify, 4/4 E2E, security e Lighthouse. R7 fica preservada e será reconciliada com a main resultante, sem sobrescrever os ajustes de reduced-motion nem misturar as mudanças da Home.


## Segurança do RPC legado e fila de CI — atualização 30/11/2026 BRT

- **RPC de consulta por telefone:** revisão estática identificou conflito histórico que exige conferência no banco real. A migração Supabase `20260808051559_894d710c-60ea-4f96-b2b8-85eb7aacfbc6.sql` recria `public.get_service_orders_by_phone(text)` como SECURITY DEFINER e concede EXECUTE a `anon, authenticated`; a migração Drizzle `0000_secure_cron_and_phone_lookup.sql` contém REVOKE para PUBLIC/anon/authenticated. O repositório prova a intenção de revogar, mas não prova que a migração Drizzle foi aplicada ao Lovable Cloud. `drizzle.config.ts` usa `LOVABLE_DB_MIGRATION_URL`; o pipeline CI inspecionado não executa migrations. **Estado runtime não verificado.** Não executar SQL ou modificar dados/ACL sem conexão autorizada e leitura do estado atual. Bloqueia publicação até confirmar EXECUTE revogado para anon/authenticated e preservado somente para papéis internos necessários.
- **Lovable — estado atual não verificado:** as chamadas autenticadas get_project, list_messages, read_file e get_database_status para o project_id correto 2b500118-071b-4717-8af5-0a679643d5ee retornaram erro interno. A aba 0WEB Growth Engine não pode ser usada como substituta. Não foi possível confirmar conexão/branch/SHA, build, preview, estado de publicação ou ACL runtime. A evidência histórica de Connected/In sync em 29/11 permanece histórica, não prova o estado atual. Não tocar em projetos ou filas de terceiros.
- **CI FAQ:** no SHA intermediário `443b384b4b923791c94af203b7197ec5626d6efe`, o Verify passou, incluindo a paridade FAQ 120/120. O shard E2E 1 falhou apenas no teste antigo que ainda exigia zero FAQPage em `/regioes/curitiba`; esse SHA foi criado antes do commit que atualizou a asserção para conferir as cinco perguntas/respostas visíveis. Não usar essa falha intermediária para avaliar o SHA final. A execução final [CI #145](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46332543066), SHA `5f33375703921282b3a698537dcde7b3b6bb14f4`, permanecia `queued` na última consulta. PR #18 permanece aberta e não integrada.
- **Conciliação:** main observada no início desta atualização: `a34f6979f8e408b7da040436ea2cab1057fd8c70`. O HEAD da candidata #9 segue `f9850e7a1cdd1126a790fd28654664a947455b89`; as alterações exclusivas recentes da main continuam documentais em `docs/STATUS_EXECUCAO.md`. Antes de merge final, copiar/reconciliar o documento integral atual na branch da #9 sem descartar nenhum registro e revalidar a mergeability. PR #17 `4cc59ef` ainda não integrada; deve compor a candidata agregada após a #18 passar. Lighthouse segue sem comprovação abaixo do teto de 358.400 B.
- **Próximo passo:** aguardar CI #145; incorporar #18 e #17 na candidata #9; reexecutar Verify, quatro shards E2E, security e Lighthouse com budget intacto; resolver runtime ACL do RPC por acesso autorizado; reconciliar documentação da main; integrar apenas com todos os gates verdes. Depois verificar build/preview Lovable e SHA recebido; publicar e smoke somente quando a prévia estiver atualizada. R1 aberta, 0/8 macro-rodadas integralmente homologadas. Nenhuma publicação funcional nesta atualização.


## Agregação R1 — FAQ SSR + performance na candidata #9 (30/11/2026 BRT)

- **Feito — PR #18 integrada à branch candidata #9, não à main:** merge commit [17ee079f8801429ad1b50e214b7d5a5b36a99e29](https://github.com/hrq16000/precisodeumtecnico_2026/commit/17ee079f8801429ad1b50e214b7d5a5b36a99e29). Inclui FAQ SSR nas rotas regionais de serviço, fonte única de FAQ entre SSR/Helmet/DOM e E2E de paridade. A PR #18 foi concluída contra a branch de #9; nenhum código foi publicado.
- **Feito — PR #17 integrada à mesma branch candidata #9:** merge commit [d37bcfad7f81d72f7e9300a65599e2da774ef606](https://github.com/hrq16000/precisodeumtecnico_2026/commit/d37bcfad7f81d72f7e9300a65599e2da774ef606). Inclui carregamento sob demanda do AuthProvider somente em /auth e /admin e import dinâmico da auditoria WhatsApp após ação. Não há mudança de banco, dados, preços, copy ou orçamento.
- **Candidata agregadora atual:** PR #9 HEAD `d37bcfad7f81d72f7e9300a65599e2da774ef606`, 50 commits/180 arquivos. PR #9 continua aberta para `main`; mergeability reportada true. O conteúdo de `docs/STATUS_EXECUCAO.md` no branch candidato já coincide integralmente com o arquivo atual da main; manter ambos conciliados nas próximas atualizações.
- **CI agregado:** [run #152](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46333458734) disparado para o HEAD d37bcfad e estava `queued` na última consulta. Runs #150/#151 são execuções intermediárias dos merges isolados; não usar como gate final. A run #145 da PR #18 também é obsoleta para a decisão agregada. Nenhum resultado do #152 foi presumido.
- **Gates ainda obrigatórios:** Verify, 4 shards E2E, security, Lighthouse abaixo de 358.400 B e performance por localidades. O Lighthouse anterior #130 ficou entre 382.206 e 429.696 B; o ganho de #17 só estará comprovado após o Lighthouse agregado. A validação de runtime do RPC legado `get_service_orders_by_phone(text)` permanece pendente por conflito histórico de GRANT/REVOKE e indisponibilidade do conector Lovable.
- **Publicação:** HOLD. A produção https://precisodeumtecnico.com respondeu e entregou a Home pública nesta consulta; isso confirma disponibilidade da versão que está publicada, não o SHA nem a candidata. O estado de preview/build do Lovable correto não foi verificado; nenhuma fila, publicação ou configuração de outro projeto foi tocada.
- **Próxima sequência:** aguardar CI #152; corrigir apenas falhas comprovadas; confirmar ACL real do RPC em acesso autorizado; revalidar main e branch; integrar PR #9 à main apenas com todos os gates verdes; resolver build/preview Lovable, confirmar SHA recebido, publicar e executar smoke em produção. R1 segue em andamento; 0/8 macro-rodadas integralmente homologadas.


## Conciliação final da candidata e status externos do GitHub — 30/11/2026 BRT

- **PRs agregadas:** #18 (merge `17ee079f`) e #17 (merge `d37bcfad`) foram integradas somente à branch candidata da #9. A candidata foi atualizada para `399db5bdd402ce8332f4e931a54ee5647408cd54` para espelhar o conteúdo integral mais recente deste arquivo na main, resolvendo o conflito documental. PR #9 mergeable voltou a `true`; ainda não integrada à main.
- **CI:** run agregado #152 está associado ao código d37bcfad; o push posterior 399db5 altera somente documentação. No momento da consulta, #152 e jobs de verificação permaneciam em fila. Não declarar CI final aprovado nem usar runs intermediárias #150/#151 como substitutas.
- **Status Vercel preexistentes no GitHub:** o commit 399db5 recebeu três contextos `Vercel – hrq16000-precisodeumtecnico_2026`, `Vercel – precisodeumtecnico_2026` e `Vercel – n_precisodeumtecnico-2026`, todos FAILURE com mensagem `Deployment rate limited — retry in 24 hours`. Isso é status emitido pela integração já conectada ao repositório; **nenhuma chamada, build, deploy ou alteração de Vercel foi realizada nesta execução**, pois Vercel permanece fora do escopo. A integração pode estar enviando checks externos ao GitHub; o acesso do conector às configurações de branch protection/rulesets foi negado (403), então não é possível confirmar se esses contextos são obrigatórios ou removê-los. Não tentar contornar pelo Vercel; registrar como bloqueio externo e solicitar ajuste de permissões/integração somente se o GitHub exigir esses checks para merge.
- **Publicação:** continua HOLD por CI agregado pendente e ACL runtime do RPC legado sem verificação. O estado do preview Lovable correto está desconhecido; a observação anterior de preview malsucedido foi invalidada por pertencer à aba 0WEB. Não publicar sem CI, ACL e confirmação do projeto/preview corretos.


## Correção de isolamento Lovable — 30/11/2026

- A lista atual de abas mostrou: 0WEB Growth Engine = projeto Lovable 18313c7b-223e-4a34-8548-d2c238b6caf1; Encontreumtecnico = projeto Lovable a076cf2a-1c8c-437c-a886-12350bb01bfd. Ambos são projetos distintos e não são o Preciso de um Técnico. A aba correta do Preciso (2b500118-071b-4717-8af5-0a679643d5ee) não estava aberta.
- As leituras de navegador feitas nesta sessão foram somente leitura e na aba 0WEB; não houve edição, envio de prompt, publicação ou alteração de fila nesse projeto. Nenhuma ação foi realizada na aba Encontreumtecnico. Nenhuma página ou configuração Vercel foi aberta ou alterada.
- Invalidar como evidência do Preciso todos os relatos desta sessão que atribuíram à aba 0WEB commits “Pushed from GitHub”, build malsucedido, preview desatualizado ou 30 mensagens pausadas. O estado atual de sincronização GitHub↔Lovable, build, preview, SHA publicado e fila do Preciso permanece **não verificado**. O conector Lovable falhou internamente nas consultas ao project_id correto.
- Próxima ação: retomar o acesso ao projeto Lovable 2b500118-071b-4717-8af5-0a679643d5ee, validar em Configurações > Git o repositório hrq16000/precisodeumtecnico_2026 e branch main, comparar SHA com GitHub e então inspecionar o build desse projeto. Não usar nenhuma aba de 0WEB ou Encontreumtecnico como substituta.


## Retomada conciliada — R1 candidata e isolamento das frentes — 30/11/2026 BRT

- **Main atual no início desta retomada:** `b86fc76c75f85d912d09f9985e29b03db609b160`. O delta exclusivo da main desde o ancestral comum da R1 foi conferido: cinco commits, todos alterando somente `docs/STATUS_EXECUCAO.md`. O conteúdo documental integral foi sincronizado na candidata.
- **Candidata R1 atual:** `1bebaf1594498d4d0d0b89bcb7fc6acb2a3fc349`, branch `feat/e360-r1-ssr-governanca-20261129`, PR #9 aberta para main, `mergeable=true` no último estado observado. O commit `1bebaf1` é somente sincronização documental; não altera código de runtime.
- **R1 subordinadas:** PR #18 integrada à candidata pelo merge `17ee079f`; PR #17 integrada pelo merge `d37bcfad`. Ambas continuam fora da main. FAQ SSR/paridade e lazy-load Auth/auditoria WhatsApp compõem a candidata.
- **R7 paralela:** PR #19 foi retargeteada para a branch R1, HEAD `cf75d59f0c41ec94aa3ab9386c736e11ecfa513d`, 7 commits/16 arquivos, mergeable=true. Está empilhada sobre a candidata R1, mas **não integrada**. Preservar separação: não incorporar #19 enquanto R1 não for homologada e publicada; após fechamento da R1, reconciliar motion com revisão própria de reduced-motion, layout e Hero.
- **CI mais recente:** [run #160](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46334159071), SHA `1bebaf1`, estava queued; [run #159](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46334032955), main `b86fc76`, também queued. A run #145 (PR #18 isolada) teve Verify PASS e quatro shards E2E ainda em execução na última leitura; security, Lighthouse e performance-localidades aguardavam. Não usar #145 como gate agregado da candidata. Run #150 do SHA anterior `2a3a491` teve Verify e E2E shard 3 FAILURE e não é o HEAD atual; diagnosticar apenas se a mesma falha reaparecer em #160.
- **Lovable correto:** project_id `2b500118-071b-4717-8af5-0a679643d5ee`. As chamadas do conector Lovable `get_project`, `get_database_status` e `list_workspaces` falharam internamente nesta retomada. A lista do navegador confirma que a única aba Lovable aberta é 0WEB Growth Engine (`18313c7b-223e-4a34-8548-d2c238b6caf1`); não é o projeto correto e não foi acessada para edição. A aba Encontreumtecnico (`a076cf2a-1c8c-437c-a886-12350bb01bfd`) também é outro projeto e não foi tocada. O estado atual do Preciso no Lovable continua não verificado; não enviar prompts, não mexer em filas, não usar Max e não publicar por tentativa.
- **Banco e segurança:** o frontend candidato consulta OS somente por protocolo via `get_service_order_status`; removeu o fluxo público por telefone e limpa o parâmetro legado `tel`. A função SQL antiga `get_service_orders_by_phone(text)` ainda aparece numa migration Supabase histórica com GRANT EXECUTE a anon/authenticated; a migration Drizzle contém REVOKE, mas aplicação/runtime não foram comprovados. O conector Lovable não permite leitura do estado do banco nesta sessão. Não executar migrations, DDL, ACL ou writes; publicação continua bloqueada até verificação autorizada do runtime.
- **Infra e publicação:** projeto usa GitHub + Lovable existente, Lovable Cloud sem Supabase dedicado; Vercel/Neon permanecem proibidos. Os status Vercel externos continuam falhando por rate limit de 24h, sem chamadas ou alterações nossas; não contornar por esse host. Nenhuma publicação funcional foi executada. Produção anterior permanece preservada.
- **Próxima sequência:** aguardar CI #160 no SHA atual; se falhar, ler o job e corrigir somente a causa reproduzida. Confirmar Verify, 4/4 E2E, security, performance-localidades e Lighthouse dentro de 358.400 B; validar ACL runtime por canal Lovable autorizado; conferir checks externos sem contornar proteção; integrar #9 à main apenas quando gates aprovados; então validar o projeto Lovable correto, SHA recebido, build/preview e publicar; smoke pós-publicação. R1 continua aberta, 0/8 macro-rodadas integralmente homologadas.


## Diagnóstico E2E da FAQ e correção determinística — 30/11/2026 BRT

- **CI #145 (PR #18 isolada, SHA `5f333757`):** Verify PASS; E2E shards 3 e 4 PASS; shard 1 FAILURE; shard 2 ainda executava na última leitura. A única falha confirmada do shard 1 foi `consolidation-round-2.spec.ts`, no teste de /regioes/curitiba. O schema FAQPage e as cinco perguntas estavam presentes; o teste clicou antes da hidratação do cliente. Trace do Playwright confirmou que, após o click, o trigger continuava `data-state=closed` e o `AccordionContent` permanecia `hidden`. Não é divergência de texto/JSON-LD nem falha de conteúdo.
- **Correção aplicada na candidata R1:** commit [`afe408c381233bc01adb430877802fbf807ea312`](https://github.com/hrq16000/precisodeumtecnico_2026/commit/afe408c381233bc01adb430877802fbf807ea312). O E2E aguarda `body[data-wa-audit-ready=true]` — marcador definido no efeito cliente do GlobalTriageLauncher — antes de interagir; depois do click exige `data-state=open` e compara o texto da resposta com o schema. Somente teste alterado; nenhuma mudança de runtime, FAQ, copy ou SEO.
- **CI atual:** [run #168](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46334704309), SHA `afe408c`, estava queued. Run #166 (`8864a2b`) é somente merge da main documental na candidata; run #165 (`a5fcb59`) e #162 (`e9992eb`) são SHAs anteriores. A CI #168 é a validação relevante da correção.
- **R1:** PR #9 continua aberta para main, HEAD `afe408c`, mergeable=true no último estado consultado. Sem merge funcional na main. PR #18 e #17 permanecem integradas somente à candidata.
- **R7:** PR #19 continua separada/empilhada sobre R1; HEAD `ec6484d`, base R1 `8864a2b`, mergeable=false no último estado. Não incorporar nem rebasear durante R1; reconciliar após homologação da candidata.
- **Bloqueios invariáveis:** Lovable correto ainda não verificável por falha interna do conector; não usar a aba 0WEB nem Encontreumtecnico. ACL runtime da função legada por telefone não verificada. Lighthouse agregado abaixo de 358.400 B ainda não comprovado. Nenhuma publicação funcional ou alteração de banco/ACL/host.


## Confirmação visual de sincronização Lovable — evidência do usuário — 30/11/2026

- **Projeto confirmado pela URL e pelo cabeçalho:** Preciso de um Técnico, Lovable project_id `2b500118-071b-4717-8af5-0a679643d5ee`. Esta é evidência direta da captura compartilhada pelo proprietário, não de outra aba/projeto.
- **Git:** tela Configurações → Git mostra repositório `hrq16000/precisodeumtecnico_2026`, branch `main`, estado `Connected` e mensagem `In sync with GitHub` / `Lovable and GitHub are on the same commit`. A tela informa última sincronização e checagem há aproximadamente 3 minutos. Isso confirma que a integração GitHub↔Lovable está conectada e que, no instante da captura, ambos reportavam o mesmo commit; a captura não exibe o SHA, portanto não registrar SHA recebido como conhecido.
- **Preview/build:** no painel de mensagens à esquerda há uma mensagem recente `docs(status): registrar diagnóstico e correç...` com estado `A prévia está desatualizada` e botão `Atualizar prévia`. Portanto, sincronização Git está confirmada, mas a prévia ainda precisa ser atualizada e o build validado. O botão não foi acionado nesta execução.
- **Fila Lovable:** a interface mostra `Fila 30 Pausada`. Não retomar, limpar, cancelar nem executar as 30 mensagens em lote. Inspecionar individualmente em nova rodada, preservando conteúdo e ordem; não usar Max Mode. Nenhuma mensagem foi enviada nesta etapa.
- **Publicação:** a captura não mostra confirmação de publicação/deployment/URL de produção ou smoke. Assim, **não considerar publicado**. O status da produção não foi alterado nem verificado por essa captura. Separar sempre os estados: Git conectado/sincronizado = confirmado; preview atualizado/build verde = pendente; publicação e smoke de produção = não confirmados.
- **Checkpoint GitHub consultado junto à captura:** main `306171b67dfa782d8129fbc7113d2ed7b22b3c10`; PR #9 continua aberta, HEAD `a51d02d206aec0f43eaca2f90ba9bd4b3920b92a`, mergeable=true no último retorno; CI #170 (`46334806994`) estava `queued`. Não fazer merge/publicação com base apenas na sincronização Lovable. Revalidar HEAD e CI antes de agir, pois chats paralelos podem avançar as branches.
- **Próxima sequência autorizada:** (1) revalidar main, PR #9, CI e documentação; (2) atualizar a prévia somente no projeto Lovable acima; (3) capturar e corrigir a primeira falha real de build, sem executar a fila pausada em massa; (4) homologar a candidata agregada e verificar a ACL runtime do RPC legado; (5) integrar à main apenas com os gates aprovados; (6) confirmar no Lovable o SHA exato recebido, preview/build verde e publicar; (7) smoke de produção. Vercel/Neon continuam fora do escopo; não misturar com 0WEB, Encontre um Técnico ou qualquer outro projeto.


## Atualização do checkpoint após registro da captura — 30/11/2026

- Após o commit documental `fe5cbd0ccb4dc014285cac0f6a0ef2e1cfb41db8`, a PR #9 permaneceu aberta, HEAD `a51d02d206aec0f43eaca2f90ba9bd4b3920b92a`, mas a API passou a reportar `mergeable=false`; não assumir que é apenas atraso documental, revalidar o estado e comparar os branches antes de qualquer merge.
- CI #170 (`46334806994`) da candidata `a51d02d` e CI #171 (`46334994235`) da main `fe5cbd0` estavam `queued`. A atualização do STATUS_EXECUCAO também aciona CI em main. Não abrir PR paralela só para esta documentação; reconciliar a atualização na candidata por procedimento Git seguro após verificar os commits/ancestralidade.
- Estado da publicação não mudou: nenhum deployment foi disparado ou confirmado. A captura confirma Git sync, não publicação; preview ainda marcado como desatualizado e fila Lovable 30 pausada.


## Checkpoint atual — candidata após sincronização documental e evidência Lovable — 30/11/2026 BRT

- **Main:** `3f68bc65d95188d175e2de7c7ee39bbb725d52f6`. Os três commits exclusivos da main desde a candidata `a51d02d` foram verificados e alteraram somente `docs/STATUS_EXECUCAO.md` (confirmação visual de sync e checkpoints). Nenhum delta funcional da main foi encontrado.
- **Candidata R1 / PR #9:** sincronização documental concluída no commit [`1311864b1b5e06da5021589eecd80fb2c4d34810`](https://github.com/hrq16000/precisodeumtecnico_2026/commit/1311864b1b5e06da5021589eecd80fb2c4d34810). PR #9 aberta, HEAD `1311864b`, mergeable=true no último estado consultado. Código funcional continua apenas na candidata, não na main.
- **CI:** [run #173](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46335059564) foi disparada no SHA `1311864b` e estava queued. Runs #168/#170 são SHAs anteriores. Não declarar aprovação enquanto Verify, 4 shards E2E, security, performance-localidades e Lighthouse não concluírem. Run #145 (PR #18 isolada) teve Verify PASS, shards 2/3/4 PASS e shard 1 FAIL exclusivamente por clique antes da hidratação; correção do teste está na candidata em `afe408c` e incluída em #173.
- **Lovable — evidência visual fornecida pelo proprietário em chat paralelo:** o projeto correto `2b500118-071b-4717-8af5-0a679643d5ee` mostra repositório correto, branch main e estado “In sync with GitHub”. A captura não expõe SHA; não inventar SHA sincronizado. A prévia ainda estava desatualizada com botão “Atualizar prévia”; fila com 30 mensagens pausada. Não retomar/limpar/cancelar/executar a fila, nem enviar prompts em lote. Atualizar preview somente por ação explícita no projeto correto e validar o primeiro erro. As chamadas da API Lovable continuaram falhando internamente nesta sessão; a evidência visual é histórica do instante da captura, não confirmação de estado atual do build.
- **R7:** PR #19 segue empilhada sobre R1 e fora do merge; preservar. Não incorporar antes da homologação da candidata.
- **Publicação:** nenhum deployment funcional disparado ou confirmado. Git sync não equivale a preview verde nem publicação. Vercel/Neon fora do escopo. ACL runtime de `get_service_orders_by_phone(text)` continua sem comprovação; não alterar banco/ACL sem acesso autorizado.
- **Próxima ação:** aguardar CI #173; corrigir falhas reproduzidas no SHA atual. Para atualizar a prévia e publicar, abrir o editor do projeto Lovable correto nesta sessão, pois o conector API está indisponível e a única aba Lovable visível no navegador pertence ao 0WEB. Não interagir com essa aba. Após preview/build verde, validar ACL runtime, integrar #9 à main, confirmar SHA exato no Lovable, publicar e executar smoke. R1 permanece aberta; 0/8 macro-rodadas integralmente homologadas.


## Verificação direta do editor Lovable correto — 30/11/2026 BRT

- **Aba correta encontrada e lida em modo somente leitura:** título `Preciso de um técnico | Lovable`, URL do projeto `2b500118-071b-4717-8af5-0a679643d5ee`. Não foi acessada nem alterada nenhuma aba de 0WEB ou Encontreumtecnico.
- **Git atual na tela:** repositório `hrq16000/precisodeumtecnico_2026`, branch `main`, estado `Connected`, `In sync with GitHub`, mensagem `Lovable and GitHub are on the same commit`; a tela informou último sync há 5 segundos e checagem há 17 segundos. A UI não exibe SHA textual, portanto o SHA exato do editor continua não registrado, embora a sincronização atual esteja confirmada visualmente.
- **Preview:** a entrada mais recente `docs(status): registrar HEAD atual R1 e estado Lovable` aparece como `Build malsucedido` e `A prévia está desatualizada`, com ação `Atualizar prévia`. Os detalhes do erro não estão expostos no texto de contexto da aba. Não clicar/reexecutar a fila automaticamente; falta ação de atualização da prévia e leitura do primeiro erro.
- **Fila:** 30 mensagens pausadas. Não retomar, limpar, cancelar, reordenar ou executar em lote. Nenhuma mensagem nova foi enviada e nenhum Max Mode foi usado.
- **Limitação operacional desta sessão:** a API Lovable `get_project` e `list_messages` falhou internamente mesmo com o projeto correto aberto. O Browser disponível permite leitura do contexto da aba, não interação/click. Por isso não foi possível acionar `Atualizar prévia` nem abrir `Detalhes`; não publicar enquanto o build estiver malsucedido.
- **Estado de publicação:** não houve deploy. Git sync está confirmado; preview/build continua falho/desatualizado; publicação e smoke continuam não confirmados. Próxima ação necessária no editor correto: acionar somente `Atualizar prévia` (sem retomar a fila), abrir `Detalhes` do primeiro erro e então corrigir uma causa por vez. Depois CI #175, ACL runtime e merge da PR #9 permanecem obrigatórios.


## Micro-rodada — reconciliação de ancestralidade e gate de publicação R1

- **Feito:** conciliados os checkpoints paralelos: main `eb826e68df073823193bc34edafa5399f246315c`, candidata #9 `28c481ed1e2cb0aa78caf37d245969725f45d820`, 61 commits exclusivos da candidata e 5 da main; a comparação candidata→main mostrou apenas `docs/STATUS_EXECUCAO.md`, com blob idêntico nas duas pontas (`1ed0a6480bcb6db84612868ef22f225d2f175cfa`). PR aberta, mergeable=true, mergeable_state=unstable. A reconciliação desta rodada une os dois históricos na branch existente da R1, preservando todos os blobs funcionais; somente este checkpoint documental é acrescentado. Sem nova PR, sem force push.
- **Validação:** CI [#177](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46335237839) no HEAD anterior estava enfileirada, assim como #175, #173, #170, #168, #166, #165, #162, #160 e #156. Nenhum resultado novo apto a liberar merge; não reexecutar em lote nem assumir causa da fila. Verificar o run do SHA resultante e conservar evidência de testes anteriores apenas para código idêntico. Verify, 4 shards E2E, security, performance-localidades, Lighthouse desktop/mobile com teto JS 358.400 B e demais gates continuam obrigatórios. Status externos Vercel reportaram falha por limite; não operar o host, nem contornar proteções de branch.
- **ACL runtime:** consulta de estado do Lovable Cloud retornou erro interno. A verificação somente leitura está preparada abaixo; executar exclusivamente no SQL editor/banco autorizado do projeto correto, quando disponível. A ausência da função ou a negativa de EXECUTE efetivo para anon e authenticated, inclusive concessões herdadas de PUBLIC, deve ser comprovada. Se houver EXECUTE, manter HOLD e tratar em rodada específica, sem DDL por suposição. Não consultar telefones ou registros de clientes. A consulta pública por protocolo permanece como o contrato.
- **Lovable:** get_project, list_messages e get_database_status retornaram erro interno. A abertura do editor correto por browser foi bloqueada por política de acesso; não tentar contornar. Última evidência visual documentada permanece histórica (Git conectado/em sincronia, preview desatualizado/build falho, 30 mensagens pausadas). Nenhuma tentativa de retomar fila, disparar agente/Max, alterar dados ou publicar. O primeiro erro real de build e a ACL continuam sem acesso.
- **R7:** #19 HEAD `ec6484d59625cd483c4d65f8c0b5d63aad30f978` preservada, empilhada na R1; mergeable=false no retorno consultado. Não integrar automaticamente. Reconciliar depois da homologação R1.
- **Pendente:** nova CI agregada, confirmação de ACL runtime, merge #9 na main, atualização isolada do preview (sem fila), prova de build verde e SHA, publicação pelo Lovable e smoke público. R1 aberta; 0/8 macro-rodadas integralmente homologadas. R2–R8 permanecem no roadmap existente, sem reconstrução. A documentação desta micro-rodada é alteração candidata; não equivale à publicação do produto.

### SQL de inspeção (não executado)

```sql
WITH alvo AS (
  SELECT to_regprocedure('public.get_service_orders_by_phone(text)') AS oid
)
SELECT alvo.oid IS NOT NULL AS existe,
       p.prosecdef AS security_definer,
       CASE WHEN p.oid IS NULL THEN NULL
            ELSE has_function_privilege('anon', p.oid, 'EXECUTE') END AS anon_execute,
       CASE WHEN p.oid IS NULL THEN NULL
            ELSE has_function_privilege('authenticated', p.oid, 'EXECUTE') END AS authenticated_execute,
       CASE WHEN p.oid IS NULL THEN NULL ELSE EXISTS (
         SELECT 1
         FROM aclexplode(COALESCE(p.proacl, acldefault('f', p.proowner))) a
         WHERE a.grantee = 0 AND a.privilege_type = 'EXECUTE'
       ) END AS public_execute
FROM alvo LEFT JOIN pg_proc p ON p.oid = alvo.oid;
```

## Micro-rodada R1 — não interromper a jornada de Ordem de Serviço

- **Base conciliada:** [`0850d6d79f9e2c5c093ee976b252450db2776dec`](https://github.com/hrq16000/precisodeumtecnico_2026/commit/0850d6d79f9e2c5c093ee976b252450db2776dec), main `eb826e68`, #9 mergeable=true, 62 commits à frente/0 atrás. CI [#178](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46335526897) enfileirada.
- **Evidência de falha real:** última CI concluída [#150](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46333369063), SHA 2a3a491: Verify falhou com FAQ 117/120; shards 1/2/4 PASS; shard 3 falhou no clique real em “Consultar uma O.S.” (os-whatsapp-url.spec.ts:94), com trace textual apontando overlay e `smart-location-dialog` interceptando o ponteiro, inclusive no retry. Security, localidades e Lighthouse ficaram skipped. O delta posterior contém correções FAQ em três rotas e E2E de hidratação; não duplicar nem declarar homologado. O componente SmartLocationPrompt ainda não bloqueava nenhuma rota de O.S.
- **Feito nesta intervenção:** acrescentadas as cinco rotas de abertura/consulta de O.S. e aliases ao bloqueio do popup automático, sem alterar GPS nas demais páginas, formulário, localidade informada, histórico, dados, preço, abertura ou consulta por protocolo. O formulário de abertura já possui cidade e bairro próprios; a consulta não requer localização. Os dois cenários de consulta por link continuam exigindo clique real e resultado por protocolo, agora avançam o relógio virtual além dos 5 s do popup e exigem sua ausência. Playwright 1.56 suporta a API de relógio. Nenhum skip, force click ou relaxamento dos gates.
- **Em andamento:** nova CI da mesma PR #9; mudança candidata ainda não validada no navegador real. Não abrir PR concorrente, nem rerun indiscriminado. R7 preservada. 
- **Pendente:** aprovar todos os gates no HEAD resultante, inclusive FAQ e orçamento inicial de JS 358.400 B; ACL runtime, Lovable e publicação continuam bloqueados nos termos acima. Sem merge principal, deploy, fila, Max, despesas Lovable ou mudanças de infraestrutura/banco. R1 aberta; 0/8 macro-rodadas integralmente homologadas.

## Micro-rodada R1 — orçamento JS e atualização de localização do CTA (29/11/2026 BRT)

- **Base/coordenação:** PR #9, `f91c69ff8003852a16750358e94120c201fec3d5`; main `eb826e68`. Escopo reservado e combinado em [checkpoint #7267129344](https://github.com/hrq16000/precisodeumtecnico_2026/pull/9#issuecomment-7267129344). A R7 #19 permanece separada; conferir a base depois deste delta, sem sobrescrever seus commits.
- **Evidência anterior:** [CI #179](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46335752859) Verify, E2E 1/3/4, security e performance-localidades PASS. Shard 2: 167 passed, 1 failed (E1 CTA flutuante sem Pinhais/Centro na leitura inicial), 3 flaky, 1 skipped. Lighthouse desktop: 7/7 rotas acima do teto de 358.400 B de JS, de 394.977 a 443.854 B; mobile não executado por falha desktop. [Artefato Lighthouse](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46335752859/artifacts/15342586054): entry 305.969 B transferidos; Framer Motion/proxy 40.863 B nas duas páginas-polo. Mapa local do bundle revelou cliente Supabase no entry por import estático da rota de consentimento OAuth. Sentry opcional não reduziu o entry no build sem DSN: tentativa descartada, captura existente preservada.
- **Implementação:** rota privada OAuth carrega o mesmo singleton Supabase por import dinâmico somente nas operações da própria rota, preservando sessão, IDs, redirects e aprovação/recusa. Nas duas páginas-polo substituídos wrappers Framer Motion por elementos semânticos com `data-reveal` no motor WAAPI global existente, sem modificar textos, links, SEO ou regras de negócio; conteúdo SSR não depende da animação. CTA flutuante e demais consumidores do hook usam snapshot determinístico SSR e localização persistida sincronizada na hidratação e nos eventos de atualização/storage; IP atrasado não substitui GPS/manual confirmado. Testes E1/C agora aguardam o mesmo estado de URL funcional; E1 também exige atualização real na mesma aba, E2 prova hidratação antes de validar ausência de cidade inventada. Reduced-motion mantém a exigência de zero animações e opacity/duration existentes, aguardando a cessação de transições transientes.
- **Validação focal local:** instalação do lockfile OK; Vite build cliente/Nitro OK. Entry local Brotli (qualidade 4 como preview) 249.245 B, cerca de 56,7 KB a menos que o anterior do Lighthouse, sem o chunk Framer Motion/proxy nas páginas-polo. Chromium/CDP, preview Nitro, contexto frio por rota, requests externos bloqueados, transferência de scripts: Curitiba 346.629; Brasil 337.415; TV Curitiba 339.785; Wi-Fi SJP Centro 338.342; manutenção empresas 345.149; backup empresas 345.144; redes/Wi-Fi 345.140 B — 7/7 abaixo de 358.400 B, não equivale a Lighthouse oficial. Playwright no preview local: C/E1 (com atualização) 2/2 PASS e E2/reduced-motion 2/2 PASS. `git diff --check` dos arquivos de escopo PASS. O pós-build geral local parou por limitação de IPC do tsx (EPERM), não por falha de código; mantém os gates integrais do CI e não inclui artefatos gerados no commit.
- **HOLD:** não merge/publicar com base em estimativa. Nova CI integral necessária no próximo HEAD; exigir Verify, quatro E2E, security, localidades e Lighthouse desktop/mobile sem alterar thresholds. ACL runtime já verificada por leitura de catálogo (anon/authenticated/PUBLIC sem EXECUTE em get_service_orders_by_phone), não repetir nem alterar banco. Produção e preview Lovable ainda da main anterior; sem fila, Max, créditos, Vercel/Neon ou publicação nesta etapa. Próximo: CI do novo HEAD, conciliar delta na R7, resolver apenas falhas concretas, integrar com SHA esperado e publicar via Lovable após QA/GO.

## Delta Rodada 20 — conferência GitHub de 30/11/2026 BRT

- Main observada: `eb826e68df073823193bc34edafa5399f246315c`. [PR #9](https://github.com/hrq16000/precisodeumtecnico_2026/pull/9) agregada R1 aberta, HEAD atual `88722d7ad250905b3878819eeaba7632e00b4e24`, [CI #186](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46343861145) em andamento. Substitui o checkpoint de CI #175, não sua evidência histórica. PR #19 continua empilhada sobre R1, HEAD `44d7da7e5cf33d26683230af89864f50008f4ecf`; preservar separada.
- PR #8 ainda aberta em `1d407d23b690ae3084800cd2d5a3afbe5e402c43`; [CI](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46290464210) Verify PASS, quatro shards E2E FAIL, demais gates skipped. Não integrar isoladamente sem reconciliar #9.
- Sem nova confirmação de preview/publicação neste delta; preservar evidência anterior do editor correto, build falho/preview desatualizado e fila pausada. Não acionar Lovable em lote, não alterar Vercel/Neon, banco ou ACL. Próxima ação: conferir resultado da CI #186 no HEAD vigente; avaliar correções dirigidas com a frente R1, validar ACL runtime e preview no Lovable correto antes de publicação. Nenhum runtime alterado por este registro.

### CI #186 concluída — 30/11/2026 BRT

- [CI #186](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46343861145), HEAD `88722d7ad250905b3878819eeaba7632e00b4e24`: Verify, Security, performance-localidades e E2E shards 1/3/4 **PASS**. Shard 2 **FAIL**: teste diagnostics-ssr (iframe audit-frame /precos ausente após interação) falhou/retry; internal-links no-404 registrou ERR_ABORTED ao abrir /creditos-de-imagens; 169 testes passaram no shard. Reproduzir causa real, sem converter erros em skip.
- Lighthouse mobile curitiba + brasil **FAIL**, 7 medições LCP 4054–4405 ms contra 2500 ms, sem reduzir budget. Gates pós-deploy skipped, nenhum release. Preservar R7 isolada, priorizar correção dirigida da R1 e confirmar preview/ACL no Lovable original. Sem Vercel/Neon.
- Merge ainda bloqueado; delta exclusivo da main em relação ao merge-base consultado era documental (STATUS_EXECUCAO.md). Conciliar o documento com a candidata sem perda de histórico quando a frente R1 aplicar a correção; não reexecutar CI só para alterar a doc enquanto outra frente estiver trabalhando. Revalidar HEAD e mergeability.

## R1 — correção focal do carregamento inicial e navegação | 30/11/2026 BRT

- **Conciliação:** PR #9, base candidata `88722d7ad250905b3878819eeaba7632e00b4e24`, main `17725568032d189c06712841bc0db50a16e2d65a`. Dois commits exclusivos da main, somente atualização append-only deste documento (12 linhas); preservados integralmente com o histórico da R1. Não incorporar #19 (R7), #8 ou outras branches concorrentes. As correções #15/#16 já estão presentes na candidata (robots único em auth, guard GPS e testes comportamentais de analytics/WhatsApp), assim como reduced-motion `793c88b`; não duplicá-las. A ACL do RPC legado foi registrada como verificada no checkpoint de orçamento JS acima (anon/authenticated/PUBLIC sem EXECUTE); evidência documental de outra frente, não nova consulta SQL.
- **Evidência real:** [CI #186](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46343861145) Verify, security, localidades e 3/4 shards PASS; diagnostics-ssr falhou duas vezes por ausência de iframe /precos; internal-links-no-404 acusou ERR_ABORTED após reotimização/reload Vite e passou no retry. Lighthouse desktop aprovado; mobile 7/7 LCP 4.055–4.405 ms versus 2.500 ms. [Relatório Lighthouse](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46343861145/artifacts/15343542234) extraído: FCP simulado 3.155–3.655 ms; LCP ~750–900 ms posterior; CSS Google Fonts bloqueante, dois preloads remotos (~75,8 KB), bundle inicial ~249 KB transferidos. O código ocultava main e seções já pintadas pelo SSR durante 460/680 ms de WAAPI, hipótese causal concreta de atraso, não prova de melhoria mensurada.
- **Implementado (candidata R1):** inicialização de Diagnostics usa o mesmo snapshot da rota que alimenta SSR/input, sem releitura de URL mutável ou timer de 50 ms; teste original preservado. RouteMotion mantém transição SPA; GlobalReveal não volta a ocultar conteúdo já visível ao montar, mas mantém revelação ao scroll e conteúdo dinâmico. Fontes Inter/Plus Jakarta Sans mantidas por @font-face com os mesmos URLs efetivamente carregados no relatório e font-display: swap; retirada da folha externa bloqueante e preloads que concorriam com o caminho crítico. Testes de motion passam a exigir zero fade inicial de conteúdo existente, revelação offscreen/dinâmica, animação SPA e reduced-motion inalterado. Navegação do guard de links repete somente o ERR_ABORTED uma vez e exige resposta HTTP <400 e a mesma inspeção DOM para cada URL; não ignora falha persistente, não reduz lista nem desativa teste.
- **Validação focal local:** guards CTA 55 origens, claims 13 arquivos, dedup SEO 9 regras, FAQ 474 arquivos, diff --check PASS. Bun/dependências do lockfile não disponíveis neste clone, sem afirmar build/Playwright/Lighthouse local. Testes restantes e o limite original de LCP/JS mantidos; executar exclusivamente CI automática do novo SHA. Usar o relatório para confirmar se a intervenção reduziu LCP; se não, investigar critical request chain e JS inicial, sem afrouxar orçamento.
- **Em andamento:** homologação da nova candidata após integração documental da main. R7 #19 permanece isolada e deve adaptar seu motor visual/testes ao contrato de primeira pintura sem fade, sem sobrepor o patch. Padrão universal: conteúdo crítico SSR visível, fonte não bloqueante, testes distinguem reload transitório de 404 real. Adaptável: URLs/fontes e seleção de motion por identidade local. Exclusivo: Diagnostics e evidências de ACL/Lovable deste projeto.
- **Pendente/HOLD:** CI integral (Verify, quatro E2E, security, localidades e Lighthouse desktop/mobile), merge #9 com SHA esperado, confirmar SHA e preview/build no Lovable original, publicar pelo fluxo oficial e smoke do domínio. API Lovable get_project retorna erro interno; nenhuma fila, prompt, Max ou crédito acionados; não usar Vercel/Neon ou mudar banco. Até GO, versão pública anterior preservada. Rollback desta intervenção após eventual merge: revert focal da alteração funcional, preservando documentação e correções de segurança; no Lovable republicar somente revisão anterior comprovada. 0/8 macro-rodadas integralmente homologadas/publicadas; R1 em fechamento.

## R1 — prontidão da consulta de OS e continuidade da homologação | 30/11/2026 BRT

- **Feito:** conferido HEAD candidato `d0a0752bfda3aae476e2ddfce4e7c1e077c915b8`, main `17725568032d189c06712841bc0db50a16e2d65a`, PR #9 (66 commits, 190 arquivos antes desta correção); #17/#18 já integradas à candidata, #15/#16 contempladas, #19 visual continua isolada. A [CI #189](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46347052785) aprovou Verify, Security e shards E2E 1/2/4; shard 3 falhou em 14 testes de OS no helper de prontidão, antes de exercer as assertions de negócio. A espera dependia de `MAIN.animate`, removida intencionalmente na primeira pintura SSR. Mobile Lighthouse: 7 LCP entre 3.307 e 4.424 ms (limite 2.500); CLS 0,147 (limite 0,1); localidades CLS 0,251 (limite 0,1). Desktop e demais evidências devem ser lidos no run; nenhum gate relaxado.
- **Implementado:** `src/pages/StatusOrdemServico.tsx` mantém input, checkbox e envio indisponíveis no SSR até o efeito que restaura/reconcilia consentimento concluir, inclusive quando o storage estiver indisponível. `e2e/support/open-os-status.ts` espera os três controles habilitados, sem monkey patch de WAAPI, sem sleep, sem skip, sem mudar assertions de consulta/consentimento/privacidade. Sem alteração de banco, RPC, contratos, dados ou rota. Padrão reutilizável: SSR visível e controles interativos aguardam prontidão real, não animação. Específico: fluxo de consulta de OS.
- **Em andamento:** nova validação GitHub Actions da candidata após correção focal; conferir shard 3 e manter todos os gates originais. Sem build/teste integral local (dependências/browser não disponíveis); revisão estática do patch e preservação dos specs. Não reexecutar manualmente enquanto a CI automática estiver ativa. Nenhuma mudança na main ou na frente visual concorrente.
- **Pendente / HOLD:** investigar LCP e CLS pelos relatórios recentes (fontes, caminho crítico, elementos que deslocam), confirmar aprovação integral, conciliar main/PRs, integrar #9, conferir mesma revisão no Lovable original, preview/build e publicação; verificar domínio em produção e rollback. A leitura oficial de projeto Lovable retornou erro interno; tentativa no navegador não conseguiu obter estado atual por restrição de acesso. Sem evidência nova de build ou deploy, não publicar cegamente. Sem prompts, fila, Max Mode, Vercel, Neon ou alteração de banco. Crédito Lovable de geração consumido nesta rodada: nenhum acionamento. R1 em fechamento; 0/8 macro-rodadas integralmente homologadas. Rollback focal: reverter este commit na candidata, preservando correções anteriores e documentação.

## R1 — conciliação concorrente, regressão CLS e caminho crítico | 30/11/2026 BRT

- **Conciliação:** detectado avanço remoto da PR #9 de `d0a0752bfda3aae476e2ddfce4e7c1e077c915b8` para `d03b769d9d8b77f047325120b342a8246ffecfd0` (CI #190 [run 46348449027](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46348449027)). A alteração paralela resolve o helper de O.S. dependente de animação com prontidão real dos três controles após restaurar consentimento. Fast-forward da candidata; descartado patch local equivalente, sem PR concorrente nem sobrescrita do trabalho alheio. Main observada `17725568032d189c06712841bc0db50a16e2d65a`; #19 visual permanece isolada.
- **Evidências:** [CI #189](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46347052785) Verify, Security e E2E 1/2/4 PASS, Lighthouse desktop PASS. E2E 3 FAIL 14 casos na espera do helper, já tratado pelo commit paralelo. Lighthouse mobile 7/7 LCP 3.306–4.424 ms (limite 2.500), CLS /assistencia-tecnica 0,147; localidades FAIL CLS RJ 0,250597. O [relatório de localidades](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46347052785/artifacts/15344214465) atribui 0,24247 do CLS do RJ a carregamento tardio de Inter e Plus Jakarta Sans; dock residual 0,00813. [Relatório desktop/mobile](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46347052785/artifacts/15344896787): /assistencia-tecnica FCP simulado 3.905 ms, LCP 4.055 ms (observado 153 ms), index JS 249.110 bytes transferidos, fontes 75.765 bytes e logo 39.365 bytes transferidos. O orçamento de JS desktop já passou; não trocar o agrupamento de chunks sem medição.
- **Implementado:** `font-display: optional` nas duas fontes existentes, sem restaurar folha CSS remota bloqueante/preloads; usa fallback de sistema estável em visita fria/lenta, fontes de marca quando disponíveis no período inicial, evitando troca tardia. Logotipo WebP existente redimensionado de 899×278 para 450×139 (39260 → 20502 bytes, −47,8%), suficiente para altura CSS máxima 44 px a DPR 3; PNG original preservado e dimensões intrínsecas declaradas para reservar espaço. Não alterar textos, identidade, SSR/hidratação, analytics, segurança ou budgets. Adicionado E2E sem JavaScript que exige heading SSR visível e controles de consulta indisponíveis antes da hidratação; todos os 14 testes comportamentais existentes preservados.
- **Validação focal:** guards CTA (55 origens), claims (13 arquivos), deduplicação SEO (9 regras), FAQ (474 arquivos) e git diff --check PASS. Sem dependências/Bun locais; novo E2E e impacto de LCP/CLS ainda dependem da CI do novo SHA. Não repetir CI manual. A alteração de fontes responde a causa comprovada do CLS, não constitui prova de LCP aprovado. Se LCP continuar vermelho, investigar FCP crítico e grafo JS/bundle real sem afrouxar limites; não reimplementar a O.S. nem reverter privacidade para obter aprovação.
- **Padrões:** universal — CLS por troca tardia de fonte, dimensionamento intrínseco, controles SSR indisponíveis até estado restaurado e conciliação por SHA esperado; adaptável — escolha de fallback e tamanho/DPR de imagem; exclusivo — ativos, URLs, orçamento e PRs deste projeto.
- **HOLD:** nova CI integral no HEAD efetivo, confirmar todos os gates, main e #9 sem divergência, Lovable original sincronizado com SHA integrado e preview/build íntegro, publicar e executar smoke público. Estado de produção não foi alterado nesta rodada; nenhuma fila, prompt, Max, Vercel/Neon, alteração de banco/ACL ou acionamento de créditos Lovable. Rollback focal após eventual integração: revert do patch de fontes/logo/teste, preservar correção O.S. do commit paralelo e documentação; republicar revisão anterior apenas após identificar SHA publicado. R1 em fechamento; 0/8 macro-rodadas integralmente homologadas.

## Conciliação de PRs empilhadas — 30/11/2026 BRT
- #15 e #16 encerradas por supersessão (não por merge independente), após confirmar que o delta integral de quatro arquivos está presente em #9 HEAD `1c7d7904ed8e264d49fdb6ca462de271d8e0522e` com identidade exata de blobs: `src/pages/Auth.tsx` `2d6b2d82e19d62815c50fb36a163c0a258828c1d`; `.github/workflows/ci.yml` `c94b769cbf898abf81d8f278a7fe8b4b0285850f`; `src/lib/analytics.test.ts` `71c703ff5ec7a89cebe6a46e896c63e51835da01`; `src/lib/waAudit.test.ts` `23e5790bf80733b32a5112a64c7a4ca41df662c9`. [#15](https://github.com/hrq16000/precisodeumtecnico_2026/pull/15#issuecomment-7268199859) e [#16](https://github.com/hrq16000/precisodeumtecnico_2026/pull/16#issuecomment-7268200511). Histórico e branches preservados, não reaplicar os patches.
- #9 [CI #191](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46348619404) em andamento na conferência; #10 continua aberta: CI 46327750569 falhou nos quatro shards E2E, seis arquivos próprios não coincidem integralmente com a #9. Não integrar a versão antiga nem recriar PR; conciliar o delta social SSR após R1 estabilizar.
- Feito: eliminar duas PRs redundantes. Em andamento: R1 #9. Pendente: CI e ACL runtime, delta #10, sincronização de preview e publicação do Lovable original. O conector ainda retorna erro interno; não autoriza fila/Max ou publicação de prévia desatualizada. Nenhum deploy ou alteração funcional nesta intervenção; somente GitHub + Lovable.


### Continuação — #10 reconciliada como teste sobre R1
- Comparação semântica confirmou que a #9 já contém `staticRouteHead(STATUS_OS_SEO)` para os dois aliases e `metadataFromRoute` como guarda única de metadados. Não reaplicar a implementação antiga da #10. Merge na própria branch existente: `96a09053b8b8fd6a857f9467ea610e7b16669e5f`, base alterada para a branch de #9 no HEAD `1c7d7904ed8e264d49fdb6ca462de271d8e0522e`; 0 atrás, 3 à frente, apenas `e2e/route-seo-ssr.spec.ts` (+27 linhas). Runtime R1 preservado. Sintaxe Node PASS; CI novos runs [46349879699](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46349879699) e 46349878925 enfileirados no readback. A #10 está mergeable, mas não homologada/mergeada/publicada.
- #9 CI #191 parcial: Verify, E2E 1/3/4 e performance-localidades PASS, Lighthouse mobile FAIL em 7 URLs, LCP 3.352–4.289 s (limite 2.500 ms); desktop PASS, shard 2 e security ainda em andamento na consulta. Preservar a correção de fontes e imagem do agente atual, focar perfil LCP/JS por rota sem relaxar gates. Sem deploy, fila, Max ou hosting alternativo. Próxima ação: consolidar #10 em #9 somente após CI, alinhar R1 à main e publicar no Lovable após homologação.

### CI #191 — resultado final confirmado em 30/11/2026 BRT

- SHA `1c7d7904ed8e264d49fdb6ca462de271d8e0522e`: [CI #191](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46348619404), Verify, Security (incluindo guard GPS) e quatro shards E2E e performance-localidades SUCCESS. Desktop Lighthouse PASS; única etapa obrigatória reprovada Lighthouse mobile. Log: assistência técnica Curitiba 4.289 ms, assistência técnica 3.957, TV Curitiba 3.955, Wi-Fi SJP Centro 3.906, manutenção preventiva 3.958, backup empresas 3.352, redes/Wi-Fi 3.963 (todos acima de 2.500 ms). Preservar aprovações de #15/#16, já absorvidas; não reaplicar nem repetir os testes sem alteração material. #10 reconciliada em branch própria por frente paralela; respeitar seu CI.
- Próxima ação: medir o caminho crítico mobile em um recorte de cada rota; identificar elemento LCP e render delay/rede antes de alterar. Não aumentar o piso, ocultar conteúdo, ou mexer em R7 concorrente. Conector Lovable do projeto original voltou a retornar erro interno na consulta; nenhuma promoção simulada. Publicar após merge e preview exata, exclusivamente GitHub + Lovable.

## R1 — micro-rodada dirigida ao chunk inicial, 30/11/2026 BRT
- Artefato [15345259787](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46348619404/artifacts/15345259787) SHA-256 `bd4a42654592ee17ba6c4b1b81ca4a26a1ee616b3644b2f637ec6c494c034547`. Sete relatórios mobile: entry 249.067 B transferidos, 79.443–80.400 B de JS não utilizado, 25–36 scripts, folha CSS 23.968 B; FCP simulado 3.202–3.988 ms e LCP 3.352–4.289 ms. O coletor de elemento LCP/render-blocking falhou `frame_sequence` em 7/7; LCP observado sem throttling 149–395ms não substitui gate simulado. Não atribuir a uma imagem nem alterar orçamento. O maior chunk comum merece redução dirigida.
- **Feito na candidata R1:** importação dinâmica de `@sentry/react` quando DSN configurado, sem SDK carregado na ausência de DSN. Inicialização única concorrente, captura inicial aguardando init (limite 20 em memória), handlers antes do envio e filtro de qualificação preservados. Exportação SentryErrorBoundary sem consumidores confirmados no Git, removida. Sem alteração de root, rotas, CSS, triagem, contrato comercial, tracking ou dependências. Teste local com Node 24 e mock do SDK: sem DSN/sem import, init único, captura inicial/tardia, tags sanitizadas, redaction, limite 20 PASS; adicionados 4 casos Vitest (CI real necessária). A decisão deve ser medida pelo build/chunk e Lighthouse, não presumida.
- **Conciliação:** main `1644dcc5ff58323aafdc85160c185f35e3c776e5` avançou somente 16 linhas de documentação após merge-base; preservei cada seção da candidata e acrescentei o delta documental exato da main. #10 e R7 no próprio escopo, sem alteração. **Em andamento:** CI automática da #9 no novo SHA, observar JS e LCP. **Pendente:** gate integral, conciliar #10 já testada, validar ACL/preview Lovable original, integrar main e publicar uma vez. Nenhum Vercel, fila/Max, dados reais, novo serviço ou dependência paga.

## R1 — medição do entry para desbloquear Lighthouse | 30/11/2026 BRT

- **Feito:** CI [#191](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46348619404) confirmou Verify, Security, 4 E2E e localidades PASS, incluindo correção anterior de OS; apenas Lighthouse mobile FAIL. Conciliação posterior `d3f3855d8632b0353c6a6c0344278aca28b00e08`, main `1644dcc5ff58323aafdc85160c185f35e3c776e5`, contém carregamento dinâmico do SDK Sentry, sem perder histórico. [CI #197](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46351004740): Verify, E2E 1/2/3/4 e localidades PASS, security em andamento na consulta; Lighthouse mobile FAIL (sete LCP 3.351–4.294 ms, limite 2.500; Curitiba TBT 302 ms contra 300). Submissões/smoke pós-deploy skipped. [Artefato 15346487326](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46351004740/artifacts/15346487326): em /assistencia-tecnica entry 249.154 B transferidos (CI #191 249.067), 80.429 B estimados não usados, Layout 32.282 B, fontes 75.765 B, FCP 3.352 ms, LCP 3.502 ms, CLS 0,046. Sete páginas mobile FCP 3.201–3.994 ms; CLS 0–0,046. A tentativa Sentry não reduziu o entry, daí a necessidade de medir composição antes de alterar agrupamento de chunks. Não confundir estimativa Lighthouse com bytes de código-fonte.
- **Conciliação #10:** CI #194 falhou no shard 2 (diagnostics-ssr) e Lighthouse; trace/snapshots do [artefato 15346555836](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46349879699/artifacts/15346555836) mostram iframe /precos presente no snapshot posterior à janela de 5 s, inclusive resultado coletado no retry. O teste passou na CI #197 de #9. Não alterar timeout, assertions ou implementação apenas por falha da base antiga; #10 continua separada aguardando integração e validação sobre R1. #8/#11/#19 preservadas, não reaplicar.
- **Implementado:** plugin Vite build-only `scripts/vite-bundle-breakdown.ts`, habilitado na configuração existente sem novo pacote. Emite no log `[pdt-bundle]` para o entry index, tamanhos renderizados atribuídos por pacote/grupo de src, contagem de módulos/imports e comprimento do código; no máximo 25 grupos por entry. Não emite asset público, não altera chunks, sourcemaps, SSR, CLI, regras de negócio ou budgets, não inclui caminhos absolutos. Simulação focal em Node 24 com bundle fictício: agrupamento de pacote scoped, Bun, caminho Windows, ordenação, filtro de entry, ausência de mutação/caminho absoluto PASS (não equivale a build real). Próximo build deve indicar quais dependências efetivamente pesam; não assumir que alterações hipotéticas de triagem ou motion vão melhorar LCP. Padrão reutilizável: atribuir custo por dependência antes de otimizar, usar dados reais e medidas comparáveis.
- **Em andamento:** CI automática da candidata com medição de build. Confirmar log, escolher uma única intervenção no maior grupo evitável, preservando captura inicial de CTA, SSR, privacidade e contratos de triagem. Não repetir CI manual nem criar PR concorrente. Verificar Security #197 quando concluir; sem novos testes amplos além dos automáticos.
- **Pendente / HOLD:** aprovar LCP/TBT mantendo limites, conciliar #10 e main, integração #9, Lovable original sincronizado com SHA e preview/build íntegro, só então publicar e smoke. API get_project do Lovable original retornou novamente erro interno -32603 nesta sessão. Publicação manual anterior confirmada pelo proprietário/documentação da #19 não inclui a candidata #9 ainda fora da main; não afirmar que a publicação do Lovable em si está indisponível. Sem Vercel, Neon, fila/Max, migração de banco ou acionamento de créditos. 0/8 macros integralmente homologadas; R1 em fechamento. Rollback focal: retirar plugin e sua chamada da configuração, preservando registros e alterações anteriores.

## R1 — fontes locais e conciliação do diagnóstico de bundle | 30/11/2026 BRT
- **Resultado final da CI #197** ([run 46351004740](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46351004740), SHA `d3f3855d8632b0353c6a6c0344278aca28b00e08`): Verify, os quatro shards E2E, Security, localidades e Lighthouse desktop PASS. Mobile FAIL em sete rotas: LCP 3.351–4.294 ms (limite 2.500), Curitiba TBT 302 ms (limite 300). [Artefato Lighthouse](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46351004740/artifacts/15346487326): entry 249.154 B transferidos (sem redução mensurável após Sentry), FCP simulado 3.201–3.994 ms, LCP observado /assistencia-tecnica 168 ms; cadeia crítica HTML → CSS → dois requests remotos fonts.gstatic.com (48.464 + 27.301 B transferidos). A ferramenta de elemento LCP/render-blocking falhou `frame_sequence`; não inferir causa única do atraso. [Localidades](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46351004740/artifacts/15346044213): Rio de Janeiro CLS 0,008 e LCP 1.028 ms, gate aprovado, intervenção anterior de CLS preservada.
- **Conciliação:** PR #9 avançou para `9dd70feedf3d316378d2a1b333887a1d39b54871` com plugin de medição de composição do bundle Vite e registro de diagnóstico de outro chat (CI #200). Fast-forward sem conflito; preservar integralmente o plugin e a análise de #10; main `1644dcc5ff58323aafdc85160c185f35e3c776e5`. #15/#16 supersedidas, #17/#18 já na agregadora; #8/#10/#11/#19 permanecem separadas.
- **Implementado:** fontes Inter e Plus Jakarta Sans hospedadas no próprio artefato público (`public/fonts/*.woff2`), preservando famílias, pesos variáveis (100–900 e 200–800), fallback e `font-display: optional`. Retira a origem externa e seu preconnect do caminho crítico sem adicionar pacote, dependência de runtime ou host. Tamanhos reais dos arquivos: Inter 45.332 B e Plus Jakarta Sans 25.104 B, total 70.436 B; comparação com 75.765 B transferidos dos dois requests remotos é aproximada (inclui overhead HTTP). Não confundir redução de dependência externa com aprovação de LCP ou redução do JS.
- **Proveniência/licenciamento:** Google Fonts [commit 5026800714d07231937d92eb4cceabf06e05d74e](https://github.com/google/fonts/tree/5026800714d07231937d92eb4cceabf06e05d74e), `ofl/inter/Inter[opsz,wght].ttf` versão 4.001, `ofl/plusjakartasans/PlusJakartaSans[wght].ttf` versão 2.071. Conversão FontTools para WOFF2 Latin: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD; Inter opsz fixado no default 14 (pedido histórico só de wght), manter variação de peso. Fontes são subsets da mesma família, não cópias binárias das URLs antigas. Licenças SIL OFL 1.1 originais acompanham cada fonte; caracteres não cobertos usam fallback de sistema existente.
- **Validação focal:** abrir ambos os WOFF2 pelo FontTools, conferir eixos variável e glifos PT-BR/acentos/moeda, presença das licenças e ausência do host remoto no root/CSS: PASS. Guards CTA 55 origens, claims 13 arquivos, SEO dedup 9 regras, FAQ 475 arquivos, diff --check PASS. Não executar suite local sem dependências; utilizar CI automática do novo SHA e dados do plugin já conciliado. Nenhum gate reduzido. Universal: eliminar DNS/TLS de fontes externas com licença e cobertura verificada; adaptável: subset/idiomas e pesos; exclusivo: identidade tipográfica e budgets PDT.
- **HOLD:** verificar novo HEAD, todos os gates, medir composição e LCP/TBT real, resolver somente eventual grupo evitável (sem atrasar CTA obrigatório), integrar #9 na main após GO, confirmar SHA/preview no Lovable original, publicar e smoke. Conector Lovable retornou erro -32603 novamente; produção anterior e ACL preservadas, sem publicar nesta intervenção. Zero geração Lovable, sem fila, Max, Vercel, Neon ou mudança de banco. Rollback focal: reverter somente alteração das fontes locais e restaurar CSS anterior/remoção de preconnect, preservando plugin, evidências e correções de segurança. 0/8 macro-rodadas integralmente homologadas.

## R1 — segmentação do catálogo SEO por rota | 30/11/2026 BRT | referência PDT-R1-20261130-SEO-ENTRY

- **Feito / evidência:** [CI #200, Verify](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46352517199/job/141629046870) executou com sucesso o plugin `[pdt-bundle]`: entry index 814.779 caracteres de código (bundle minificado reportado pelo build separadamente: 837,96 kB / gzip 253,17 kB); 280 módulos, 13 imports estáticos, 105 dinâmicos; grupos por renderedLength: react-dom 454.300, src/data 347.375, router-core 120.407, src/lib 58.576, src/routes 55.931, sonner 53.271. RenderedLength pré-minificação não é tamanho de transferência nem decomposição aditiva do código minificado. A medição fundamenta tratar catálogos globais, não retirar React/roteador. Fontes locais do agente paralelo preservadas no SHA `81745faadaa87b0887f9750535e9627b3a638820`, CI #201 [46352741749](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46352741749) Verify e E2E4 PASS, demais pendentes na consulta. Main `1644dcc5ff58323aafdc85160c185f35e3c776e5`, sem merge.
- **Implementado:** nas 15 rotas públicas que importavam estaticamente `catalogRouteHead`, carregar via `loader` da própria rota e fornecer o mesmo objeto serializável ao `head({ loaderData })`. As funções `keywordServiceHead` e `enterpriseGuideHead` existentes são preservadas byte a byte; seus catálogos `keywordServices`, `enterpriseGuides`, `enterpriseLandings` não precisam ser carregados por esse caminho em rota não correspondente. O loader é aguardado no SSR antes do head e pode usar loaderData na hidratação/navegação. Não modificar preços, conteúdo, canonical, FAQ, breadcrumbs, consentimento ou CTA. App continua TanStack Start, sem novo pacote e sem alterar Vite chunking manual. Potencial de redução a medir (fontes TypeScript dos 3 catálogos ~134 KB; não prometer redução exata do bundle, pode haver outros consumidores). Novo E2E focal SSR/hidratação em uma rota de serviço e uma empresarial, sem remover ou afrouxar testes existentes. **Escopo concorrente:** não tocar os heads de localidades ou PR #10/#19 nesta intervenção.
- **Em andamento:** CI automática da alteração, conferir Verify/SSR, guard SEO e Lighthouse, comparar log `[pdt-bundle]` no mesmo protocolo antes/depois. Validação estática via diff e verificação das 15 rotas; build real e E2E somente CI. Se a redução não for comprovada, examinar `cityServiceFaqHead`, outras referências aos catálogos e atribuição por módulo, não aplicar agrupamento manual às cegas.
- **Pendente/HOLD:** homologar mobile LCP <=2.500 ms/TBT <=300 ms e demais gates, conciliar #10 e main, integrar #9, confirmar Lovable original sincronizado e preview íntegro, publicar e smoke; #19 visual permanece separada. Projeto original exclusivamente GitHub + Lovable, sem Vercel/Neon, fila, Max, geração, migração de banco ou segredos. Publicação anterior não inclui #9. Rollback focal: reverter loaders desta intervenção, restaurando heads estáticos, preservando fontes, plugin, registro e correções anteriores. Progresso 0/8 macros integralmente homologadas; R1 em fechamento. Código de continuidade: **PDT-R1-20261130-SEO-ENTRY**, consultar HEAD real antes de retomar, não refazer auditoria.

## Conciliação documental da main — referência PDT-R1-20261130-SEO-ENTRY

- Main avançou documentalmente de `1644dcc5ff58323aafdc85160c185f35e3c776e5` para `277fbc0142328a98ede856f1d2e00a3dd9800784` durante o envio de `83b2fc554b9169a93aee67867aef6c487262cf2e`. Comparação 3 commits exclusivos, apenas STATUS_EXECUCAO.md, 11 linhas adicionadas, zero removidas. Preservado o conteúdo da candidata e transcritos os acréscimos da main abaixo (títulos/estado histórico conforme registrados, sem atribuir CI divergente ao SHA atual). Nenhum delta funcional da main; integração documental por merge não destrutivo; CI do HEAD final é a referência para homologação.

### CI #192 — reconciliação de resultados (30/11/2026 BRT)
- HEAD `d3f3855d8632b0353c6a6c0344278aca28b00e08`, [CI 46351004740](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46351004740): e2e (3): success; e2e (2): in_progress; verify: success; e2e (4): success; e2e (1): success; security: in_progress; lighthouse: failure; performance-localidades: success. Lighthouse desktop PASS; mobile FAIL [log](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46351004740/job/141625829389): 7/7 LCP acima de 2.500 ms (4.294, 3.502, 3.502, 3.950, 3.955, 3.951 e 3.351 ms na mesma ordem da #191); assistência Curitiba TBT 301,98 ms vs limite 300. Nenhuma falha CLS reportada nesse gate. Não repetir regressões OS já aprovadas na #191; a #10 foi reconciliada como teste sobre #9 por outra frente. Próxima intervenção: perfis reais mobile, elemento LCP, render delay e rede nos relatórios; respeitar atuação paralela e conservar testes/contratos. HOLD sem merge/publicação candidata. Exclusivamente GitHub/Lovable, sem nova infraestrutura, fila ou Max.



### Continuidade conciliada — editor original e CI #197–201 (30/11/2026 BRT)
- **Feito:** preservados os avanços paralelos da #9: CI #197 (`d3f3855d`) Verify, Security, 4/4 E2E, localidades e desktop PASS; mobile LCP 3.351–4.294 ms e TBT Curitiba 302 ms reprovados nos limites existentes; a composição do entry não diminuiu com lazy Sentry (249.154 bytes transferidos). Commit `9dd70fee` instrumenta composição no build; `81745faa` localiza fontes Inter/Plus Jakarta Sans. Não reimplementar esses deltas nem confundir código com ganho LCP medido.
- **Sincronização confirmada independentemente:** histórico do editor original mostra “docs: preserve CI checkpoint without branch merge conflict” em 30/11 1:19 BRT, correspondente à main observada `517723ce1414b5195dbeb59a520958098c857a2b`; prévia possui materialização e botão Publicar indica alterações não publicadas. Fila de 31 mensagens pausada; não clicar em Resume queue nem enviar prompts. Isso comprova o sincronismo da main, NÃO o merge ou a publicação da R1. Conector get_project retornou -32603; a interface oficial estava acessível nesta conferência.
- **Em andamento:** [CI #200](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46352517199), Verify e shard 1 já PASS, demais jobs aguardando na consulta; [CI #201](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46352741749) automática da candidata `81745faadaa87b0887f9750535e9627b3a638820`, aguardando. #10 `96a09053b8b8fd6a857f9467ea610e7b16669e5f`: [CI #194](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46349879699) Verify/3 shards/localidades PASS; shard 2 diagnostic SSR falhou por iframe audit-frame ausente na janela de 5 s, Lighthouse reprovado; não atribuir ao delta de metatags nem enfraquecer teste. Diagnóstico SSR passou na #197 de R1; conciliar só o teste social sobre a versão homologada.
- **Pendente/GO:** CI verde do SHA R1, preservar #19, reconciliar delta #10, integrar main, confirmar revisão materializada do runtime e publicar uma vez no Lovable original; smoke/rollback. Nenhum novo build, deploy, gasto Lovable, Max, fila, Vercel ou Neon acionado nesta conferência. Produção R1 não confirmada. Conhecimento reaproveitável: fonte local e medição do entry são técnicas adaptáveis; não replicar configuração do host nem dados/preços entre marcas.

### R1 — investigação do critical request chain e preload local (30/11/2026 BRT)
- **Feito/medido:** [CI 46355340741](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46355340741), HEAD `9f44908c7a8be69324d915261211e6fab0f37fa3`, Verify, Security, 4/4 shards E2E, performance-localidades e Lighthouse desktop PASS. Mobile LCP 3.603–3.960 ms em 7 rotas (limite 2.500); Curitiba também aviso Time to Interactive de 4.376 ms acima de 4.000 ms conforme log. [Artefato Lighthouse 15348792385](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46355340741/artifacts/15348792385) SHA-256 `58d065593406f0f311fa4f37d598e85bfa015d50be29367bcc3644f57d9a40d8`, 7 LHR mobile consultados. Em /assistencia-tecnica, FCP simulado 3.604 ms e LCP 3.754 ms, observado sem simulação 102 ms, cadeia crítica HTML → CSS (23.871 bytes) → Inter (45.437 bytes) e Plus Jakarta Sans (25.209 bytes). Auditoria de elemento LCP indisponível por erro frame_sequence do Lighthouse 12.1; não inferir o elemento.
- **Implementado nesta candidata:** duas preloads WOFF2 locais no head SSR, antes de appCss, crossorigin anonymous para compatibilidade com requisição CSS. São as fontes já utilizadas, versionadas e licenciadas; não alterar CSS font-display, identidade, dependências, SEO, consentimento, thresholds ou host. Adicionado teste SSR dirigido de unicidade e atributos em Home e duas rotas do gate. Sem alteração nos arquivos próprios de #10/#19. Hipótese: remover a descoberta serial de fonte; ganho Lighthouse ainda não medido, não declarar aprovado.
- **Em andamento:** CI automática do novo HEAD, validar head real, reutilização de recurso e comparação mobile/desktop; reverter apenas este delta se regredir. **Pendente:** LCP/CI integral, conciliação com main, sincronismo no Lovable original, publicação única e smoke. Nenhuma promoção, Vercel, Neon, Lovable fila ou Max.

### R1 — isolamento dos catálogos de serviços e localidades no carregamento inicial (30/11/2026 BRT)
- **Feito/medido:** [CI #203](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46355340741) do SHA `9f44908c7a8be69324d915261211e6fab0f37fa3`: Verify, Security, 4/4 E2E, performance-localidades e Lighthouse desktop PASS; 7 rotas mobile LCP 3.603–3.960 ms vs 2.500 ms; sem falha TBT/CLS. Log `[pdt-bundle]`: grupo src/data 221.312 vs 347.375 caracteres renderizados (-36,3%, NÃO bytes de transferência); entry gzip 249,64 vs 253,17 kB (-1,4%). Artefato 15348792385: LCP/FCP simulados em Curitiba 3.960/3.810 ms e transferência entry 245.585 bytes; auditoria do elemento LCP indisponível (frame_sequence). Não afirmar causa única. Preservado commit paralelo `49a8db7cfb0224b35e7d3e91efdaf71038fff023` (preload de fontes locais, [CI #204](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46358504525) inicialmente queued).
- **Implementado:** separar o head /servicos e OfferCatalog do head comum; função existente idêntica, teste unitário aponta ao novo módulo. Converter 8 rotas próprias (servicos.index, regioes.$city.index, servico-em.$city.$service, servicos.$servico.curitiba, 3 rotas regionais de serviço e atendimento-nacional.$slug) para loader dinâmico do head; FAQ/schema continuam usando os mesmos dados, slugs, validações e componentes. Mantidas funções originais de FAQ, preços, consentimento, CTAs e roteamento. Medição de build passa a listar até 15 módulos src/data do entry por comprimento renderizado, com caminhos relativos; não modifica chunking nem gera artefato público. E2E dirigido para paridade SSR/hidratação OfferCatalog e FAQ nas duas rotas, sem ajustar limites ou remover testes. Nenhum novo pacote, host, banco, API, dados ou alteração nas PRs #10/#19.
- **Em andamento:** CI #204 avalia preload independentemente; CI da nova candidata valida o delta combinado. Verificar build, head/SSR, E2E, performance e ranking dos módulos de dados; redução atual ainda é hipótese. A comparação estática preserva o corpo de servicosHead e as expressões/rotas existentes, CI é necessária para comprovar runtime. Se não aprovado, usar evidência por módulo e reverter somente delta que regredir; não repetir auditorias já aprovadas nem alterar gates.
- **Pendente/HOLD:** 0/8 macro-rodadas integralmente homologadas; R1 em fechamento; CI integral do HEAD, conciliar teste #10 e main, integrar #9, confirmar revisão no Lovable original e publicar uma vez, smoke em produção e rollback. #19 visual permanece separada. Versão anterior preservada; sem merge/publicação candidata, Lovable fila/Max, Vercel, Neon ou gasto Lovable. Referência de continuidade **PDT-R1-20261130-SEO-LOCAL**. Padrão reutilizável: loaders de metadados por rota com paridade SSR + atribuição de módulos por build, adaptar ao framework e não acoplar repositórios.

### R1 — LCP observado e otimização lossless do favicon (30/11/2026 BRT)
- **Feito/medido:** [CI #205](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46358991985) do SHA `1f6658a38281b6c696dfd0b858d5ea78a9a0a287`: Verify, 4/4 shards E2E, performance-localidades e Lighthouse desktop PASS; em consulta, Security em execução. Lighthouse mobile FAIL em 7/7: LCP 3.838, 3.655, 3.972, 3.201, 3.356, 3.358 e 3.353 ms (ordem Curitiba, Brasil, TV, Wi-Fi bairro, preventiva, backup, redes); 6/7 melhoraram vs #204, TV regrediu, nenhum TBT/CLS fora do limite. Entry gzip 203,91 vs 249,68 kB (-18,3%); src/data 41.413 vs 221.312 caracteres renderizados (-81,3%, não transfer bytes). Relatório SHA-256 `050980e071e50ca8ea2523ac863887efd745c22015d5cc25f11a5e105e287e8c` em [artefato #205](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46358991985/artifacts/15349918237); Curitiba entry ~201 kB, favicon 32.145 bytes transferidos, CSS 23.871, fontes 70.646, logo 20.607. Erro frame_sequence impede identificação do elemento LCP; FCP/LCP simulados em Curitiba 3.238/3.838 ms, observados 414/414 ms, não intercambiáveis. Comparação #204: favicon 32 kB, preload eliminou cadeia CSS→fontes, gate mobile permanecia FAIL.
- **Implementado:** reencodar o ICO original apenas com compressão PNG lossless dentro do mesmo contêiner. 32.038 → 6.225 bytes (-80,6% no arquivo), frames 16/32/48/64 px e pixels RGBA idênticos em todos os tamanhos (verificação Pillow). SHA-256 novo `a16b67c85ba39fec70ad6b9bfc367e410d5aaab6de75c4975c401fc115fbcfd4`. Mantém URL e identidade; efeito LCP ainda desconhecido. A CI recebe um diagnóstico Playwright em duas rotas do preview já existente, viewport 390px, CPU4, rede 150ms/1,6Mbps, sem interação, cache desabilitado e terceiros bloqueados, observação PerformanceObserver de LCP e tempos de recursos. Não coleta texto, HTML, IDs, parâmetros ou dados privados. Logs [pdt-mobile-profile] são diagnóstico separado do Lighthouse, sem substituir seus resultados ou limites. Novos passos não alteram os gates atuais; falha no diagnóstico não afrouxa nenhuma asserção existente. Sintaxe JS após suprimir tipos do script e YAML verificadas localmente; execução Chromium na CI ainda pendente. Nenhum pacote novo ou mudança de app, rastreamento, banco, SEO, domínio, #10/#19.
- **Em andamento:** aguardar resultado Security da CI #205 e CI automática do novo SHA. Registrar elemento LCP/recursos do diagnóstico antes de novas intervenções, medir favicon servido no build e comparar Lighthouse no protocolo original. Rollback: reverter apenas ICO e script/step deste commit se necessário. Sem duplicar tentativas anteriores.
- **Bloqueado/HOLD:** mobile LCP >2.500ms; consulta read-only get_database_status do Lovable original retornou -32603 novamente, ACL runtime de public.get_service_orders_by_phone(text) não homologada, sem SQL/migração. Main permanece `277fbc0142328a98ede856f1d2e00a3dd9800784`; liberar #9 depois dos gates, conciliar #10, sincronizar e confirmar Lovable original, publicar e smoke; #19 permanece posterior. 0/8 macro-rodadas integralmente homologadas. Nenhuma alteração de produção, Vercel/Neon, Max, fila ou créditos Lovable. Referência **PDT-R1-20261130-LCP-PROBE**.


## R1 — CI #206, LCP simulado e diagnóstico de elemento final | 30/11/2026 BRT

- **CI #206** ([run 46360721888](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46360721888)), HEAD `0a7999b0609e77c82d1d9fc1e27b810244b03d6d`: Verify PASS; E2E shards 1/3/4 PASS e o step de teste do shard 2 PASS (job ainda em pós-limpeza na última consulta); performance-localidades PASS; gates de segurança concluídos com sucesso (job ainda em Complete job); Lighthouse desktop PASS e mobile FAIL. O run geral ainda estava `in_progress`, portanto não declarar CI integral concluída.
- **Lighthouse mobile (7/7 falhas LCP; limite inalterado 2.500 ms):** Curitiba 3.815 ms; assistência técnica 3.602 ms; reparo Smart TV 3.606 ms; Wi-Fi SJP/Centro 3.304 ms; manutenção preventiva 3.454 ms; backup 3.456 ms; redes/Wi-Fi 3.454 ms. CLS uniforme ~0,046 e TBT 1–115 ms, dentro dos limites. Lighthouse desktop e scripts/resource budgets passaram.
- **Causa da ausência de atribuição:** os relatórios Lighthouse 12.1.0 apresentam erro no audit `largest-contentful-paint-element`: `RootCauses` falha ao ler `frame_sequence`. No relatório Curitiba, FCP/LCP simulados = 3.215/3.815 ms; os valores observados sem simulação = 414/414 ms. Não tratar métricas observadas como substitutas do gate simulado. O erro de atribuição não apaga a falha LCP.
- **Diagnóstico auxiliar anterior:** [`profile-mobile-lcp.ts`](../scripts/profile-mobile-lcp.ts) registrava apenas o primeiro candidato e terminava 2,5 s após esse evento (1.064 s na rota Curitiba; 964 ms em Smart TV), podendo encerrar antes de um candidato maior tardio. Não identificava classes do elemento. O favicon lossless foi reduzido 80,6%, mas o LCP móvel permaneceu praticamente inalterado; favicon não é causa comprovada.
- **Correção diagnóstica desta micro-rodada:** observação fixa de 6 s após navegação, sem interação/scroll; alinhamento da viewport ao preset mobile Lighthouse (412×823, DSF 1,75), RTT 150 ms, throughput DevTools equivalente; loga somente tag, até 8 classes do elemento, tag/classes do pai, dimensão de viewport e métricas/recursos locais. Continua bloqueando terceiros e omitindo texto, HTML, IDs, query strings e dados privados. É diagnóstico DevTools separado; não substitui Lantern/Lighthouse, não altera runtime, não muda limite nem remove gates.
- **Próximo passo:** CI nova deve revelar o candidato LCP final e suas classes nas duas rotas. Só então alterar o caminho crítico comprovado (fontes, conteúdo, imagem ou recurso) e reexecutar Lighthouse mobile/desktop, E2E e segurança. Não mudar `throttlingMethod`, budget ou threshold para obter PASS sem decisão fundamentada. R1 permanece HOLD; PR #9 aberta, main/produção intactas; ACL runtime do RPC legado continua não verificável porque `get_database_status` do projeto Lovable correto retorna erro interno. Nenhuma publicação funcional nesta rodada.


## Recebimento da ordem visual e conciliação direta — 30/11/2026 05:54 UTC

### Feito nesta rodada
- Lidos os dois anexos do proprietário: autorização para melhorar/publicar a Home e ordem de evolução visual contínua. Orientações conciliadas com README, AGENTS, roadmap e este histórico; a autorização não elimina os gates nem permite sobrescrever a frente reservada.
- GitHub consultado pela conexão **Henrique's GitHub API (1)**: `main` remota e HEAD local coincidem em `277fbc0142328a98ede856f1d2e00a3dd9800784`. Isso confirma a base desta sessão, não o SHA publicado. Os sete sitemaps já estavam modificados antes da intervenção; não editados nem incluídos na entrega documental.
- PR #9 aberta, HEAD `0a7999b0609e77c82d1d9fc1e27b810244b03d6d`, base main, mergeable=true. Consulta direta de checks da **CI #206 / run 46360721888**: Verify, Security, quatro shards E2E e performance-localidades SUCCESS; Lighthouse FAILURE; smoke pós-deploy e envio de sitemap SKIPPED. Não reexecutados testes aprovados nem relaxados budgets; medidas LCP do SHA #206 ainda não extraídas nesta rodada.
- PR #19 aberta, HEAD `44d7da7e5cf33d26683230af89864f50008f4ecf`, base da R1, mergeable=false. Seu registro já descreve entrada escalonada da Home, glint finito, cards, navegação e reduced-motion. Não duplicar o pacote nem substituir os arquivos antigos da main por cópias parciais. As evidências de implementação da #19 são do registro remoto, não de QA novo desta sessão.
- Documentação desta rodada: este checkpoint e uma seção focal em `roadmap.md`. Nenhum arquivo de aplicação, preço, CTA, banco, permissão, host ou SEO alterado. Regra persistente de conciliação e evolução visual registrada; AGENTS preservado, pois já excede seu orçamento e não houve nova decisão estrutural.

### Referências / skills
- **Emil Kowalski:** README oficial consultado em https://github.com/emilkowalski/skills; referência disponível, não instalada/ativada no catálogo de skills deste ambiente. Aplicada somente a distinção entre coreografia com propósito e animação indiscriminada na análise; nenhum código de skill executado/copied.
- **Reanimate:** README oficial consultado em https://github.com/NiazMorshed2007/reanimate; referência MIT disponível, não instalada/ativada. A própria documentação exige Bun >=1.1 e captura/ffmpeg/Chromium, com testes principalmente em Claude Code. Compatibilidade operacional do pacote não verificada; não instalar automaticamente nem afirmar sua execução.
- Recursos efetivamente utilizados: leitura do sistema local Reveal/GlobalReveal/RouteMotion e dos tokens de motion; documentação oficial das duas referências e consultas GitHub somente leitura. Nenhuma dependência nova, CLI, instalação, geração de mídia, Max Mode ou execução de fila.

### Em andamento / bloqueado
- **R1 (frente paralela):** estabilização mobile, com Lighthouse obrigatório reprovado no HEAD atual; a verificação runtime da ACL de consulta OS ainda consta pendente no checkpoint remoto. Aguardar correção/validação pela frente responsável, não abrir implementação concorrente.
- **R7/#19 (frente visual reservada):** pacote já candidato, ainda não integrado ou homologado; conciliar com R1 após seu fechamento. A sugestão do anexo de animar o H1, contar anos/24h, aplicar shimmer infinito ou parallax não será incorporada cegamente: preservar leitura imediata/LCP, valores factuais, toque e reduced-motion; preferir feedback finito e somente propriedades compostas.

### Integração / publicação / próximo checkpoint
- **Integrado/publicado nesta rodada:** nenhum código funcional e nenhum deployment. Atualizações documentais serão salvas no commit desta rodada pelo fluxo Lovable; envio remoto ocorre pela plataforma ao encerrar, sem push manual. Não declarar a documentação enviada antes de observação remota.
- Próxima sequência: Lighthouse/ACL R1 aprovados → integração elegível da #9 na main → conciliação da #10/#19, QA visual 390/768/1440 + teclado/reduced-motion/sem JS → integração visual elegível → confirmação da revisão no Lovable → publicação única → smoke no domínio oficial. Vercel continua proibido.
- Para a etapa visual já implementada, resta a rodada principal R7.3 de conciliação/homologação/publicação, dependente do fechamento R1; não estimar data ou quantidade de tentativas do bloqueio mobile. Programa geral continua com 0/8 macro-rodadas integralmente homologadas segundo o checkpoint remoto.
- Rollback desta rodada: restaurar apenas o delta documental do commit, preservando o histórico anterior, sitemaps preexistentes e todas as frentes paralelas.


## R1 — conciliação da main e ajuste do diagnóstico Playwright | 30/11/2026 BRT

- **Main conciliada:** dois commits posteriores à base antiga foram preservados na candidata por merge real com dois pais: `2e3fc1b7` (ordem visual R7.3 e checkpoint) e `7c285d42` (sitemaps regenerados). Merge commit [`3684adba2e7edf5e6bed0d78e678565e474ce919`](https://github.com/hrq16000/precisodeumtecnico_2026/commit/3684adba2e7edf5e6bed0d78e678565e474ce919). Os seis sitemaps com conteúdo alterado foram atualizados para lastmod 2026-11-30; sitemap-images permaneceu idêntico. A documentação da R7 foi acrescentada ao candidato sem integrar código visual da #19. PR #9 está mergeable=true e behind_by=0.
- **Ajuste de revisão de código:** no commit acima, a nova janela diagnóstica referenciava `observationWindowMs` dentro de `page.evaluate` sem serializar o valor. Corrigido imediatamente passando o número como argumento explícito do Playwright e mantendo o retorno como dado serializável. O problema era exclusivo do script de diagnóstico, não do runtime público.
- **CI:** [run #208](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46363334208) foi disparada para o merge commit `3684adba`; aguardar seu resultado. A correção explícita acima exige CI subsequente no novo HEAD. O gate LCP permanece 2.500 ms; nenhum budget ou metodologia foi alterado.
- **Publicação:** não realizada. R1 continua HOLD por Lighthouse mobile 3.304–3.815 ms e ACL runtime do RPC legado ainda não verificada no Lovable Cloud. O projeto Lovable está sincronizado com main histórica, mas a candidata ainda não está em main; a prévia atual não comprova homologação da candidata. Fila antiga continua pausada e intocada; Vercel/Neon não utilizados.

## R1 — carregamento sob demanda da triagem | 30/11/2026 BRT
**Referência de continuidade:** `PDT-R1-20261130-TRIAGE-LAZY`

- **Feito / evidências anteriores:** CI #206 (`46360721888`, HEAD `0a7999b0`) aprovou Verify, Security, quatro shards E2E, performance-localidades e Lighthouse desktop; mobile reprovou nas sete rotas medidas (LCP 3.304–3.815 ms, limite 2.500 ms). No perfil CDP móvel do Verify, LCP de texto `P` dentro de main (assistência Curitiba 1.064 ms e troca de tela TV 964 ms); scripts e fontes terminaram após a primeira pintura. Perfil CDP não equivale à simulação Lighthouse nem à produção. Otimização anterior de favicon 32.038 → 6.225 bytes com identidade de pixels comprovada; sem afirmar melhora de LCP. CI #208 Verify e shard 1 passaram, outros jobs em curso na consulta; CI #210 (HEAD `9942737e`) estava na fila. A nova medição alinhada ao viewport/throughput Lighthouse ainda deve ser lida.
- **Implementado nesta micro-rodada na PR #9 (base `9942737e1f2dfb0970cbd0b85b4764df6854ea3e`):** separar normalização leve dos CTAs em `src/lib/triage/openDetail.ts`, preservar reexports existentes em `deepLinkContext.ts`, resolver catálogo/sintoma dentro da inicialização do wizard que já era lazy. O interceptador global continua síncrono (dedupe, auditoria e analytics); import do catálogo só ocorre quando um hash de triagem é reconhecido. Guardas de URL/versão/cancelamento evitam abrir contexto obsoleto após navegação ou outro CTA; se falhar o import, manter o hash e oferecer recarga/fechar, sem registrar falsa abertura. Um CTA já aberto tem prioridade sobre hash concorrente. O bridge E2E carrega o motor só após `?e2e=1`. Sem dependências, alterações de backend ou budgets.
- **Validação:** quatro asserções isoladas em Node sobre normalização extraída (trim, legado, preferência explícita e idempotência) passaram. Adicionados dois E2E à cobertura contextual existente: deep-link com equipamento/sintoma/cidade/bairro + remoção do hash sem perder query, e bridge opt-in assíncrono. Build, Vitest/Playwright e Lighthouse do commit novo ficam pendentes da CI; medir tamanho de entrada e módulos de catálogo antes/depois, sem afirmar ganhos ainda. Manter gates e mocks sem envios reais.
- **Pendente / bloqueio:** obter CI do novo HEAD; se mobile não alcançar 2.500 ms, investigar os recursos críticos com a nova medição, sem reduzir gate. Lovable get_project retornou erro MCP -32603 nesta consulta; não foi possível confirmar SHA/estado publicado. ACL runtime do RPC legado segue não verificada. PR #19 permanece reservada e depende da integração elegível R1, seguida de conciliação e QA visual; PR #10 continua isolada. Não repetir trabalho já aprovado sem motivo.
- **Integração/publicação:** esta entrega é somente candidata GitHub; nenhuma publicação, merge em main, chamada ao agente Lovable ou mudança de host/banco. Conferir o SHA da main no Lovable e deployment efetivo antes de declarar produção. Contagem E360: 0/8 integralmente homologadas; faltam fechar as oito macro-rodadas, aproveitando as implementações existentes.
- **Rollback:** reverter apenas o commit desta micro-rodada (base `9942737e`), preservando a conciliação de main/sitemaps e as frentes paralelas.
- **Conhecimento compartilhável:** manter captura/normalização/atribuição leve e síncrona; mover catálogo/motor exigido por interação para chunks sob demanda; imports assíncronos iniciados por URL precisam de guarda de navegação, dedupe, retry explícito e testes com rede controlada. Adaptável a outros projetos sem importar código diretamente. GitHub é a fonte de verdade; Lovable é o ambiente de preview/publicação; Vercel/Neon/Max Mode excluídos.

## Segurança — somente dois achados de revogação de mídia — 30/11/2026

- **Escopo:** `lov_finding_3c86cd7458ea6a3a` (fotos de leads) e `lov_finding_71f642c403e7f995` (prévia da auditoria), scanner `agent_security_v2`. Nenhum outro achado corrigido ou ignorado. Base local `7c285d4`; frentes R1/R7 preservadas, sem merge de candidatas.
- **Diagnóstico comprovado:** bucket `triage-media` privado; SELECT já exige papel admin atual. A primeira tentativa de download autenticado direto com `cache: no-store` ainda recuperou a imagem após revogação; RPC `has_role` retornou false e nonce fresco recusou o objeto. Logo, não basta reduzir expiração ou impedir cache no navegador: o cache de armazenamento pode reaproveitar uma leitura autorizada.
- **Implementado:** os dois caminhos deixam de gerar URLs assinadas. `privateTriageMedia.functions.ts` usa middleware de sessão verificada e consulta `has_role` a cada pedido, antes de buscar bytes com cliente do usuário/RLS. O servidor utiliza nonce único no armazenamento e retorna somente arquivo, com `Cache-Control`/`CDN-Cache-Control: no-store`; o endereço de armazenamento e o nonce não chegam ao navegador. `src/start.ts` recebeu o bearer attacher gerado que faltava, preservando error/CSRF e sem editar integrações geradas.
- **UI/recursos:** `privateTriageMedia.ts` e `usePrivateTriageMedia.ts` criam URLs locais de Blob somente para bytes recebidos com autorização; cancelam pedidos e revogam URLs locais ao fechar, desmontar, sair ou voltar à janela. `Admin.tsx` e `TriageMediaAuditLog.tsx` preservam foto/vídeo, visualização e fechamento, acrescentando loading/erro seguros. Nada persistido em browser storage. Bytes já vistos/copied não podem ser apagados retroativamente; a correção bloqueia novas buscas, não promete revogar cópias feitas antes.
- **Validação:** 9/9 testes direcionados em três arquivos (`privateTriageMedia.test.ts`, `.server.test.ts`, `usePrivateTriageMedia.test.tsx`). Playwright autenticado em conta temporária, não na conta do proprietário: imagem sintética carregou nas duas telas; removido admin no banco mantendo a mesma sessão, ambas recusaram nova busca e retiraram prévias; nenhuma URL assinada gerada ou chamada direta de mídia ao storage pelo navegador. Capturas locais de prévia/negação em `/tmp/browser/security-media`, sem dados de clientes. Build mais recente OK. Scan básico sem problemas; não equivale a nova análise profunda/penetração.
- **Limpeza:** imagem sintética apagada pelo Storage, lead e auditoria sintéticos removidos, papel admin temporário retirado. Nenhum dado de cliente, política, bucket ou migração alterado; a conta temporária é encerrada pela plataforma ao fim da sessão. Confirmar ausência dos fixtures por leitura antes do fechamento.
- **Achados:** somente os dois IDs acima marcados como corrigidos via `manage_security_finding`, resultado confirmado. Sem ignorar achados e sem reclassificar a segurança geral do projeto.
- **Integração/publicação:** código salvo nesta rodada via commit Lovable; nenhum deployment iniciado. A aplicação publicada continua na revisão anterior até publicação elegível. Preservar gates e conciliar estes arquivos com a R1 antes da próxima promoção, sem reintroduzir links assinados nos dois caminhos. AGENTS raiz excede orçamento: registro estrutural nele omitido conforme sua regra de tamanho; decisão e motivo documentados neste checkpoint.


## Retomada da ordem E360 — 30/11/2026 06:09 UTC

- **Feito:** novo anexo integralmente lido; regras permanentes já cobertas pela memória de evolução visual, sem duplicação. AGENTS, README, roadmap e checkpoints conciliados. Consultas GitHub somente leitura pela conexão Henrique's GitHub API (1); nenhuma alteração nas branches concorrentes, fila, dependências, skills ou produção.
- **Base confirmada:** HEAD local e main remota coincidem em `dd0ddd5e4b46b60dd6baf351105f601230864c7a`, worktree inicialmente limpa. O commit contém a proteção das mídias administrativas validada na rodada anterior; não repetir esses testes numa intervenção exclusivamente documental.
- **R1 em andamento, não homologada:** PR #9 aberta, HEAD `9942737e1f2dfb0970cbd0b85b4764df6854ea3e`, mergeable=false/dirty na consulta. [CI 46363579001](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46363579001): Verify e quatro shards E2E enfileirados; CodeRabbit skipped. Não atribuir a este SHA a reprovação Lighthouse do anterior nem afirmar que a reprovação foi resolvida: ainda não há resultado integral da revisão atual.
- **Conciliação de segurança necessária:** comparação GitHub `dd0ddd5...9942737` confirma divergência, 80 commits exclusivos da candidata e 1 exclusivo da main, ancestral `7c285d4`. A correção `dd0ddd5` ainda não pertence ao histórico da candidata. Antes da promoção, preservar seus módulos, middleware e os dois caminhos administrativos; não usar uma substituição de árvore que descarte a proteção. Nenhuma integração executada nesta rodada e nenhuma nova falha de segurança inferida.
- **R7 reservada:** PR #19 aberta, HEAD `44d7da7e5cf33d26683230af89864f50008f4ecf`, base R1, mergeable=false/dirty. Inventário remoto confirmou 23 arquivos: Home, navegação, busca, sintomas, mídia, Reveal/GlobalReveal/RouteMotion, CSS e testes. A ordem já tem implementação candidata nesta frente; não criar versão concorrente na main enquanto R1 e R7 estão sob HOLD.
- **Skills/reaproveitamento:** Emil Kowalski e Reanimate permanecem referências disponíveis, não instaladas nem executadas nesta rodada. A #19 já inclui os registros `docs/skills/EMIL_DESIGN_ENGINEERING.md` e `docs/SKILL_CINEMATIC_MOTION_ENGINE.md`; reutilizar esses registros após integração elegível, sem criar catálogo paralelo. Recursos efetivamente usados agora: contratos locais, histórico e comparação de escopo/commits/checks; nenhum novo código de animação.
- **Evolução/documentação:** atualizado somente este checkpoint e roadmap. Nenhuma mudança visual nesta rodada, nenhum novo desenho estrutural, teste completo ou auditoria redundante; AGENTS preservado. Integração funcional, sincronização do novo checkpoint e SHA publicado não confirmados; nenhum deployment iniciado.
- **Próximo checkpoint / bloqueios:** frente R1 conclui CI e verificação runtime da ACL pendente, concilia `dd0ddd5` e integra somente candidata elegível; depois frente R7 reconcilia os conflitos e executa QA proporcional 390/768/1440, teclado, reduced-motion e SSR sem JS, mantendo budgets. Confirmar a revisão no Lovable original antes de publicar e executar smoke. Resta R7.3 para a etapa visual implementada, dependente de R1; quantidade de tentativas/data não estimável. Nenhum trabalho continua automaticamente após esta sessão.
- **Rollback:** restaurar apenas o delta documental deste commit; preservar integralmente a segurança da main e as frentes candidatas. Fluxo de envio do commit pela plataforma, sem push manual, sem Vercel ou infraestrutura nova.

## Implementação focal autorizada — Home móvel e evolução visual — 30/11/2026 06:12–06:33 UTC

- **Base e escopo:** main local `0b65490`. Candidatas obtidas em arquivos temporários, sem metadados Git/dependências/build: R1 `61fe64e45d2ef2fc3b43cb4295e6c536a55110b7`, R7 `44d7da7e5cf33d26683230af89864f50008f4ecf`, ancestral R7 `f91c69ff`. Revisão de deltas e conciliação textual 3-way de 14 arquivos visuais sem marcadores de conflito. Não importada a árvore R1 completa (207 deltas), não executado merge remoto nem declarada resolução integral das PRs. A #9 já aparece mergeable=true/unstable após conciliação paralela com `0b65490`; #19 ainda precisa conciliação remota.
- **Implementado:** Reveal declarativo/SSR visível, GlobalReveal compartilhado sem reapagar conteúdo inicial, RouteMotion que não movimenta a Home inteira; entrada finita, cards, navegação, busca com teclado, sintomas, marcas/FAQ e galerias reutilizados da #19. Tokens das novas cores em styles.css. CSS cinematográfico carregado após a apresentação inicial somente pelo Layout público; fonte local optional sem conexão Google nem preload concorrente; marca reduzida de 39 kB para 21 kB pelo ativo R1 existente, com dimensões intrínsecas. AuthProvider restrito a Auth/Admin, wizard e auditoria carregados ao abrir atendimento, Sentry opcional sob demanda. Nenhuma dependência instalada.
- **Atendimento/SEO:** CTA principal antes da oferta, oferta/preço/termos preservados; consentimento não decidido fica atrás da triagem e reaparece ao fechar. Home head nativo único e FAQ/schema derivados das fontes existentes, removida emissão duplicada por Helmet na Home. Nenhum preço, catálogo, formulário enviado ou permissão de cliente alterado.
- **Medição real:** domínio oficial, últimos 168h, séries deduplicadas por metric_id: Home LCP p75 6.798 ms (30 leituras, 10% good), FCP p75 6.779,925 ms (46, 2,17% good), CLS p75 0,008334 (32, 96,88% good), INP p75 256 ms (6: insuficiente para conclusão), TTFB p75 1.898,5 ms (51). Amostra não separa dispositivos: não chamar estes números exclusivamente mobile. Dados refletem produção anterior, não ganho pós-publicação.
- **Laboratório local proporcional:** Python Playwright, 390×844, CPU4, latência 150ms/200kB/s, três contextos novos. Antes LCP/FCP 2.776/2.792/2.808 ms; versão final 2.668/2.676/2.736 ms, CLS 0 e sem overflow. Mediana 2.792→2.676 ms (~4,2%). Tentativa intermediária com dois preloads de fontes foi pior e descartada. Waterfall comprovou CSS de desenvolvimento como bloqueador principal; esta amostra não equivale a Lighthouse compilado nem satisfaz limite de 2.500 ms. Nenhum score inventado.
- **Segurança preservada:** todos os sete caminhos de autorização/hook/Admin/auditoria/start coincidem byte a byte com `dd0ddd5`. Nove testes de mídia passam, inclusive revogação e limpeza de Blob. Conta temporária autenticada (não proprietário) foi recusada na rota admin; nenhum papel/fixture/dado de cliente inserido. Nova visualização administrativa com fixture não repetida, pois implementação da mídia está intacta e sua prova completa consta na rodada anterior. Leitura runtime confirma RPC telefone: anon=false, authenticated=false, service_role=true; bloqueio histórico de ACL resolvido por evidência, sem mudar banco. Scan salvo sem achados, análises profundas antigas/desatualizadas: não implica nova auditoria profunda.
- **Validação:** 15/15 Vitest focais (9 mídia, 4 Sentry, 2 budgets). QA Python em 390/768/1440: CTA → equipamento → etapa 2 real → Escape → mesma origem, consentimento restaura; pesquisa Curitiba com ArrowDown/Enter confirma opção e abre triagem; reduced-motion e sem overflow; SSR sem JS mantém serviços e canonical/description únicos. Nenhum erro de página. Capturas e resultados em `/tmp/browser/pdt-flow`. Suite TS Playwright tentou 16 testes, mas recusou lançamento por versão Chromium ausente; fallback Python concluído, sem instalar binários nem afirmar suite TS aprovada. Build observado OK.
- **Critérios CI:** Home adicionada às sete URLs do gate móvel; corrigido campo Lighthouse obsoleto preset→formFactor sem alterar limites (LCP 2.500 ms, JS 358.400 B). CI R1 [46364704862](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46364704862) ainda reprova: security guard trata privateTriageMedia.server.test.ts como módulo client; Lighthouse desktop image-delivery-insight 0,5 em 7 rotas (mobile não executado nesse job). Guard local ajustado para excluir somente arquivos de teste/server e continuar verificando imports e artefatos emitidos; nova CI integral não comprovada. Entrega de imagens permanece bloqueio a diagnosticar pelo relatório detalhado, não removido o gate.
- **Decisões técnicas:** CSS decorativo é progressive enhancement após primeiro paint, não requisito de leitura; usar Layout compartilhado para não carregar em Auth/Admin. Autenticação e wizard carregam apenas onde necessários, mantendo o middleware bearer e autorização server existentes. AGENTS raiz acima do orçamento, registro estrutural nele omitido conforme regra; decisões neste checkpoint.
- **Integração/publicação:** alterações focais salvas pelo commit desta rodada, sem push/merge remoto manual. Não publicada: critérios móveis/integral R1 ainda não aprovados; não confundir aplicação visual na prévia com deploy. Lovable reportou publicação anterior às 06:09:30 UTC e checkpoint `0b65490` sincronizado, não esta revisão. Próximo: conciliar o commit focal na R1/R7, confirmar artefato de imagem e suite CI no SHA resultante, Lighthouse móvel ≤2,5 s incluindo Home, depois publicação única e smoke. Sem Vercel/Neon, fila/Max ou novas skills. Referências Emil/Reanimate reutilizadas dos documentos da #19, não instaladas/executadas.
- **Rollback seguro:** restaurar apenas arquivos deste delta; nunca restaurar arquivos de mídia/start/Admin a revisões anteriores a `dd0ddd5`. Etapa visual aplicada parcialmente; homologação/publicação permanecem abertas, sem previsão inventada ou trabalho automático após esta sessão.
- **Verificação final do guard:** identificou import estático preexistente em symptomAssistant.functions.ts; movido para dentro do handler como já previsto na R1, sem mudar o assistente/modelo. Guard de fonte revalidado; verificação de artefatos emitidos depende da CI. 15 testes focais novamente aprovados; build observado OK.

### Conciliação da correção de segurança paralela na R1

- Os dois commits da main foram conciliados, incluindo o checkpoint documental `0b65490d11221c99b08cbf9170a1b87dbd1ea51c`. O commit de segurança `dd0ddd5e4b46b60dd6baf351105f601230864c7a` chegou após a micro-rodada de lazy loading (`281462347e4decd449470245ebe216ff548854d9`). As dez entradas de código/teste de segurança foram preservadas byte a byte, com verificação de identidade dos três arquivos anteriormente existentes e ausência dos sete novos na candidata. Ambos os registros documentais e roadmap foram conciliados sem remoção.
- A CI #208 aprovou Verify, mas o perfil mobile opcional registrou dois erros no probe antes da correção de serialização; não interpretar como medição válida. CI da candidata conciliada é necessária. As evidências de segurança acima pertencem à frente paralela, não a testes executados por esta intervenção. Nenhuma publicação iniciada.

## R1 — autenticação global sob demanda, preservando correção administrativa | 30/11/2026 BRT
**Referência de continuidade:** `PDT-R1-20261130-AUTH-DEFER`

- **Evidência nova:** [Verify CI #213](https://github.com/hrq16000/precisodeumtecnico_2026/actions/runs/46364704862/job/141667582646) no HEAD `61fe64e` passou integralmente (build, unitários, metas/FAQ/canonical, triagem Slow 3G). A otimização da triagem retirou `src/data/triage/questions.ts` do entry e reduziu o grupo src/data de 41.413 para 23.226 caracteres renderizados. Em contrapartida, a integração do commit de segurança da main `dd0ddd5` registrou `attachSupabaseAuth` global com import estático do SDK; log `[pdt-bundle]` confirmou módulos auth/realtime/storage/postgrest do SDK no entry. Gzip 203,91 → 251,31 kB e transferência 201.454 → 249.221 bytes no probe. No mesmo HEAD, probe mobile direto: LCP 1.036 ms assistência Curitiba e 992 ms Smart TV; não confundir com Lighthouse simulado. #213 Lighthouse ainda pendente. #208 (SHA anterior) Verify/4 E2E/localidades verdes; Lighthouse mobile LCP 3.302–4.085 ms, Speed Index Curitiba 4.154 ms, erro `frame_sequence` ao identificar elemento. Não alterar gates.
- **Implementado:** `src/start.ts` mantém o mesmo middleware global de função e a semântica de header Bearer, mas passa a carregar o SDK gerado via `getSupabaseAuthHeaders` somente na invocação de serverFn. Sessão obtida a cada chamada, sem cache de token; não autenticado continua sem header, rejeição é propagada. Middleware de erro, CSRF, verificação de claims/role no servidor, proteção das mídias, arquivos gerados Lovable e banco permanecem intactos. Nenhuma dependência, host, grant, migration, segredo ou política alterada.
- **Validação focal:** 7 asserções isoladas em Node (import não executado no início, sessão atual, troca de token, logout, erro, chamadas); cobertura Vitest com mock do cliente adicionada. A CI da nova revisão verificará import/bundle, contratos de triagem, autenticação e Lighthouse. Confirmar novamente acesso administrativo real por meio autorizado; não expor ou registrar tokens. O ganho do novo candidato não foi medido. A CI #213 em andamento deve terminar normalmente; não cancelar nem substituir evidências do SHA anterior por presunção.
- **Pendente/publicação:** validar a candidata integral e ACL runtime do RPC legado por acesso autorizado; Lovable get_project voltou com erro -32603, e consulta anterior retornou OAuth 403. O navegador já teve negativa por política de URL; não contornar. Sem merge em main ou deploy nesta intervenção; #19 reservada para conciliação após R1. 0/8 macro-rodadas integralmente homologadas. Manter workflow original sem relaxar budgets; sem Vercel/Neon, Max Mode, fila Lovable ou créditos de geração.
- **Rollback:** revert focal deste commit, preservando a proteção administrativa já conciliada e a triagem lazy. **Padrão reutilizável:** middleware global no cliente pode puxar dependência pesada para todas as rotas; mover o carregamento para a primeira operação real, preservando autorização server-side e sem cache de credenciais.


## Checkpoint PDT-R1-61FE64E-CI213 — conciliação main, CI e Home | 30/11/2026 BRT

**Referência:** `PDT-R1-61FE64E-CI213-LOVABLE-HOME-20261130`

### Fonte compartilhada e conciliação
- `main` avançou para `be25728c990d94241c73c0892849730727c94a35` (`Aplica evolução visual conciliada e otimiza Home móvel preservando acesso às fotos`). O commit adiciona/atualiza 42 arquivos, incluindo sistema de motion, Home, busca, galerias, fontes locais, documentação e E2E. A implementação visual está no GitHub `main`; não significa deploy ou sincronização Lovable.
- PR #9 R1 permanece aberta em `921ae68377563b0a66ae547aff230dbebaf9a7b6`; comparação atual: 84 commits exclusivos da candidata e 1 commit da main ainda não incorporado, ancestral comum `0b65490d11221c99b08cbf9170a1b87dbd1ea51c`. Há 25 caminhos tocados por ambos os deltas. Estado `mergeable=false`; não forçar atualização, não substituir árvores nem integrar até conciliação real dos arquivos sobrepostos.
- O commit `921ae683` foi contribuição paralela na PR #9: corrige o falso positivo do guard de segurança excluindo somente testes (`*.test`, `*.spec`, `__tests__`) do scan de módulos client-capable. O scan de imports de servidor e o scan dos artefatos emitidos permanecem ativos. Não duplicar essa correção.
- PR #19 continua aberta (`44d7da7e`), com 13 commits exclusivos em relação à main e arquivos ainda relevantes de mídia/admin; a main já recebeu parte substancial do pacote visual. Reavaliar o delta restante contra `be25728c`; não fechar nem reaplicar o pacote inteiro.
- PR #10 continua aberta (`96a09053`), com `e2e/route-seo-ssr.spec.ts` como alteração direta; a base está três commits atrás da candidata R1 atual. Reconciliar depois da R1, sem PR concorrente.

### CI — resultados observados, por SHA
- CI #213, run `46364704862`, HEAD `61fe64e`: Verify PASS, 4/4 shards E2E PASS e performance-localidades PASS; security FAIL pelo import esperado de `privateTriageMedia.server.test.ts`; Lighthouse desktop FAIL no insight de entrega de imagem (score 0,5 em 7/7 rotas).
- CI #214, run `46366205276`, HEAD `0e6696b`: Verify PASS, 4/4 shards E2E PASS e performance-localidades PASS; security FAIL pelo mesmo falso positivo; Lighthouse desktop FAIL pelo mesmo insight. O gate mobile não foi homologado nesse run. Pós-deploy/sitemaps ficaram skipped, portanto nenhuma publicação é inferida.
- A correção do guard foi commitada depois, em `921ae683`; ainda não há CI integral observada nesse SHA. Os únicos status checks reportados para ele são integrações Vercel com rate-limit, fora do escopo/proibidas pelas regras deste projeto; não usar Vercel nem interpretar esses status como aprovação de release.

### Diagnóstico de imagens — bloqueio real, sem relaxar budgets
- Relatórios Lighthouse do run #214 apontam a logo comum `logo-CVvAwc7K.webp`: 450×139 entregue para renderização de 142×44, economia estimada de ~19 KiB por página.
- Na página Smart TV, `smart-tv-apps.webp` e `smart-tv-bench.webp` são 1280×720 e aparecem em 466×262; economias estimadas adicionais de ~18,6 KiB e ~17,3 KiB. Corrigir com variantes responsivas `srcset/sizes` e compressão adequada; não baixar o limite Lighthouse nem remover imagens.
- O ativo da logo já foi reduzido anteriormente de 899×278 para 450×139 na evolução visual da main, mas o relatório confirma que ainda há desperdício. O script `scripts/optimize-gallery.ts` documenta uso opcional de `sharp`, ausente das dependências. Nenhuma dependência foi instalada nesta rodada; para gerar variantes locais com esse script, pedir autorização antes de adicionar pacote externo.

### Lovable, publicação e ACL
- `get_project` e `list_edits` falharam internamente nesta sessão. SHA visível no editor, estado “In sync with GitHub”, preview e publicação não foram confirmados. Não enviar prompt de geração nem consumir créditos.
- O checkpoint visual na main registra QA local proporcional 390/768/1440, reduced-motion, SSR sem JS e 15/15 testes focais; isso é evidência da implementação, não homologação de produção. A main também documenta ACL runtime do RPC legado como `anon=false`, `authenticated=false`, `service_role=true`, sem mudança no banco.
- Nenhum deploy iniciado nesta rodada. A publicação permanece pendente de conciliação R1/main, correção das imagens, CI integral verde no SHA final, sincronização comprovada no Lovable e smoke na URL oficial.

### Quadro executivo
- **Feito:** evolução visual da Home integrada à main (`be25728c`); falso positivo do guard corrigido na candidata (`921ae683`); CI #213/#214 analisadas; causa concreta do Lighthouse image-delivery identificada.
- **Em andamento:** conciliação dos 25 arquivos sobrepostos entre main e PR #9; reavaliação do delta exclusivo da #19 e da PR #10.
- **Pendente:** variantes responsivas da logo/galeria; CI integral após conciliação; confirmação Lovable; publicação e smoke. R1 não homologada.
- **Próximo checkpoint:** resolver a integração main→R1 sem perda dos deltas; depois otimizar os três ativos identificados e executar apenas a CI exigida para o SHA resultante. Estimativa mínima de duas micro-rodadas, sujeita aos resultados dos gates; não prometer quantidade fixa.
- **Rollback:** manter main `be25728c` intacta; reverter somente o commit focal da candidata se necessário. Nunca restaurar arquivos administrativos/mídia para versões anteriores à correção de segurança.


## Checkpoint PDT-R1 — integração da main, CI #215/#216 e otimização responsiva | 30/11/2026

**Referência de continuidade:** `PDT-R1-61FE64E-CI213-LOVABLE-HOME-20261130`

### Integração Git
- Main visual `be25728c990d94241c73c0892849730727c94a35` incorporada à candidata R1 por merge commit `e8866d57184e1f00c7cf5638a6664da2f3960c45`, com os dois pais preservados. PR #9 passou a `mergeable=true`, zero commits atrás da main.
- HEAD posterior da candidata: `d5694e980329d7cd33ae6226e550360849e1c349`.
- Preservados na R1: guard de segurança mais restritivo (test/spec/__tests__ excluídos do scan client-capable; bundle emitido continua verificado), triagem/contexto, privacidade administrativa, telemetria categórica, lazy auth, atribuição WhatsApp e dock de suporte.
- O pacote visual integrado inclui GlobalReveal/Reveal/RouteMotion, Home, Header, busca, galerias, CSS cinematográfico progressivo, fontes locais e testes de motion.

### CI #215 — run `46370089179`
- Verify PASS; security guard PASS; performance-localidades PASS.
- E2E: 2/4 shards PASS; 2/4 FAIL por ausência de og:image/WebPage na Home SSR, teste de transição incompatível com o novo comportamento da Home e expectativa rígida de localhost.
- Lighthouse desktop FAIL: image-delivery-insight em 7/7 rotas.

### Correções no HEAD `d5694e98`
- Home SSR: adicionados og:image, twitter:image e schema WebPage.
- RouteMotion: Home não sofre animação integral do `main`; transições SPA para as demais rotas mantêm movimento.
- Teste de URL aceita localhost e 127.0.0.1.
- CI #216 `46371886325`: Verify PASS, E2E 4/4 PASS, performance-localidades PASS. Security PASS: guard de service role, links internos, UX do hub e RLS E2E (wa_bypass_events). Lighthouse continua FAIL exclusivamente no image-delivery-insight.

### Diagnóstico e variantes responsivas
- Lighthouse identificou a logo WebP 450×139 entregue a 142×44 (economia estimada 19 KiB por rota), Smart TV apps 1280×720 entregue a 466×262 (17,3 KiB) e Smart TV bench 1280×720 entregue a 466×262 (18,6 KiB).
- Artifact temporário `pdt-source-image-assets` (run #216) permitiu gerar e inspecionar variantes sem instalar dependências:
  - `logo-160.webp` — 160×49, 5,58 KiB.
  - `smart-tv-apps-480.webp` — 480×270, 4,40 KiB.
  - `smart-tv-bench-480.webp` — 480×270, 4,83 KiB.
- Blobs preparados para adicionar as três variantes e `srcSet/sizes` aos componentes Logo/ServiceGallery. A remoção do upload temporário de imagens da CI também está preparada. Os três ativos ainda não foram integrados à branch neste checkpoint.

### Estado e próximo passo
- **Feito:** integração main→R1, correções de SSR/motion/testes, E2E 4/4 PASS, performance-localidades PASS, segurança do guard PASS, diagnóstico Lighthouse e variantes WebP preparadas.
- **Em andamento:** conclusão dos gates de segurança/UX da CI #216; integração das variantes responsivas e retirada do step temporário de artifact.
- **Pendente:** Lighthouse desktop/mobile verde no SHA final; merge da PR #9; conciliação residual da PR #10 (SEO) e #19 (motion); confirmação de sincronização Lovable, preview, publicação e smoke na URL oficial.
- **Publicação:** nenhuma nova publicação iniciada. Os gates de CI não são substituídos por aprovação manual; não relaxar budgets.
- **Infra:** não usar Vercel; não criar Supabase/Neon; manter Lovable Cloud e o projeto Lovable existente.
- **Próximo checkpoint:** integrar os três ativos WebP, validar a seleção por `srcSet`, remover o artifact temporário e executar a CI final. Só depois promover a PR #9 e confirmar sincronização/publicação Lovable.


## Checkpoint PDT-R1 — CI #65 e redução do bloqueio Lighthouse | 30/11/2026 07:32 UTC

- **Reconciliação:** PR #9 agora aponta para a base `be25728c990d94241c73c0892849730727c94a35`, HEAD `d691ee9838140af3c16858b32c97e3dddd40b0ed`, `mergeable=true`. A comparação branch→main está `ahead`, 89 commits exclusivos, 0 atrás. A main contém a evolução visual da Home; a candidata inclui as contribuições R1 conciliadas. Não houve merge nem deploy.
- **CI observada:** run `46373663441`. Verify PASS; E2E 4/4 shards PASS; security PASS; performance-localidades PASS. Lighthouse FAIL. Jobs de pós-deploy e envio de sitemap skipped. Status Vercel indica somente build-rate-limit externo, não usar Vercel como mecanismo de publicação.
- **Causa Lighthouse atual:** artefato `lighthouse-reports` do run `46373663441` foi inspecionado. As duas imagens da galeria Smart TV já usam variantes `480w` e deixaram de aparecer como desperdício no relatório. O único item restante é a logo `logo-160-Baq8csck.webp`, 160 px servidos para renderização aproximada de 144×44, 5.580 bytes, economia estimada 4.273 bytes. Aparece em seis das sete rotas auditadas; uma rota não apresenta o item. Não alterar budgets ou trocar minScore por tolerância.
- **Estado de código:** `src/components/Logo.tsx` já usa `logo-160.webp` + `logo.webp` em srcset e sizes. `src/pages/ReparoSmartTVCuritiba.tsx` já usa os arquivos `smart-tv-apps-480.webp` e `smart-tv-bench-480.webp`. Portanto não repetir essas alterações. Falta uma variante realmente dimensionada/comprimida para o tamanho CSS observado, mantendo nitidez e logo original; validar o relatório depois.
- **Lovable:** chamada atual a `get_project` falhou internamente. Estado de sincronização, preview e publicação continuam não confirmados. Nenhum consumo de créditos ou ação no Lovable.
- **Feito nesta retomada:** main/PR conciliadas; falso positivo do guard eliminado; imagens Smart TV otimizadas; CI de Verify/E2E/segurança/performance passou; relatório Lighthouse analisado.
- **Pendente:** gerar/usar variante da logo que elimine os ~4,3 KB de desperdício sem relaxar critérios; executar CI integral no SHA final; verificar Lovable e somente então publicar e fazer smoke. R1 ainda não homologada.
- **Próximo passo:** micro-rodada de otimização do ativo da logo (sem dependência nova), seguida de CI integral. Depois confirmar sincronização Lovable e publicação. Estimativa restante: 2 micro-rodadas, sujeita à CI e ao acesso Lovable.
- **Rollback:** não reverter as variantes Smart TV nem as alterações de segurança; qualquer ajuste da logo deve ser isolado e reversível.

## Conciliação da main e da candidata R1 — 30/11/2026

- Main reconciliada: 44cf3b21565748ab8220f48dc9bbc37cec8e7179 contém o merge da PR #21 (328f32b) e os commits paralelos Lovable 2fdf9184 e eb5b8b7e. Foram preservados catálogo administrativo, login Google, migrações do catálogo, controle de mídia privada, assistente de sintomas com autenticação, vitrine do catálogo e eventos de avaliação.
- Candidata R1: 182f319d inclui a variante da logo WebP otimizada para 160×49 (1.288 bytes), mantendo dimensões e transparência. A alteração é isolada e não adiciona dependências.
- CI #225 (run 46470534782), anterior à otimização da logo: Verify PASS; E2E 4/4 PASS; security PASS; performance-localidades PASS; Lighthouse FAIL exclusivamente em image-delivery-insight (logo, economia estimada 4.273 bytes). Não relaxar minScore: 1 nem budgets. CI do SHA com a nova logo ainda precisa ser concluída.
- Conciliação de arquivos sobrepostos: AGENTS, roadmap, status operacional e homeHead.ts foram combinados preservando as regras da main e o trabalho R1. Auth.tsx mantém a versão da main com login Google e metadado noindex; a remoção desse metadado na candidata não será promovida.
- Lovable: get_project, list_edits e send_message seguem retornando erro interno. O estado de sincronização e publicação do projeto correto permanece não confirmado; nenhum deploy foi iniciado.
- Próximo: CI integral no merge SHA; Lighthouse desktop/mobile; então confirmar sync/preview Lovable e publicar apenas quando elegível. Vercel permanece fora do escopo.
- Rollback: revert do merge commit, preservando a main e a candidata como pais; a otimização da logo é reversível pelo blob anterior.


## CI #228 — resultados e correções consolidadas | 30/11/2026

- Verify PASS integral; security PASS; performance-localidades PASS; Lighthouse desktop PASS. Lighthouse mobile FAIL por seleção da logo 450w (20.502 bytes) para exibição 193×59. O relatório confirmou desperdício de 18.593 bytes; a variante 240w foi criada a partir da arte original em 1.522 bytes e incluída no srcset entre 160w e 450w.
- E2E shard 4 PASS. Shards 1–3 falharam em três contratos identificados: (a) hover-lift continuava ativo com foco de teclado; (b) /auth duplicava o meta robots porque Auth.tsx repetia o noindex já emitido pelo head SSR da rota; (c) o modal de localização bloqueava o clique no teste de navegação, que não isolava o sentinel de sessão.
- Correções aplicadas nesta micro-rodada: hover apenas com :hover:not(:focus-within); removido somente o Helmet redundante de Auth.tsx, mantendo Google OAuth e o noindex SSR em src/routes/auth.tsx; navegação E2E define user_location_prompted_v2 antes do carregamento. Nenhum teste/gate foi enfraquecido.
- Próximo: CI integral do novo HEAD; confirmar Lighthouse mobile com logo 240w; se todos os gates passarem, integrar PR #9. Lovable segue sem confirmação de sync/publicação devido a erro interno do conector.


## Fechamento da homologação R1 — 30/11/2026 18:13 UTC

- **PR #9:** MERGED em `2026-11-30T18:13:16Z`; merge commit `a416b59f3ed06deacf9b642a80b1c47664b72f0d`. Main atual confirmada neste SHA.
- **Registro de CI no merge:** CI #229 verde segundo mensagem do merge: Verify, E2E 4/4, Security, Performance localidades e Lighthouse desktop/mobile. Budgets de performance e acessibilidade foram mantidos. O último run de PR consultado (#225) era pré-otimização da logo e falhava somente em image-delivery-insight; não confundir com o resultado final #229.
- **Escopo incorporado:** evolução visual da Home, SSR/metadados, motion, autenticação e segurança, E2E e performance, incluindo correções da logo responsiva e galeria Smart TV. A integração preservou contribuições paralelas da main.
- **R1:** integração e homologação CI concluídas. Não há necessidade de reabrir a antiga candidata/PR #9.
- **Publicação e Lovable:** NÃO CONFIRMADAS nesta retomada. O conector Lovable falhou internamente em get_project/list_edits; não há evidência observável de SHA sincronizado, preview ou publicação. Não declarar deploy concluído apenas pelo merge. Projeto Lovable original permanece o único destino autorizado; não usar Vercel, Neon ou outro projeto.
- **Pendência imediata:** recuperar leitura do projeto Lovable correto; verificar se a main `a416b59f` sincronizou; se ainda não, reconciliar sem duplicar commits; validar preview; publicar via Lovable apenas após confirmação do estado e gate; depois smoke no domínio oficial e atualizar evidências.
- **Feito nesta retomada:** conferência da PR #9 fechada/merged; conferência do merge SHA e main; atualização do checkpoint compartilhado.
- **Próximo marco:** sincronização Lovable → preview → publicação → smoke. Estimativa: 1–2 micro-rodadas, condicionada à disponibilidade do conector e ao estado do editor.


## Continuidade Git → Lovable — checkpoint 30/11/2026 15:33 BRT

### Estado consolidado
- Repositório oficial: `hrq16000/precisodeumtecnico_2026`; projeto pioneiro Preciso de um Técnico; domínio `https://precisodeumtecnico.com`.
- PR #9 está **MERGED** em 30/11/2026 18:13 UTC. Merge commit de código: `a416b59f3ed06deacf9b642a80b1c47664b72f0d`.
- HEAD da candidata integrada: `57bc65f9047b61f2937bca3c53446f0da66f2a39`.
- CI #240 / run `46479607026` concluiu **success**, com 8/8 jobs obrigatórios: Verify, E2E shards 1–4, Lighthouse, Security e Performance localidades. O run foi executado no HEAD da PR antes do merge.
- Main foi atualizada depois por commits documentais; HEAD observado no início deste checkpoint: `d99bd65cfc32c7f13806723bf87dd7a52d2fe3cc`. Não confundir o merge SHA de código com o HEAD atual que contém os registros documentais.
- Nenhum gate foi relaxado. Vercel/Neon permanecem fora do escopo e não foram usados.

### Lovable — sincronização/publicação ainda pendentes
- Projeto original: `2b500118-071b-4717-8af5-0a679643d5ee`; branch conectada documentada: `main`.
- Repetidas chamadas a `get_project`, `get_me` e `list_workspaces` retornaram erro interno do conector Lovable nesta sessão.
- Não foi possível ler `latest_commit_sha`, `preview_url`, `is_published` nem `published_url`. Portanto, **não declarar sincronização, preview ou publicação confirmadas**.
- Não foi disparado `deploy_project`: sem confirmar que o projeto original recebeu o HEAD atual, publicar poderia promover uma versão desatualizada.
- Próxima ação assim que o conector responder: ler o projeto original; confirmar SHA da main (ou SHA posterior legítimo) e preview; então publicar pelo próprio Lovable e verificar URL/estado final.

### Frentes paralelas após R1
- PR #19 / R7: branch `feat/r7-cinematic-motion-20261129`, HEAD `fb47d55d929fb6b5e6bc09370698f57b7ad29738`. Comparação com main: **17 commits à frente, 59 atrás, divergida**, 23 caminhos afetados. Não fazer merge bruto. Reconciliar por deltas exclusivos, preservando a Home já integrada e a R1.
- PR #10: branch `fix/status-os-social-r20-20261129`, 3 commits à frente e 52 atrás; delta de teste em `e2e/route-seo-ssr.spec.ts`. Reavaliar e reaplicar somente se o teste ainda agregar cobertura ausente na main.
- PR #22: correção `:hover:not(:focus-within)` já está no HEAD R1 integrado; PR não deve ser mesclada novamente.
- R1 encerrada no Git; publicação ainda não encerrada.

### Próximo checkpoint
1. Confirmar SHA recebido pelo projeto Lovable original.
2. Atualizar preview e publicar no Lovable; confirmar `is_published` e domínio.
3. Registrar smoke pós-publicação.
4. Retomar R7 com integração seletiva a partir da main atual, sem duplicidade nem regressão.


## Evidência direta do editor Lovable — 30/11/2026

- A aba do projeto original `2b500118-071b-4717-8af5-0a679643d5ee` foi lida em modo somente leitura.
- O histórico do editor lista os commits recentes como **“Pushed from GitHub”**, incluindo o commit de merge R1 `a416b59f`, o checkpoint documental `d99bd65c` e o último push `1be24d41`. Isso confirma que os eventos de push GitHub estão chegando ao projeto Lovable.
- Para esses pushes, o editor exibe **“Build malsucedido”** e **“A prévia está desatualizada”**. Logo, a sincronização de eventos ocorre, mas o build do editor não conclui e a prévia não acompanha a main.
- O editor mostra a fila pausada com 37 mensagens. **Não retomar, executar nem limpar a fila** nesta ordem; as mensagens antigas não fazem parte da homologação R1.
- As chamadas do conector Lovable (`get_project`, `get_me`, `list_workspaces`, `list_edits`, `read_file`, `get_diff`, `deploy_project`) continuam retornando erro interno. A aba permite apenas leitura do conteúdo; não há ferramenta de clique/abertura dos detalhes do build.
- Não publicar enquanto o build estiver falhando e a prévia estiver desatualizada. O CI GitHub #240 verde não substitui o build do editor Lovable.

### Impedimento objetivo e próxima ação
Abrir **Detalhes** no último item “Pushed from GitHub — docs: reconcile R1 merge and Lovable publication checkpoint” e obter o erro completo do build. Corrigir a causa pelo Git, em branch pequena, integrar na main após CI e aguardar o Lovable gerar prévia atualizada. Só então executar publicação pelo Lovable.


## Checkpoint pós-merge R1 — CI principal verde, PRs conciliadas e Lovable bloqueado | 30/11/2026

**Referência:** `PDT-R1-CI241-LOVABLE-HOLD-20261130`

### R1 — integração e homologação Git/CI
- PR #9 está MERGED. Merge commit de código: `a416b59f3ed06deacf9b642a80b1c47664b72f0d`; HEAD da candidata integrada: `57bc65f9047b61f2937bca3c53446f0da66f2a39`.
- CI #240 (`46479607026`) passou integralmente no HEAD da candidata: Verify, E2E 4/4, Lighthouse, Security e Performance localidades.
- CI #241 (`46481893377`) no merge commit teve uma primeira tentativa Lighthouse FAIL por TBT 466 ms em `/assistencia-tecnica-curitiba`. A árvore Git do merge e da candidata é idêntica (`0024d099`); foi reexecutado somente o job Lighthouse, que passou. Resultado final #241: 11/11 jobs SUCCESS, incluindo Verify, E2E 4/4, Lighthouse, Security, Performance localidades, smoke pós-merge e submissões de sitemap.
- Não houve alteração de código, orçamento ou assertions para contornar o TBT. A primeira falha foi transitória no laboratório; a reexecução passou.
- **Estado:** R1 homologada e integrada em Git/CI. A macro-rodada ainda não está integralmente fechada em produção porque a sincronização/preview/publicação Lovable permanece pendente.

### PR #10 — delta de teste preservado
- Retarget para `main` e merge não destrutivo da main atual com o histórico original da PR.
- Novo HEAD: `aed00d36738466d90d8ede5e3e5ff8000ab883d4`; pais: main `ca695f09` e histórico anterior `96a09053`.
- Comparação com main `ca695f09`: 0 commits atrás; único delta é +27 linhas em `e2e/route-seo-ssr.spec.ts`, validando as sete tags sociais SSR/hidratadas e a imagem JPEG de `/status-os`.
- CI #246 (`46487385480`) foi iniciada para o novo HEAD e estava em execução no último checkpoint. Não integrar antes do resultado final.

### PR #19 — R7 preservada e retargetada
- Base agora é `main`; HEAD preservado `fb47d55d929fb6b5e6bc09370698f57b7ad29738`.
- Comparação: 17 commits à frente, 61 atrás, 23 caminhos alterados; GitHub reporta mergeable=false/dirty.
- A comparação de árvores identificou oito caminhos já idênticos à main (skills/documentação de motion, Reveal, seções da Home e componentes de mídia). Os demais caminhos sobrepostos precisam de merge 3-way seletivo; não mesclar a branch integralmente, não force-push e não descartar commits.
- Preservar a evolução Emil/Reanimate, reduced-motion, acessibilidade, performance e motion contextual. Há uma thread CodeRabbit não resolvida sobre formatação de `RouteMotion.tsx` e `e2e/cinematic-motion.spec.ts`; revisar durante a reconciliação.

### PR #22 — supersedida
- Fechada sem merge; commit `314aec3c42c230252ca4478475c7281ca4086baa` e branch preservados.
- A precedência de foco `:hover:not(:focus-within)` já está na main integrada; `e2e/cinematic-motion.spec.ts` mantém a asserção de foco e CI #241 passou os quatro shards.

### Lovable — bloqueio confirmado por leitura do editor
- Projeto original: `2b500118-071b-4717-8af5-0a679643d5ee`; repo conectado documentado: `hrq16000/precisodeumtecnico_2026`, branch `main`.
- Leitura somente: o histórico do editor mostra pushes GitHub até `1be24d41`, mas os itens exibem **Build malsucedido** e **A prévia está desatualizada**. O HEAD main atual já avançou para `ca695f09` (este último avanço é documental; recebimento desse SHA no editor não foi confirmado).
- Editor também exibe fila com 37 mensagens, pausada, além de estado transitório “Reverting to earlier version…” / “Lovable is working…”. Não retomar, executar, reordenar ou limpar a fila; não enviar mensagem que possa substituir a operação em andamento.
- `get_project`, `list_messages`, `list_edits` e `get_me` continuam falhando internamente no conector. A aba de navegador disponível é somente leitura e não permite abrir **Detalhes** do build. O erro completo do build não está acessível nesta sessão.
- Nenhum deploy foi iniciado. Não publicar com preview desatualizado nem usar Vercel/Neon. Não declarar que o domínio recebeu o SHA novo.

### Próximas ações
1. Obter o erro completo em **Detalhes** do último push/build do Lovable; corrigir a causa pelo Git em micro-rodada e aguardar preview atualizado.
2. Confirmar no Lovable o SHA exato da main, preview e somente então publicar; executar smoke no domínio e registrar evidência.
3. Aguardar CI #246 da PR #10; integrar o delta de teste se passar.
4. Reconciliar R7/#19 por 3-way merge seletivo contra a main atual, resolver a thread de lint e executar CI integral própria.
5. Preservar a fila Lovable pausada e o histórico de todas as branches/PRs.

**Contagem:** R1 é 1/8 com integração e gates Git/CI concluídos; 0/8 ciclos integralmente encerrados com publicação Lovable confirmada. Nenhuma outra macro-rodada foi declarada homologada.


## Reconciliação Git pós-merge — 30/11/2026

### Main e integração concluída
- **HEAD atual da main:** `fd6401dd24963ef5f567da9b697e4c0912e9d75d`.
- **PR #10 integrada:** teste de regressão de metadados sociais SSR da rota `/status-os`, incluindo unicidade de OG/Twitter tags, dimensões/alt, hidratação e disponibilidade JPEG. Merge commit `fd6401dd24963ef5f567da9b697e4c0912e9d75d`.
- CI do HEAD da PR #10 `aed00d36738466d90d8ede5e3e5ff8000ab883d4`: verify, E2E 4/4, Lighthouse, performance local e security SUCCESS. Submissões GSC/IndexNow e post-deploy smoke foram SKIPPED porque a PR não é uma publicação.
- A integração #10 não altera runtime público e não fecha a publicação R1.

### R1 / Lovable
- R1 #9 continua integrada, merge de código `a416b59f3ed06deacf9b642a80b1c47664b72f0d`; CI #241 havia passado após reexecução isolada do Lighthouse.
- A última leitura documentada do editor Lovable identificou pushes recebidos, mas **Build malsucedido** e **prévia desatualizada**. A fila de 37 mensagens continua pausada; não executar, limpar ou reordenar.
- Não há confirmação de publicação nem smoke do domínio para o SHA atual da main. Não usar Vercel, Neon ou outro host. Próxima ação de R1: obter o erro completo em Detalhes do build Lovable, corrigir pelo Git, confirmar preview atualizado e somente então publicar no projeto Lovable original.

### PRs abertas — preservar e não duplicar
- **#19 — R7 motion cinematográfico:** HEAD `fb47d55d929fb6b5e6bc09370698f57b7ad29738`; 17 commits exclusivos e 64 atrás da main atual; GitHub reporta `mergeable=false`; 23 caminhos alterados. Sem workflows retornados para o HEAD consultado. Não fazer merge bruto. Reconciliar seletivamente por 3-way merge, preservar Home/R1 e motion já integrado, revisar os componentes de rota/estilos e os testes próprios antes de qualquer promoção.
- **#13 — SLA Home:** HEAD `aa236b7e98768ca1960e2b8db875b53be88950e8`; 2 commits exclusivos e 155 atrás da main; `mergeable=false`; CI FAILURE em verify (unicidade de title/description/og:image) e nos quatro shards E2E. A PR altera somente HeroSection e teste comercial; **não** conclui a micro-rodada Home completa (SLA.shortLabel, CTA duplicado, ServicesSection, cards de stats mobile e padronização de horário). Não marcar como concluída nem integrar.
- **#7 — largura responsiva**, **#8 — padrão de funil**, **#5/#4 — documentação de design/motion** permanecem no histórico de PRs; consultar seus deltas antes de criar nova implementação.
- **#12 — Vercel/Neon** permanece fora do escopo e não deve ser usado como rota de publicação deste projeto.

### Próxima sequência executável
1. Resolver o erro do build Lovable pelo Git, sem usar outro host e sem tocar na fila pausada.
2. Aguardar e confirmar preview atualizado no projeto Lovable original; publicar e executar smoke somente após evidência do SHA.
3. Reconciliar R7/#19 em micro-rodadas por deltas, sem reconstruir R1.
4. Retomar a micro-rodada completa da Home em branch pequena após conciliar #13; não reaplicar a alteração de SLA sem verificar o estado atual da main.

**Estado executivo:** R1 integrada e CI GitHub homologado; publicação Lovable ainda pendente. PR #10 integrada. R7 permanece divergida. PR #13 incompleta e reprovada. Estimativa: 1 micro-rodada para recuperar build/preview/publicação R1, 1–2 para conciliar e homologar R7, e 1 para concluir a Home; estimativa condicionada à disponibilidade do editor e dos gates.


## Delta de continuidade — R1/PR10/R7 e bloqueio Lovable | 30/11/2026

**Referência:** `PDT-R1-POSTMERGE-PR10-R7-LOVABLE-20261130`

- Main antes deste registro: `020a2fe31b667de4c5e70b7210b8faee2d6c015a`.
- PR #9: integrada; merge de código `a416b59f3ed06deacf9b642a80b1c47664b72f0d`. CI #241 passou 11/11 jobs após reexecução isolada do Lighthouse.
- PR #10: integrada no commit `fd6401dd24963ef5f567da9b697e4c0912e9d75d`; CI #246 passou Verify, E2E 4/4, Lighthouse, Security e Performance localidades. Apenas +27 linhas de teste SSR/social em `e2e/route-seo-ssr.spec.ts`; sem runtime.
- R7 seletiva: `AGENTS.md` agora referencia o contrato `SKILL_CINEMATIC_MOTION_ENGINE.md` e Emil/Reanimate; `e2e/global-motion.spec.ts` verifica navegação SPA, duração de 460 ms e retorno seguro à Home. Commits `84e9568084a69f6d2e5fc0a8d8310862051f4e07` e `37d9063b17352c8c7850d65e8c0f5e95f47f2f75`. CI #249/#250 ainda sem resultado final no checkpoint.
- PR #19: permanece aberta e preservada, base `main`, HEAD `fb47d55d929fb6b5e6bc09370698f57b7ad29738`. Comparação atual: 17 commits à frente, 61 atrás, 23 caminhos; mergeable=false. A inspeção mostrou que a branch tem versões antigas de Hero/SLA/CTA, Services, GlobalReveal, RouteMotion, Layout, SmartSearch, CSS e testes; mesclá-la integralmente regrediria melhorias da main. A skill e o motor visual já estão presentes em versões mais atuais na main. Não fazer merge bruto nem force-push. Manter PR/branch como histórico enquanto CI da main valida a cobertura seletiva.
- PR #22: fechada como supersedida; commit/branch preservados. Precedência de foco e teste já estão na main.
- PR #10/PR #19 receberam comentários de conciliação para os demais agentes. PR #13 permanece fora deste escopo, conforme checkpoint anterior.

### Lovable — impedimento ainda não resolvido
- A aba do projeto original mostra os pushes recebidos até `020a2fe`, porém todos os itens observados continuam como **Build malsucedido** e **A prévia está desatualizada**.
- Fila Lovable: 37 mensagens, pausada. UI ainda mostra `Reverting to earlier version…` e `Lovable is working…`. Não retomar, executar, limpar ou reordenar a fila; não enviar outra mensagem enquanto a operação estiver ativa.
- Conector Lovable (`get_project`, `list_messages`, `list_edits`, `get_me`, `list_files`) falha internamente nesta sessão; aba de navegador é somente leitura. Não foi possível abrir **Detalhes** do build e obter o erro completo.
- Nenhum deploy/publicação foi executado. Não usar Vercel/Neon. A publicação só pode avançar após o erro do build ser conhecido, preview atualizado e SHA confirmado no projeto original.

**Estado:** R1 homologada e integrada em Git/CI; publicação Lovable pendente. PR #10 integrada. R7 runtime não será mesclada em versão antiga; PR #19 permanece preservada até confirmação final da conciliação. R1 é 1/8 com gates Git/CI completos; 0/8 ciclos totalmente encerrados com publicação confirmada.


## Correção de estado após encerramento da PR #19 — 30/11/2026

- **PR #19:** fechada sem merge em 2026-11-30T18:59:26Z (UTC), como supersedida pela implementação atual da main. Branch feat/r7-cinematic-motion-20261129 e HEAD fb47d55d929fb6b5e6bc09370698f57b7ad29738 continuam existentes e preservados; nenhum commit apagado ou force-push.
- Motivo: versões de Hero/SLA/CTA, Services, GlobalReveal, RouteMotion, Layout, SmartSearch, CSS e E2E na branch são anteriores à main e o merge bruto regrediria correções atuais. Skills e motor de motion já estão na main; a cobertura útil de retorno SPA/Home e o contrato Emil/Reanimate foram incorporados seletivamente em 84e9568 e 37d9063.
- **PR #10:** integrada em fd6401dd24963ef5f567da9b697e4c0912e9d75d; CI #246 8 gates obrigatórios PASS.
- **Main atual:** 3c8d36ca3eb34d282d0e04f552d22414386463c3 (checkpoint documental).
- **CI #250** no commit de código fd6401dd: Verify PASS; E2E 4 shards ainda em execução no último checkpoint; Lighthouse, Security e Performance localidades aguardavam. CI #249/#251/#252 referem-se a commits anteriores/documentais; não declarar homologação do novo teste de retorno até um run final verde.
- **Lovable:** a aba ainda mostra builds malsucedidos e preview desatualizado, fila 37 pausada e estado transitório de reversão/execução. O conector segue indisponível internamente e não permite ler o erro. Sem publicação. Próximo passo indispensável: o proprietário abrir Detalhes no último build malsucedido e compartilhar o erro completo; corrigir pelo Git, confirmar SHA/preview e publicar no projeto original.
- **Contagem:** R1 = 1/8 com gates Git/CI da candidata integrados; 0/8 ciclos totalmente encerrados com publicação Lovable confirmada. PR #19 encerrada sem merge; seu histórico preservado.


## Fechamento da conciliação seletiva — 30/11/2026

**Base observada:** `3c8d36ca3eb34d282d0e04f552d22414386463c3`; atualização documental R1–R5: `2e7d0df8cd1df621a29e41d56a32ac02164f31d7`.

### Feito e evidências
- PR #10 integrada em `fd6401dd24963ef5f567da9b697e4c0912e9d75d`. CI #246 (`46487385480`) concluiu Verify, E2E 4/4, Lighthouse, Security e Performance localidades com SUCCESS; GSC/IndexNow e post-deploy smoke foram SKIPPED, pois não houve deploy nessa PR.
- PR #19 fechada sem merge como supersedida. Comparação com main mostrava 17 commits exclusivos, 70 atrás e 23 caminhos divergentes. A main foi verificada diretamente: `cinematic-motion.css`, `GlobalReveal`, `RouteMotion`, Hero com cena 3D, SmartSearch com teclado/autocomplete, reduced-motion e teste de retorno SPA/Home estão em versões atuais. Skill Cinematic Motion e documento Emil/Reanimate já existem na main. Branch original preservada.
- PR #13 fechada sem merge como supersedida pela PR #21 integrada (`328f32baf46d9285be18c5275d1ded785aee6498`). A main contém `SLA.shortLabel = "a partir de 3 dias úteis"` e a implementação atual da Home; a antiga versão da #13 não deve ser reaplicada.
- PR #5 fechada sem merge como supersedida. `docs/skills/EMIL_DESIGN_ENGINEERING.md` já estava na main com o mesmo blob SHA da PR. Seu contrato R1–R5 foi portado e atualizado em `docs/EVOLUCAO_VIVA_360.md` (`2e7d0df8cd1df621a29e41d56a32ac02164f31d7`).
- `AGENTS.md` passou a apontar para o plano R1–R5 e esclarecer sua relação aditiva com o ciclo de oito macro-rodadas. Commit: `1abc19912353b9fe69c714d0f18023533b3a3618`.
- `roadmap.md` e `docs/INTEGRACAO_GITHUB_LOVABLE.md` atualizados com PRs fechadas, merge #10 e o bloqueio de publicação. Commits: `e2108ab0a4cf9bdf9d8d37eec8b53e3205017dcd`; `9091403150acf14b04c4f2f6a6d169c71f024a71`.

### Em andamento / pendente
- R1: código integrado e CI GitHub aprovada; publicação do HEAD atual da main não confirmada. Última evidência direta do editor mostra builds malsucedidos e preview desatualizado nos pushes recebidos até `020a2fe`; o commit mais novo `3c8d36c` e as atualizações desta conciliação ainda não foram confirmados no Lovable.
- Lovable: chamadas `get_project`/`list_edits`/`read_file` falharam internamente; a aba é somente leitura e não permite abrir **Detalhes**. Erro exato do build continua desconhecido. Fila de 37 mensagens pausada; não executar, limpar, reordenar nem enviar mensagens à fila.
- Publicação: não disparada nesta sessão; sem SHA publicado confirmado. Há registro de revisão publicada anteriormente, mas não prova publicação do HEAD atual. Verificação HTTP do domínio expirou nesta tentativa; smoke de produção não concluído.
- Vercel: checks externos de build-rate-limit são ignorados como infraestrutura não autorizada; nenhuma ação Vercel/Neon executada.

### Próxima sequência
1. Obter o erro completo em **Detalhes** do build no projeto Lovable original.
2. Corrigir somente a causa comprovada por micro-rodada Git e aguardar o preview atualizar.
3. Confirmar SHA sincronizado, preview e publicação no Lovable; então executar smoke de `/`, `/status-os`, `/assistente-de-sintomas` e rotas críticas.
4. Prosseguir R2–R5 da Evolução Viva 360° sobre a main atual, sem reconstruir a R1 nem reabrir PRs supersedidas.

**Contagem:** R1 = código/CI concluídos; publicação do HEAD atual pendente. R7 runtime já foi reconciliado seletivamente na main; a antiga PR #19 está encerrada. Próximo gate é Lovable build/preview/publicação, não nova implementação de motion.

## Evidência pós-sincronização documental no Lovable — 30/11/2026

- Após a atualização documental da main, a leitura direta do editor Lovable confirmou eventos **“Pushed from GitHub”** para os commits `2e7d0df`, `1abc199`, `e2108ab`, `9091403` e `aa0d4c9`.
- Cada item observado continua com **“Build malsucedido”** e **“A prévia está desatualizada”**. Portanto, o webhook/sincronismo de commits está chegando ao projeto original, mas o build do Lovable não está produzindo preview atualizado.
- A fila permanece com 37 mensagens pausadas. A interface ainda mostra `Reverting to earlier version…` / `Lovable is working…`; não retomar, executar, limpar, reordenar ou enviar nova mensagem.
- A leitura textual da aba expõe apenas o botão **Detalhes**, não o conteúdo do erro. Não há ação de clique no conector Browser disponível nesta sessão; `get_project` e `list_messages` também falham internamente. O erro exato permanece desconhecido.
- Nenhum deploy foi iniciado. O commit `aa0d4c9` foi recebido pelo histórico do editor e está associado a build falho/preview stale; não há SHA publicado confirmado nem smoke de produção.

**Próxima ação necessária:** abrir **Detalhes** no último build malsucedido do projeto Lovable original e fornecer o log integral. Corrigir somente a causa comprovada pelo Git; não tentar contornar via Vercel nem pela fila pausada.

## Micro-rodada — robustez de abertura da triagem — 30/11/2026

### Evidência e diagnóstico
- Main de referência: `d4d4b281de066322c0bd52fb2d426aa252b88d1c`.
- O CI #250 / run `46490731920` registrou falhas E2E no shard 4: `triage-portal-button`, `triage-events-lifecycle` e `triage-qualification-analytics` não encontraram o diálogo após os cliques.
- A mesma suíte havia passado no run `46488362224` (shard 4), incluindo os três cenários.
- O blob de `src/components/triage/GlobalTriageLauncher.tsx` era idêntico nas duas execuções (`76ac739e0af2465633b6b788935bc24a8be934fe`). Portanto, não foi atribuída uma regressão de runtime ao R1 ou ao merge #10.
- O trace do run `46490731920` confirma que o botão marcado recebeu o clique, mas o estado do diálogo não abriu. A causa exata do comportamento intermitente ainda não foi isolada.

### Correção proposta em branch
- Branch: `fix/triage-launcher-direct-open-20261130`.
- Commit de código: `86b5646bb6d2379cdb80074d63b4539a6452dbc6`.
- O launcher agora usa `openFresh` diretamente no caminho de clique delegado, evitando o round-trip interno por `CustomEvent` nesse caminho.
- O contrato público `triage:open` permanece ativo para eventos disparados por outros componentes.
- Nenhuma regra comercial, rota, dado, integração, feature flag, schema ou dependência foi alterada.
- A alteração ainda não está na `main`; aguarda revisão do diff e CI próprio da PR.

### Gates e publicação
- Não declarar a correção aprovada antes do CI da branch/PR.
- Não alterar nem limpar a fila antiga de 37 mensagens do Lovable.
- O projeto Lovable original continua com builds malsucedidos e prévia desatualizada; o conector API segue falhando internamente e o detalhe do erro ainda não está acessível nesta sessão.
- Nenhuma publicação foi iniciada. Não usar Vercel/Neon.

### Próximo passo
1. Abrir PR da branch e acompanhar o CI.
2. Se o CI passar, integrar a micro-rodada e confirmar a recepção do SHA no Lovable.
3. Obter o log do build Lovable pelo botão **Detalhes**, corrigir apenas a causa comprovada e só então atualizar preview/publicar.


### Atualização — CI #262 e correção de hidratação de rota — 30/11/2026

- PR #24 foi encerrada sem merge; a branch corretiva foi preservada e recebeu commit adicional para manter o evento público `triage:open` depois da abertura direta. Não houve alteração na `main`.
- HEAD da branch antes desta atualização: `0dc9515a233ec1b578e2fcfb3ec4b8ddb9e4ae82`.
- CI #262 / run `46499321021` nesse HEAD:
  - Verify: SUCCESS.
  - E2E shards 1, 2 e 3: SUCCESS.
  - E2E shard 4: FAILURE; 174 passed, 1 failed, 1 flaky, 1 skipped.
  - As 16 falhas de category/preclassificação da execução anterior desapareceram; os 12 cenários de pré-classificação e os 4 cenários de contexto regional passaram.
  - Falha determinística remanescente: `triage-portal-button.spec.ts`, caso “VOLTAR não faz o wizard avançar sozinho”; a abertura do diálogo não foi observada em 2 tentativas.
  - `triage-events-lifecycle` registrou 1 falha inicial recuperada no retry (flaky).
  - Security: SUCCESS; performance localidades: SUCCESS.
  - Lighthouse: FAILURE apenas no gate mobile da Home por `total-blocking-time = 4038.86ms`. A execução correspondente da main (run `46491613162`, SHA `d4d4b281`) aprovou Lighthouse; manter o gate e reavaliar no próximo HEAD, sem relaxar limites.
- Diagnóstico provável a validar: o efeito que fecha o modal por mudança de `location.pathname` pode reagir a uma atualização tardia do router durante hidratação inicial. Não foi declarado como causa confirmada.
- Correção adicionada na branch: commit `80a75773f6b593bcde79e2c593e9c34a6f73de1c`. O launcher agora fecha apenas quando `window.location.pathname` realmente muda, evitando tratar a sincronização inicial do router como navegação. Aguardar CI específico antes de considerar resolvido.
- PR substituta #26 aberta para executar os gates no HEAD atualizado. Nenhum merge, deploy ou publicação realizado.
- PR #23 (micro-rodada 2 da Home) segue aberta em branch independente e recebeu commits paralelos; não foi incorporada nem sobrescrita nesta correção.

### Próximos gates
1. CI integral no HEAD `80a75773`: triagem, E2E, Lighthouse, segurança e performance.
2. Se todos os gates aprovarem, integrar seletivamente a correção e conciliar com PR #23 sem sobrescrever seus commits.
3. Depois da integração, sincronizar Lovable e diagnosticar o build malsucedido a partir dos detalhes reais.
4. Publicar somente após confirmar build/preview e integridade de produção.


## Checkpoint PDT-R1-CI284-PR27 — conciliação após integração da triagem — 30/11/2026

### Estado da main e homologação
- HEAD atual da main: `c5d2b35bd8c886403580fd1912bc4d22bf3037b8`.
- PR #26 integrada por squash em `c5d2b35`: abertura direta do GlobalTriageLauncher, preservação do evento público `triage:open` e proteção contra fechamento indevido durante a hidratação inicial do router.
- CI #278 da PR #26 (run `46502163208`): Verify, E2E 4/4, Lighthouse, Security e Performance localidades SUCCESS. Os checks externos Vercel reportaram rate limit de deployment; nenhuma ação Vercel foi executada.
- CI #259 da main anterior (`d4d4b281`, run `46491613162`) concluiu SUCCESS em todos os 11 jobs, incluindo post-deploy smoke, auditoria de rotas, sitemaps e canonical parity. Esse smoke é evidência da versão servida após o commit anterior; não prova publicação do HEAD novo `c5d2b35`.
- CI #284 da main atual (`c5d2b35`, run `46526592594`) foi iniciada e estava em andamento no checkpoint; Verify e quatro shards E2E ainda não tinham conclusão registrada.

### Micro-rodadas paralelas
- PR #25 original (localização voluntária na Home) fechada sem merge por conflito documental após a integração #26. Branch original preservada. CI #281 no SHA original aprovou Verify, E2E 4/4, Lighthouse, Security e Performance localidades.
- PR #27 criada sobre a main atual, reaplicando seletivamente somente `GeoStatusChip.tsx`, `SmartLocationPrompt.tsx` e `e2e/geolocation-flow.spec.ts`; HEAD `6211726ef569edafbe0ab342a65e64b5890f53f7`. CI #285 (`46527007389`) estava em andamento; não integrar antes de todos os gates necessários concluírem.
- PR #23 (micro-rodada 2 da Home) continua aberta na branch original. CI #283 (`46502821976`) estava em andamento: Verify, shards E2E 1/3/4, Lighthouse, Security e Performance localidades SUCCESS; shard E2E 2 ainda em execução. A branch foi baseada em `d4d4b281` e ficou documentalmente divergente após a integração #26. Não fazer merge bruto; após o CI, reaplicar seletivamente os arquivos funcionais/testes sobre a main atual e reconciliar os documentos.

### Lovable e publicação
- Projeto original: `2b500118-071b-4717-8af5-0a679643d5ee`. Não criar projeto alternativo, não enviar mensagens novas e não tocar a fila pausada.
- Tentativas de leitura nesta rodada (`get_project`, `list_messages`, `list_edits`, `read_file`, `get_project_knowledge`) retornaram erro interno do conector. A leitura Browser também falhou porque o contexto de aba selecionado não estava disponível; não contornar a proteção.
- Última observação textual bem-sucedida do editor continua mostrando eventos “Pushed from GitHub” acompanhados de “Build malsucedido” e “A prévia está desatualizada”, com 37 mensagens na fila pausada. Não foi possível abrir **Detalhes** nem obter a causa do build nesta rodada.
- Nenhum deploy foi iniciado. Não há SHA atual confirmado como publicado no Lovable. Não usar Vercel/Neon.

### Próxima sequência
1. Aguardar os resultados dos runs #284, #283 e #285; não repetir testes já concluídos.
2. Reconciliar seletivamente a PR #23 sobre a main atual, preservando a Home e os commits paralelos, sem mesclar documentos conflitantes.
3. Integrar PR #27 somente após CI verde; depois atualizar o checkpoint cumulativo.
4. Recuperar acesso de leitura ao build Lovable original e abrir **Detalhes** do último build malsucedido. Corrigir a causa comprovada pelo Git.
5. Confirmar SHA sincronizado e preview atualizado no Lovable original; só então publicar e confirmar o SHA efetivamente publicado.

**Contagem:** PR #26 integrada; PR #27 aguardando CI; PR #23 aguardando conclusão do CI e conciliação da branch. R1 permanece com código integrado e homologação Git/CI avançando; publicação Lovable do HEAD atual ainda não confirmada.

---

## MICRO-RODADA 2 — conversão da Home e triagem contextual | 30/11/2026

**Branch:** `feat/home-conversion-micro-round-2-20261130`  
**Base conciliada:** `d4d4b281de066322c0bd52fb2d426aa252b88d1c`  
**Projeto:** Preciso de um Técnico — somente `hrq16000/precisodeumtecnico_2026`.

### Implementado nesta branch (aguardando CI/merge)
- [x] Jornada reordenada em `src/pages/Index.tsx`: Hero → prova social → sintomas → quiz → serviços → preços → vitrine dinâmica preservada → SmartSearch → orçamento → benefícios → marcas → regiões → avaliações → FAQ → links relacionados → CTA.
- [x] `AuthoritySince` removido apenas da Home; componente e demais consumidores preservados.
- [x] Faixa compacta de preços logo após `ServicesSection`, usando exclusivamente `PRICING.technicalVisit.startingPriceLabel`, `PRICING.pickupDelivery.priceLabel` e `COMMERCIAL.installments`.
- [x] Link discreto `Ver preços e condições` no Hero, sem segundo botão de WhatsApp e sem alterar atributos do CTA principal.
- [x] Benefícios continuam com seis cards; “Maior Rede do Brasil” foi mantido sem contagem, e “Satisfação Garantida” virou “O.S. rastreável” com link para `/consultar-os`.
- [x] Cards de sintomas abrem o `GlobalTriageLauncher` via deep-link canônico existente; equipamento/sintoma são validados por `deepLinkContext`. O card ambíguo de liga/desliga pré-preenche somente PC/Notebook. UTMs/localidade explícita são preservadas; sem JS ou com triagem desativada, o href original da página de serviço permanece como fallback.
- [x] Ciclo de avaliação verificado parcialmente: `StatusOrdemServico` já usa `buildReviewLink()` e expõe “Reenviar link de avaliação”; E2E agora confirma `/avaliar`, protocolo e UTMs.
- [ ] Mensagem de pedido de avaliação enviada pela empresa via WhatsApp ainda não está conectada. No repositório não existe handler de conclusão/admin de O.S. nem sender outbound: `/status-os` apenas consulta `get_service_order_status` e apresenta um link para o cliente abrir. Adicionar um CTA WhatsApp nessa página inverteria a direção da mensagem (cliente → empresa), não implementaria o pedido empresa → cliente. Não criar contrato ou fluxo paralelo; pendente localizar o emissor real da conclusão da O.S. e conectar `buildReviewLink()` nele. Moderação/publicação continua manual.
- [x] Relatório de funil passa a incluir `bySource`/superfície WhatsApp, normalizando underscores para kebab-case e agrupando por `data-wa-source`.
- [x] Gates explícitos adicionados à CI: `bun run check:prices` e `bun run check:layout`; o gate global de lint foi removido após falhar na baseline preexistente do repositório.

### Preservações verificadas no diff
- Nenhuma dependência nova.
- Nenhum asset/imagem foi removido, substituído ou ocultado; `ServicesSection` mantém os oito imports WebP, atributos, dimensões, lazy loading, decoding, onError e data-cinema existentes.
- Rotas, SEO/meta/canonical/JSON-LD, funil, atribuição, prova social fail-closed e atributos do CTA principal do Hero não foram alterados.
- `CatalogShowcase` e `RelatedLinksSection` foram mantidos; `AuthoritySince` permanece disponível para outras páginas.

### QA e medição
- [x] Adicionados E2E para a ordem da Home, valores derivados, responsividade 390/768/1440, CTA acima da dobra, seis cards de benefícios e carregamento das oito fotos WebP.
- [x] Adicionados E2E para deep-link/contexto dos seis cards de sintomas e fallback sem JavaScript.
- [x] Adicionado E2E para o link de avaliação existente gerado por `buildReviewLink()`, sem simular envio de WhatsApp que o projeto não implementa.
- [ ] CI integral desta branch: testes Vitest, CTA attrs, prices, claims, JSON-LD, layout, E2E 4 shards, Lighthouse, Security e Performance. Não declarar verde até o run terminar.
- [ ] QA manual final no preview Lovable original (390/768/1440, teclado e reduced-motion).
- **Baseline de funil não disponível:** o artefato persistido em `public/relatorios/funil-conversao.json` é de 14/08/2026 e contém zero eventos; não há export recente nem `FUNNEL_EVENTS_URL` acessível nesta sessão. Esse zero histórico não representa conversão real. Não inventar variação pré/pós; a nova dimensão por superfície permitirá medi-la quando a fonte de eventos atual for fornecida.
- [ ] Gerar relatório pré/pós com a mesma janela e fonte real; comparar cliques por `data-wa-source`.

### Em andamento / bloqueios
- PR #23 da MICRO-RODADA 2 aberta a partir desta branch; merge condicionado à CI integral verde e à reconciliação com a main.
- Lovable original: projeto `2b500118-071b-4717-8af5-0a679643d5ee`; publicação continua bloqueada por builds malsucedidos/preview desatualizado observados anteriormente. A fila de 37 mensagens permanece pausada; não executar, limpar ou reordenar. Não publicar até preview atualizado e SHA confirmado no editor.
- PR #19 e PR #13 foram encerradas sem merge como supersedidas; branches/HEADs preservados. PR #10 integrada.

### Próxima rodada — itens “PODE melhorar” fora do escopo atual
- Sintomas de outras verticais.
- Combobox pesquisável no `QuickQuoteForm`.
- Unificação de queries Supabase.
- Foto no Hero.
- Marquee de marcas.
- Timing do modal de localização.
- Remodelação completa.
- Qualquer alteração de preços, claims, rotas ou SEO não autorizada.

**Próximo checkpoint:** aguardar CI da PR desta rodada; corrigir somente falhas reais sem relaxar gates; integrar após aprovação; depois confirmar SHA/preview/publicação no Lovable original.


## MICRO-RODADA 2 — correções após CI inicial | 30/11/2026

**Base:** PR #23, branch `feat/home-conversion-micro-round-2-20261130`; HEAD `fc5933503202b668b4efd3123b29da47fd14d599`.

### Diagnóstico e correções aplicadas
- CI inicial `46494843773`: o gate novo `bun run lint` executou `eslint .` e reprovou por milhares de erros Prettier em arquivos preexistentes do repositório, não apenas nos arquivos desta rodada. O gate global foi removido da PR; nenhum gate que já existia na main foi relaxado. `check:prices` e `check:layout` permanecem.
- E2E shard 4: seis testes dos cards da Home encontraram `pdt_triage_deeplink_v1` nulo porque a navegação via hash abriu o launcher sem persistir o contexto de forma confiável. A Home agora resolve/valida o contexto por import lazy, persiste no sessionStorage e no draft, e chama o contrato público `openTriage`/`triage:open`; não muda a rota de origem. Se o módulo falhar, mantém a navegação canônica do card.
- Cards sem sintoma removem aliases `servico` e `service` para impedir que um filtro antigo pré-selecione sintoma incompatível. E2E atualizado para reproduzir essa colisão.
- Relatório de funil: taxa de conversão agora é `null`/`n/d` quando não há views, em vez de mostrar 0% indevidamente. O breakdown aceita `source` e fallback para `surface` quando o evento não traz `source`.

### Homologação paralela
- PR #24 fechada sem merge após CI `46496254896`: Verify, shards 1–3, Lighthouse, Security e Performance PASS; shard 4 falhou em 16 testes que esperam o evento público `triage:open`. A abordagem de chamada direta a `openFresh()` foi encerrada como reprovada, branch preservada.
- PR #23 recebeu novo run CI `46499448362` no HEAD `fc593350`; estava QUEUED na última consulta. Não integrar até todos os gates obrigatórios concluírem.

### Riscos/pendências não escondidos
- A fusão do contexto com um draft já preenchido ainda prioriza respostas anteriores; decidir explicitamente se a escolha de um card da Home deve reiniciar equipamento/sintoma ou preservar o draft em andamento. Não limpar o draft automaticamente sem decisão de produto.
- O agrupamento de superfície usa `source ?? surface`; algumas chamadas existentes ainda podem enviar `source` diferente do `data-wa-source` do elemento. Fazer inventário e alinhar os emissores reais antes de afirmar que o relatório é uma reprodução perfeita do atributo DOM.
- Link de avaliação está implementado em `/status-os`, mas o envio ativo de pedido pela empresa via WhatsApp continua sem handler/sender de conclusão de O.S. no repositório.
- Preview/publicação Lovable permanece bloqueado por build malsucedido e prévia desatualizada; fila antiga de 37 mensagens pausada e intocada. Nenhum deploy foi iniciado; não usar Vercel/Neon.

**Próximo checkpoint:** observar CI `46499448362`; corrigir apenas falhas específicas introduzidas pela PR #23. Se falhas forem comprovadamente preexistentes, comparar com a CI da main e documentar sem mascarar. Depois homologar preview Lovable no projeto original e confirmar SHA antes de publicar.

### Ajuste de robustez da triagem Home — 30/11/2026

- [x] O contrato de openTriage agora usa o tipo canônico TriageOpenDetail; preserva cidade/bairro explícitos no evento e elimina incompatibilidade de tipos.
- [x] O card “Trava com muitos programas abertos” pré-preenche somente PC/Notebook. O card não identifica inequivocamente um sintoma do catálogo e não deve forçar virus_slow.
- [x] Os testes de triagem agora suprimem o SmartLocationPrompt e aguardam o diálogo nomeado “Triagem técnica”; o prompt “Onde você está?” não pode mais gerar falso positivo.
- [x] O E2E da Home usa a mesma supressão do prompt para medições determinísticas.
- [x] O E2E de movimento da câmera mede metade da altura real do Hero, sem limite fixo de 450px.
- [ ] Aguardar novo CI após este commit; execução 46499448362 estava enfileirada no HEAD anterior 4f31d99.
- [ ] Validar o wizard e os dados pré-selecionados no preview; não considerar a abertura do diálogo isoladamente como prova de persistência do contexto.


### Acessibilidade do novo link de O.S. — 30/11/2026

- [x] Link “Consultar status da O.S.” recebeu indicador explícito de foco visível por teclado.
- [x] E2E da Home agora verifica foco no link e presença do anel de foco, além de visibilidade.


### Alinhamento do relatório por superfície — 30/11/2026

- [x] `bySource` prioriza `surface` (correspondente ao `data-wa-source`) e usa `source` apenas como fallback; evita agrupar pela origem semântica quando ela diverge da superfície visual.
- [x] Os três CTAs de WhatsApp de `BairroDetalhe` emitem `surface: neighborhood-detail` na fila local, alinhado ao atributo DOM.
- [x] `MensagensProntas` usa `trackWhatsAppClick` e registra `surface: mensagens-prontas`, mantendo o evento legado e passando a alimentar o relatório local.
- [x] Taxa sem denominador permanece `null`/`n/d`; nenhuma taxa zero é fabricada para superfícies com apenas cliques.
- [ ] Revalidar CI e relatório após os ajustes; não declarar medição de conversão sem export real de page views.


### Reconciliação da MICRO-RODADA 2 com a main atual — 30/11/2026

- A branch da PR #23 foi reconciliada com a main `c5d2b35bd8c886403580fd1912bc4d22bf3037b8` pelo commit `bb75cc75d1186e4809fdae7799a5e8984906ce77`, com duas linhas parentais; o HEAD original `f0e191a397c3895f1efcb1169bbe6044d35bcc94` foi preservado como segundo parent.
- As alterações funcionais/testes da PR serão reaplicadas sobre a árvore atual da main. As correções posteriores do `GlobalTriageLauncher` e os registros main-only serão preservados; sem force-push ou sobrescrita de commits.
- CI pré-reconciliação #283 (`46502821976`) no SHA original: Verify, E2E shards 1/3/4, Lighthouse, Security e Performance localidades aprovados; shard 2 ainda em execução na consulta. A CI do HEAD reconciliado deverá concluir integralmente antes de qualquer merge.
- `bun run lint` permanece sem aprovação: o histórico registra falha global na baseline preexistente de formatação do repositório. O gate não foi mascarado nem substituído por formatação global; não declarar esse item aprovado.
- Avaliações: `buildReviewLink()` gera o link `/avaliar` usado pelo cliente na página de status da O.S.; não foi encontrado sender/handler outbound de WhatsApp empresa → cliente nem ponto de conclusão de O.S. disponível neste repositório. Integração outbound permanece pendente, sem criar contrato paralelo.
- Medição: não há export atual de eventos nem `FUNNEL_EVENTS_URL` acessível. O relatório histórico zerado não é baseline válida; nenhuma variação de conversão foi inventada. `bySource` fica pronto para dados reais por superfície.
- Lovable: o projeto original continua sem confirmação de sincronização/preview do novo SHA; as chamadas de leitura do conector retornaram erro interno. Nenhum deploy foi iniciado. Não usar Vercel/Neon nem tocar a fila pausada.
- Próximo passo: aguardar CI integral do HEAD reconciliado, corrigir apenas falhas introduzidas, confirmar SHA e preview no Lovable original; publicar somente após os gates e a confirmação visual.

### Resultado da CI pré-reconciliação e revalidação necessária — 30/11/2026

- CI #283 (`46502821976`) concluiu SUCCESS no SHA original `f0e191a397c3895f1efcb1169bbe6044d35bcc94`: Verify, quatro shards E2E, Lighthouse, Security e Performance localidades aprovados. Esse resultado valida o SHA original, não o commit de merge `bb75cc75`.
- A PR sucessora #28 foi criada a partir do commit reconciliado `bb75cc75`; posteriormente a main recebeu novos commits documentais, exigindo nova conciliação antes da homologação final. A PR #28 será mantida como histórico supersedido, sem perda de commits.
- Não mesclar nem publicar até a CI do SHA reconciliado concluir integralmente. `bun run lint` global continua sem aprovação por falhas de formatação preexistentes documentadas; não foi mascarado.
- A chamada `buildReviewLink()` existente cria um link `/avaliar` exibido ao cliente em `/status-os`; não há envio outbound WhatsApp empresa → cliente nem handler de conclusão da O.S. identificado. Manter como pendência explícita.
- A fonte real de eventos de conversão continua indisponível; não produzir comparação pré/pós com o JSON histórico zerado.
- Lovable original ainda sem SHA/preview confirmado; sem deploy.


### Atualização — conciliação de commits documentais concorrentes — 30/11/2026

- A main avançou de `c5d2b35` para `a994cd9` com commits documentais posteriores, incluindo atualização do `roadmap.md`. Nenhuma alteração de runtime foi identificada nesses commits.
- A árvore da MICRO-RODADA 2 foi novamente conciliada com essa main mais recente, preservando os deltas funcionais/testes da PR e unindo `roadmap.md` e `docs/STATUS_EXECUCAO.md` sem descartar os registros paralelos.
- A CI #283 continua válida apenas para o SHA original `f0e191a`; a CI da árvore final conciliada ainda precisa ser executada em PR sucessora. Não integrar nem publicar com base na CI antiga.
- `bun run lint` global permanece pendente por falhas de formatação preexistentes documentadas; nenhum resultado verde foi atribuído a esse gate.
- Item de avaliação outbound permanece pendente: `buildReviewLink()` gera o link para o cliente, mas não existe sender/handler empresa → cliente ou ponto de conclusão da O.S. neste repositório.
- Medição pré/pós segue pendente por falta de fonte real de eventos; não usar o relatório histórico zerado como baseline.
- Lovable permanece sem confirmação de SHA/preview; nenhuma publicação foi iniciada.

## GEO-R1.1 — minimização e escolha voluntária (29/12/2026, 21h41 BRT)

- **Base verificada:** main `d91fce313bb40142380e18c2ca3550d75b45cabc` = Lovable latest/publicado; referência [EncontreUm Platform §13/14.5](https://github.com/hrq16000-a11y/encontreum-platform/blob/main/docs/UNIVERSAL-ECOSYSTEM-CORE.md), PR central #28. A entrega anual 0WEB foi confirmada antes desta intervenção.
- **Reconciliação:** PR #27 antiga (HEAD `b1a982a2`, base `c5d2b35b`) tem 20 arquivos, incluindo CI, páginas e alterações de conversão não pertinentes. Preservada intacta; a frente focal `fix/pdt-geo-minimization-20261229-r1` parte de main atual e não promove árvore antiga. Inventário estático de 434 arquivos fonte e 106 E2E: leitores diretos das chaves são SmartLocationPrompt, useUserRegion, geoPrefill e whatsapp; reverseGeocode é chamado apenas no prompt; nenhum acesso a dados reais.
- **Implementado:** limite comum de storage; elimina cache legado por coordenadas, sanitiza registros técnicos na hidratação e antes de leitura, nunca grava coordenadas/accuracy/rua/número/CEP inferidos; GeoIP Brasil com cidade+UF normalizada primeiro, sem município fictício no fallback. GPS somente em ação explícita (chip abre diálogo voluntariamente), coordenadas aproximadas transitórias em consulta ao provedor existente, zoom municipal e cache desabilitado. Falha não inventa sucesso, resposta tardia invalidada após edição/fechamento/reset/navegação. Preserva endereço fornecido explicitamente e os fluxos próprios de OS/triagem (sem tocar registros, banco, preço, funil ou política comercial); WhatsApp genérico não utiliza endereço GPS legado. Cidade/UF precisam estar preenchidas para novo registro, mas localidade parcial histórica continua como sugestão editável.
- **Validação focal local:** três suítes Vitest com 13/13 testes aprovados (armazenamento, reverso em mock, três corridas de GPS com componente React e regressão geoPrefill), parse TS de 12 arquivos sem erro, typecheck estrito do núcleo puro aprovado. Typecheck ampliado em checkout parcial com dependências locais de outro projeto não conclusivo (dependência analytics ausente e router incompatível); CI canônico e E2E completos ainda pendentes. Atualizados testes de navegação para abertura voluntária, dados legados, falha, permissão negada e resposta tardia; nada enviado a lead/WhatsApp real.
- **Pendente após este delta:** validar município+UF por ID IBGE oficial através do conector server-to-server existente da EncontreUm (ainda não habilitado para PDT), autocomplete oficial e teste de fallback contratado. Não afirmar adoção integral do Core nem inventar IDs. Sem nova infraestrutura/provedor pago, sem credencial, flag, dados/DB, DNS ou Vercel. A publicação, autorizada pelo fluxo normal do projeto, depende do CI integral, reconciliação com main e SHA exato publicado no Lovable.

### GEO-R1.1 — revisão focal 29/12/2026, 22h02 BRT
- CI candidato inicial `52648027105`: verify, E2E shards 1/3/4, Lighthouse, performance-localidades e security aprovados; shard 2 reprovou B/D/G exclusivamente por seletor Playwright ambíguo ("Confirmar" também encontra o chip de localização). Escopo do diálogo + nome exato; sem reduzir testes.
- Revisão Codex identificou perda do rascunho não confirmado ao fechar e reabrir. Verificado no fluxo: agora preserva cidade/endereço editados apenas em memória, não grava ao fechar; confirmação/reset explícitos limpam a marca de rascunho. Se GPS é solicitado com rascunho sujo, não persiste dados manuais até confirmação. Testes de componente adicionais cobrem reabertura, reset e GPS com endereço ainda não confirmado; E2E Escape incluído.
- QA focal atualizado: 16/16 Vitest com 3 suítes, parse TS dos três arquivos atualizados. Aguarda CI integral novo HEAD da mesma PR #34; nenhum merge ou publicação.
