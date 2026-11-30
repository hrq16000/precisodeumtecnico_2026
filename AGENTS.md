# AGENTS.md — precisodeumtecnico_2026

## Identidade e sincronização obrigatórias — Preciso de um Técnico (29/11/2026)

- Este é o projeto pioneiro **Preciso de um Técnico**, distinto de **Encontre um Técnico**. Nunca misturar repositórios, branches, dados, integrações ou instruções dos dois produtos.
- Repositório canônico: `hrq16000/precisodeumtecnico_2026`. Projeto Lovable existente: `2b500118-071b-4717-8af5-0a679643d5ee`. A branch acompanhada pelo Lovable é `main`.
- O README documenta a sincronização bidirecional: alterações no Lovable são commitadas neste repositório; alterações integradas à `main` retornam ao projeto Lovable. Branches de trabalho e PRs abertas não aparecem no projeto conectado até serem integradas à `main`.
- **Não usar Vercel** para desenvolvimento, preview, build, deploy, DNS, configuração ou validação deste projeto. Qualquer referência histórica a Vercel não constitui autorização nem requisito de gate.
- Não fazer force-push, reset destrutivo ou sobrescrita de alterações do Lovable. Antes de integrar PR, reconciliar com o HEAD atual da `main`, verificar sobreposições e exigir CI integral aprovado.
- A `main` está sem proteção de branch no checkpoint atual. Não ativar proteção que possa bloquear os commits diretos do Lovable sem antes validar um modelo compatível com a integração.
- Não declarar sincronização apenas porque uma PR foi criada ou um commit foi feito: confirmar no Lovable o mesmo SHA da `main` e o estado “In sync with GitHub”. Sincronização não equivale a publicação.

Instruções incrementais para referências visuais. Consultar antes o README e os contratos locais.

## Adoção controlada de referências visuais (17/11/2026)

- **TasteSkill** (https://www.tasteskill.dev/): adotar método de direção visual, originalidade, tipografia e revisão responsiva; não importar um template universal.
- **Transitions.dev** (https://transitions.dev/): preferir CSS para microtransições com propósito; respeitar `prefers-reduced-motion`, foco visível, teclado e touch.
- **React Bits** (https://reactbits.dev/): reutilizar componente gratuito apenas se compatível, sob análise MIT + Commons Clause, dependências, LCP e hidratação; sem Pro sem licença.
- **RiseClub** (https://riseclub.tech/): observar ideias de comunidade, cursos e notícias; produzir conteúdo original, nunca copiar marca, interface, imagens ou base de usuários.
- Escopo: Portal de serviços técnicos: aprimorar filtros, CTA e jornada de solicitação, sem afetar preços, consentimento, rotas, funil e indexação.
- Implementar mudanças funcionais só em PRs pequenas com gates existentes, QA em 390/1440 quando houver UI e fallback sem animação. Preservar SEO, privacidade, dados, integrações e produção.
- Não instalar CLIs, skills, pacotes externos ou serviços pagos de forma automática. Regras existentes do projeto têm precedência.

## Build output contracts

- Resolve client artifacts through `scripts/lib/build-output.ts` in postbuild gates, CI and preview; prefer `dist/client` with standalone Nitro fallbacks, and fail when no build exists so checks cannot silently inspect source assets.
- Keep official service-order results authoritative; offer local receipts only after an empty or failed protocol lookup, without equating a local receipt with confirmed service status or altering existing records.

## Padrão universal de contato e seleção contextual (27/11/2026)

- **Privacidade e identidade:** não publicar faixas decorativas de “Informações de contato” com e-mail operacional, cidade/endereço da operação, nome institucional antigo (Ping Soluções) ou cartões redundantes. Usar a marca própria do projeto e o canal/funil oficial existente. Não substituir a razão social por um nome inventado: aguardar a nova identidade confirmada. Distinguir informação promocional de identificação legal obrigatória, requisitos do comércio, privacidade/LGPD, endereço de cliente/loja autorizado e área geográfica de atendimento/SEO; preservar contratos e dados privados, sem alterar CNPJ, termos, integrações ou dados de terceiros por inferência.
- **Funil contextual em popup:** em CTAs de atendimento, orçamento, suporte, indicação ou cadastro, abrir o fluxo canônico sobre a página de origem (dialog/modal acessível, sheet no mobile quando adequado). Não navegar para uma página de contato como caminho comum. Preservar a rota e posição de scroll e capturar origem/posicionamento, especialidade, problema, objetivo, cidade/UF/bairro, modalidade/urgência apenas quando realmente conhecidos pela rota/ação ou selecionados pelo visitante. Reaproveitar contexto existente; não perguntar novamente nem obrigar a selecionar o que já foi confirmado. Permitir revisar/corrigir antes do envio. Manter link direto existente como fallback SSR/sem JS ou entrada deliberada, sem duplicar funil. Foco inicial e retorno ao gatilho, Escape, scroll interno, acessibilidade/teclado e reduced-motion; não perder rascunho por fechamento acidental.
- **Seleção inteligente universal:** para campos de escolha pesquisáveis (objetivo, especialidade, categoria, município, UF/bairro, serviço/produto, filtros e seletores administrativos compatíveis), permitir digitação + sugestões/autocomplete + seleção; não exigir percorrer catálogos extensos. Preferir componente combobox acessível já existente ou nativo comprovado; busca tolerante a caixa/acentos e sinônimos do catálogo, resultados priorizados e limitados, grupos quando úteis, estados vazio/loading/erro, navegação ↑/↓/Enter/Escape, toque e foco. Escolha automática somente quando correspondência inequívoca e confirmável, sem fingir decisão do visitante; guardar IDs canônicos, texto livre apenas onde permitido, e opção “Outro”/manual. Para escolhas pequenas, priorizar clareza e interação simples; quando compatível, permitir digitar. Preservar validação no servidor, catálogos, permissões, consentimento e contratos de checkout.
- **Contexto e dados:** prioridade = escolha explícita do visitante > contexto inequívoco da página/gatilho > defaults seguros; nunca sobrescrever edição ou inferir cidade/especialidade desconhecida. Origem imutável da abertura, UTM/atribuição sanitizadas; não incluir respostas, endereço, e-mail, telefone, dados privados, tokens ou texto livre em URL, analytics ou logs. Não armazenar ou enviar automaticamente; preservar as regras locais existentes de persistência autorizada, preços, revisão, consentimento e canal oficial.
- **QA/GO:** 390/768/1440 + teclado, reduced-motion, texto longo, lista de 100+ itens, pesquisa com/sem acento, vazio, seleção/auto-preenchimento explícito, edição/retorno, abrir/fechar na origem, contexto de serviço/cidade/problema e quatro intenções aplicáveis; nenhum envio real em QA. Preservar SSR, canonical, sitemap, SEO, LCP, acessibilidade, segurança, regras comerciais e isolamento por marca.
- **Execução:** norma permanente, não implementação estrutural automática. Inventariar os seletores/CTAs existentes, reutilizar a triagem/modal/combobox realmente compatível, integrar em micro-PR própria por projeto na futura rodada dedicada e publicar só com gates locais e confirmação. Não instalar dependências nem rodar agente/fila/Max do Lovable para esta documentação.

## R19 — Busca e contato pesquisáveis (28/11/2026)
- Preservar `GlobalTriageLauncher`, perguntas adaptativas e autocomplete de localidades por rotas reais. O SmartSearchWidget usa o ID canônico de equipamento e encaminha cidade/bairro na mesma rota; ContactForm pesquisa serviço e município já previstos, com “Outro/Outra” existente. Digitação sem confirmação não altera o valor salvo; não criar localidade, contrato ou serviço fictício.
- Sem novo motion, dependências, pagamentos, preços, dados ou alterações de host. QA Vitest e Playwright em 390/768/1440, sem submissão; não remover área geográfica de atendimento legítima. Publicar só após gates locais e vínculo confirmado.

## Contrato de evolução do motor de atendimento e CRM (28/11/2026)

- Norma permanente e plano pós-ciclo visual: [docs/CONTRATO_MOTOR_ATENDIMENTO_E_CRM.md](docs/CONTRATO_MOTOR_ATENDIMENTO_E_CRM.md). Regras de cidade/bairro/UF contextual, classificação de modalidade, evidência necessária, persistência privada antes do WhatsApp, Google Sheets/CRM e CTA acessível. Respeitar o perfil local e os contratos vigentes. Registro documental; execução somente após concluir o ciclo visual atual.

## Contrato de SEO, descoberta por IA e inteligência comercial — Rodadas 21–30 (28/11/2026)

- Norma permanente: [docs/CONTRATO_SEO_CONHECIMENTO_IA.md](docs/CONTRATO_SEO_CONHECIMENTO_IA.md). Executar em micro-rodadas, começando por imagens sociais/metadata; depois Schema.org com auditoria, SEO técnico, conhecimento, preços reais, recomendações, simulador, analytics, autoridade temática e consolidação. Respeitar a aderência local, privacidade, dados reais, gates atuais e autorização específica de custos. Documentação não equivale a alteração funcional, merge, deploy, indexação ou recomendação por IA.
- Scheduled edge functions (triage-media-cleanup/alerts) require the x-internal-cron-token header verified via verify_internal_cron_token(); why: they run with service-role and must not be publicly callable.
- Symptom assistant (`src/lib/symptomAssistant*.ts`) uses AI Gateway SDK with strict JSON schema; prices are derived in code from the route, never from the model; why: commercial claims are fail-closed.
- Production smoke (`scripts/smoke-production.ts`, hourly workflow) is fetch-only; why: Lovable publishes do not trigger GitHub events, so hourly polling bounds detection to 1h.

## Evolução 360° — ciclo local de 8 macro-rodadas (29/11/2026)

- Fonte operacional: [docs/EVOLUCAO_360.md](docs/EVOLUCAO_360.md), complementa (não substitui) contratos atuais e `roadmap.md`. Executar somente a micro-rodada pendente após reconciliar main/PRs/Lovable. Manter documentação reutilizável por outros projetos sem alterar outros repositórios.
- R1: estabilização; R2: triagem e assistente; R3: atribuição/consentimento; R4: migração segura do blog; R5: conteúdo local; R6: gestão de OS; R7: UX/performance; R8: SEO/indexação e homologação. Não rodar Max/fila Lovable. Não publicar alteração sem gate; registrar separadamente baseline, implementação, validação, merge, deploy e publicação real.
- Rotas estáticas migradas para `head()` nativo devem ter uma única fonte de metadados, utilizando o resolver OG existente e mantendo os schemas necessários. Não estender a migração de SSR em massa sem validar contratos por rota.


## Fonte única GitHub/Lovable — Preciso de um Técnico (29/11/2026)

- Repositório canônico e único: `hrq16000/precisodeumtecnico_2026`; o projeto Lovable existente está confirmado em Settings → Git, conectado a este repositório e à branch `main`, com status “In sync with GitHub”. Não recriar ou trocar o vínculo.
- Todas as mudanças, documentação, branches e PRs permanecem neste repositório. O Lovable acompanha `main`; commits em branches/PRs não aparecem no projeto sincronizado até serem integrados à `main`. Sincronização não equivale a publicação.
- `hrq16000-a11y/precisodeumtecnico_old`/ `precisodeum_old` é somente histórico; não enviar novas alterações nem criar linha paralela.
- Seguir [docs/INTEGRACAO_GITHUB_LOVABLE.md](docs/INTEGRACAO_GITHUB_LOVABLE.md) para merge, sincronização, preview e publicação. Não fazer merge com CI vermelho; não relaxar gates; não editar simultaneamente no Lovable e no GitHub sem reconciliação. Não rodar fila/Max nem gastar créditos do Lovable sem autorização explícita.

- MCP uses the TanStack plugin at `/mcp` with verified OAuth tokens and the OAuth client claim required; why: public publication must not permit anonymous tool calls or copied app sessions.
- Login and registration preserve canonical same-origin consent return paths; why: authorization IDs must survive authentication without open redirects.

## Continuidade operacional — feito, em andamento e pendente (29/11/2026)

- Regra permanente: antes de cada intervenção, conferir AGENTS.md, documentação/roadmap local, HEAD da branch oficial, PRs/commits/checks e estado de publicação, conciliando as frentes paralelas. Respeitar escopo reservado, particularidades e infraestrutura deste projeto; não misturar dados, código ou credenciais de outros projetos.
- Atualizar o registro de evolução existente ao iniciar, durante mudanças de estado, ao pausar e ao finalizar cada micro-rodada: **feito** (evidências), **em andamento** (frente/responsável quando identificado, base/branch/PR, escopo/arquivos e próxima validação), **pendente** (prioridade e próxima ação), **bloqueado** (causa e pré-requisito). Se não houver registro equivalente, adotar `docs/STATUS_EXECUCAO.md`. Preservar histórico e decisões; não duplicar roadmaps ou criar painéis paralelos.
- Separar planejado, implementado, validado, integrado à branch oficial, sincronizado quando aplicável, publicado e homologado. Registrar SHA/PR, gates e resultados, evidência de produção, rollback seguro, pendências e contagem real de rodadas; não presumir sucesso nem inventar evidência. Ao retomar, usar esse checkpoint e atualizar somente o delta.
- Não repetir auditorias/implementações homologadas, não interromper trabalho alheio nem sobrescrever arquivos de outra frente; reconciliar diffs e contratos antes de merge. Micro-rodadas e QA proporcional; publication gate vigente e host autorizado de cada projeto. Documentação não equivale a release; sem credenciais/PII e sem fila/Max Mode Lovable ou gasto adicional presumido.
- Decisão local obrigatória: Preciso de um Técnico é o projeto pioneiro, independente de Encontre um Técnico. Usar exclusivamente GitHub `hrq16000/precisodeumtecnico_2026:main` e Lovable existente; Vercel proibido em qualquer etapa. Preservar Lovable Cloud sem Supabase dedicado e sem migração de banco. Não integrar PRs #12/#14 como solução de Vercel. Ler [STATUS_EXECUCAO.md](docs/STATUS_EXECUCAO.md) e roadmap.md; não confundir PR aberta com atualização no Lovable. O SHA publicado precisa de confirmação no próprio Lovable.


## Atualizações de governança incorporadas pela main — 30/11/2026

- Cron edge functions verify `x-internal-cron-token`; why: service-role.
- Symptom assistant needs sign-in; prices from code; why: paid AI, fail-closed.
- `scripts/smoke-production.ts` hourly fetch-only; why: publishes emit no GitHub events.
- `/mcp` requires verified OAuth with client claim; why: no anonymous tools.
- Auth keeps validated same-origin return paths; why: no open redirects.
- Catalog writes and admin sign-in gate on `has_role` admin; public catalog via signed URLs; why: private bucket.


## Skill universal — Cinematic Motion & Scroll Experience (30/11/2026)

- Contrato permanente: [docs/SKILL_CINEMATIC_MOTION_ENGINE.md](docs/SKILL_CINEMATIC_MOTION_ENGINE.md). Consultar antes de criar ou ampliar animações.
- Aplicar por contexto os cinco grupos (scroll, 3D, tipografia cinética, microinterações e scroll avançado) e os quatro níveis de adoção. Não copiar identidade/conteúdo de referências nem atribuir tecnologias sem evidência.
- Reutilizar CSS 3D, WAAPI, Intersection Observer e componentes existentes antes de avaliar bibliotecas. Não instalar Motion/GSAP/Three.js/Lenis automaticamente. Preservar SSR visível, reduced-motion, teclado, touch, SEO, formulários, triagem e budgets.
- Em atendimento, autenticação e admin, priorizar clareza e velocidade; não impor efeitos pesados. Validar 390/768/1440, JavaScript desabilitado, foco, movimento reduzido, navegação e Web Vitals.
- Esta skill não autoriza Vercel, mudança de banco, nova infraestrutura, fila/Max Mode ou gasto de créditos Lovable. Regras específicas deste projeto prevalecem.

## Diretriz de motion autoral — Emil + Reanimate

- O portal deve ser vivo, dinâmico e interativo nas superfícies aplicáveis, com estados úteis e movimento proporcional ao contexto, sem loops gratuitos nem atraso na tarefa.
- Consultar [docs/skills/EMIL_DESIGN_ENGINEERING.md](docs/skills/EMIL_DESIGN_ENGINEERING.md) antes de refinar interações. Reanimate complementa timing/easing/stagger; não instalar CLI/binários nem copiar UI, ativos ou código de terceiros.
- Reutilizar componentes canônicos e conciliar a main atual antes de qualquer expansão. Preservar reduced-motion, acessibilidade, performance, contratos comerciais e gates vigentes.


## Execução operacional — Evolução Viva 360° (30/11/2026)

- Plano de superfícies Home-first R1–R5: [docs/EVOLUCAO_VIVA_360.md](docs/EVOLUCAO_VIVA_360.md). Aplicar a todas as páginas e superfícies pertinentes, não somente à Home.
- O plano R1–R5 complementa o ciclo de oito macro-rodadas de [docs/EVOLUCAO_360.md](docs/EVOLUCAO_360.md); não reiniciar nem substituir o histórico.
- Em cada página, classificar capacidades como REQUIRED, OPTIONAL ou NOT_APPLICABLE e registrar evidência. Explorar Emil, Reanimate, React Bits, GSAP, Transitions.dev e recursos existentes conforme licença, arquitetura, SSR, acessibilidade e performance; não instalar dependências/CLIs/binários automaticamente.