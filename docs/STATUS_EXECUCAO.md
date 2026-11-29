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
