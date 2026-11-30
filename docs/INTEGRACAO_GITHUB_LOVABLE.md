# Integração oficial GitHub ↔ Lovable — Preciso de um Técnico

**Atualização:** 29/11/2026  
**Projeto:** Preciso de um Técnico 2026 — projeto pioneiro, distinto de Encontre um Técnico.

## Identidade canônica

- **Repositório único:** https://github.com/hrq16000/precisodeumtecnico_2026
- **Branch conectada:** `main`
- **Projeto Lovable existente:** https://lovable.dev/projects/2b500118-071b-4717-8af5-0a679643d5ee
- **README:** confirma que o Lovable envia commits diretamente ao repositório e que commits integrados à `main` sincronizam de volta ao projeto.
- Não criar outro projeto Lovable, outro repositório ou uma linha paralela para contornar a integração.
- Não misturar com Encontre um Técnico, que é outro produto e outro repositório.

## Evidências e estado observado

- A captura de tela enviada pelo proprietário em 29/11/2026 mostrava **Project Settings → Git** conectado ao repositório correto, branch `main`, com a indicação “In sync with GitHub”. Essa é uma confirmação visual histórica do vínculo.
- HEAD atual da `main` no início desta reconciliação: `fb57681a9103fc977a57b6834cb1a0efae899621`.
- O commit `fb57681a` foi criado pelo usuário técnico `lovable-dev[bot]` e alterou `roadmap.md`. Isso confirma que a direção Lovable → GitHub está ativa.
- A leitura atual do projeto pela integração de API do Lovable retornou erro interno nesta sessão. Portanto, não se declara uma nova confirmação visual do SHA no editor. Quando o acesso estiver disponível, conferir em Settings → Git se o projeto mostra o mesmo SHA da `main` e “In sync with GitHub”.
- No checkpoint, a `main` está sem proteção de branch e sem required status checks. Não ativar proteção que possa bloquear os commits diretos do Lovable sem validar previamente um modelo compatível.

## Contrato de sincronização

1. O Lovable acompanha a branch `main`; ela é a única linha que deve refletir o código integrado no editor.
2. Alterações em branches de trabalho e PRs abertas permanecem no GitHub e **não aparecem no projeto Lovable conectado** até serem integradas à `main`.
3. Alterações realizadas no Lovable são commitadas no repositório conectado, conforme o README.
4. Depois de uma integração aprovada na `main`, verificar no Lovable o SHA exato e a indicação “In sync with GitHub”.
5. Sincronização não significa preview homologado nem publicação. Preview, smoke e publicação são etapas distintas e exigem autorização/gates próprios.
6. Não editar simultaneamente no Lovable e em branches Git sem reconciliação explícita. Não usar force-push, reset destrutivo ou sobrescrita de alterações.
7. Não integrar PR com CI vermelho, checks pendentes ou regressões conhecidas. Não reduzir budgets, excluir testes ou falsificar aprovação.

## Restrição de plataforma

**Este projeto usa GitHub + Lovable. Não usar Vercel** para desenvolvimento, build, preview, deploy, DNS, aliases, configuração ou validação. Qualquer status ou documento histórico de Vercel não é gate deste projeto e não autoriza seu uso.

Esta reconciliação não altera banco de dados, secrets, domínio ou publicação. Mudanças de backend/banco precisam de uma ordem e homologação próprias.

## PRs e bloqueios conhecidos

- **PR #9 — E360-R1.1–R1.18:** candidata principal de consolidação, mas ainda não liberada. Antes desta atualização, tinha 31 commits, 172 arquivos e estava um commit atrás da `main`. Foi reconciliada com o HEAD da `main` nesta branch, sem force-push.
- **CI anterior da PR #9 (run 46318325059, no HEAD anterior):** Verify PASS; E2E shards 2 e 3 FAILURE; Lighthouse desktop FAILURE; guard de segurança para coordenadas GPS brutas em analytics FAILURE; performance das localidades PASS. O novo HEAD precisa de CI integral própria. Não fazer merge enquanto houver falhas.
- **PR #8:** permanece aberta e tem histórico divergente/sobreposto com a #9. Não integrar ambas automaticamente. Identificar diferenças exclusivas antes de qualquer cherry-pick ou fechamento.
- **PRs #10 e #11:** permanecem abertas, com bases antigas e arquivos sobrepostos à candidata #9. Reavaliar contra a `main` atual e verificar se suas alterações já estão incorporadas antes de integrar.
- **PR #12:** contém alterações de Vercel/Neon e está fora do escopo desta execução. Não integrar nem usar como base para sincronização.
- Nenhuma dessas PRs é considerada publicada apenas por estar aberta, atualizada ou com preview disponível.

## Sequência segura

1. Reconciliar cada branch candidata com a `main` atual sem sobrescrever conteúdo.
2. Verificar diffs, arquivos sobrepostos e regras locais.
3. Executar CI integral e corrigir falhas reais sem enfraquecer os gates.
4. Integrar somente a candidata aprovada à `main`.
5. Confirmar no Lovable o mesmo SHA e o estado “In sync with GitHub”.
6. Abrir preview no Lovable, validar comportamento e responsividade.
7. Publicar somente após homologação e autorização, confirmando a URL e o resultado real.

**Regra de encerramento:** a sincronização só está confirmada quando o SHA da `main` coincide com o SHA mostrado pelo projeto Lovable. A publicação só está confirmada após a verificação real do site publicado.


---

## Atualização de estado — 30/11/2026 (posterior ao fechamento R1)

Este registro substitui os estados antigos das PRs #9/#10/#19/#22 descritos acima quando houver conflito.

### Fonte de verdade Git
- PR #9: **MERGED** em 30/11/2026 18:13 UTC.
- Merge commit de código: `a416b59f3ed06deacf9b642a80b1c47664b72f0d`.
- HEAD da PR #9: `57bc65f9047b61f2937bca3c53446f0da66f2a39`.
- CI #240 (`46479607026`) no HEAD da PR: 8/8 gates aprovados — Verify, quatro shards E2E, Lighthouse, Security e Performance localidades.
- HEAD documental posterior observado na main: `d99bd65cfc32c7f13806723bf87dd7a52d2fe3cc`.
- O merge não prova que o Lovable recebeu o commit nem que a publicação ocorreu.

### Projeto Lovable original
- ID: `2b500118-071b-4717-8af5-0a679643d5ee`.
- Branch: `main`.
- URL de produção esperada: `https://precisodeumtecnico.com`.
- As chamadas de leitura do projeto e workspaces retornaram erro interno do conector durante esta sessão. SHA sincronizado, preview e estado publicado não puderam ser observados.
- Não chamar publicação enquanto o SHA do projeto não puder ser confirmado; não criar projeto alternativo, não alterar o código pelo agente Lovable e não usar Vercel/Neon.
- Ao recuperar o conector: confirmar SHA igual ao HEAD atual da main (ou posterior commit legítimo do Lovable), conferir preview, publicar no projeto original e confirmar estado/URL.

### PRs paralelas
- PR #19/R7: branch divergida, 17 commits à frente e 59 atrás da main, com 23 caminhos afetados. Requer conciliação seletiva; não merge bruto nem force-push. Preservar a Home já integrada na R1.
- PR #10: 3 commits à frente e 52 atrás; único arquivo divergente é `e2e/route-seo-ssr.spec.ts`. Verificar se o teste residual ainda agrega antes de reaplicar sobre main.
- PR #22: sua correção de foco foi incorporada à candidata R1 e já está na main. Não duplicar.
- PR #9: encerrada por merge; não reabrir.

### Sequência
1. Confirmar SHA e preview no projeto Lovable original.
2. Publicar pelo Lovable e verificar domínio.
3. Smoke pós-publicação e documentação.
4. Retomar a conciliação seletiva R7/#19.


## Evidência direta do editor Lovable — 30/11/2026

- A aba do projeto original `2b500118-071b-4717-8af5-0a679643d5ee` foi lida em modo somente leitura.
- O histórico do editor lista os commits recentes como **“Pushed from GitHub”**, incluindo o commit de merge R1 `a416b59f`, o checkpoint documental `d99bd65c` e o último push `1be24d41`. Isso confirma que os eventos de push GitHub estão chegando ao projeto Lovable.
- Para esses pushes, o editor exibe **“Build malsucedido”** e **“A prévia está desatualizada”**. Logo, a sincronização de eventos ocorre, mas o build do editor não conclui e a prévia não acompanha a main.
- O editor mostra a fila pausada com 37 mensagens. **Não retomar, executar nem limpar a fila** nesta ordem; as mensagens antigas não fazem parte da homologação R1.
- As chamadas do conector Lovable (`get_project`, `get_me`, `list_workspaces`, `list_edits`, `read_file`, `get_diff`, `deploy_project`) continuam retornando erro interno. A aba permite apenas leitura do conteúdo; não há ferramenta de clique/abertura dos detalhes do build.
- Não publicar enquanto o build estiver falhando e a prévia estiver desatualizada. O CI GitHub #240 verde não substitui o build do editor Lovable.

### Impedimento objetivo e próxima ação
Abrir **Detalhes** no último item “Pushed from GitHub — docs: reconcile R1 merge and Lovable publication checkpoint” e obter o erro completo do build. Corrigir a causa pelo Git, em branch pequena, integrar na main após CI e aguardar o Lovable gerar prévia atualizada. Só então executar publicação pelo Lovable.


## Estado conciliado após R1 — 30/11/2026

- Main checkpoint anterior a esta atualização documental: `3c8d36ca3eb34d282d0e04f552d22414386463c3`.
- PR #10 integrada em `fd6401dd24963ef5f567da9b697e4c0912e9d75d`; CI #246 passou todos os gates obrigatórios no HEAD da PR. Nenhum runtime foi alterado.
- PR #19 encerrada sem merge como supersedida pela implementação mais atual da main. Preservar a branch antiga para histórico; não reabrir nem mesclar os 17 commits em bloco.
- PR #13 encerrada sem merge como supersedida pela PR #21 já integrada. PR #5 encerrada sem merge; seu plano R1–R5 foi portado para `docs/EVOLUCAO_VIVA_360.md`, e o documento Emil já estava na main.
- O editor Lovable lido nesta sessão continua mostrando pushes anteriores com **Build malsucedido** e **A prévia está desatualizada**; o conector API falha internamente e não foi possível abrir os detalhes do erro. A fila de 37 mensagens segue pausada e não foi tocada.
- Há registro histórico de publicação anterior no projeto original, mas não há confirmação de que o HEAD atual da main esteja sincronizado/publicado. Não executar deploy com preview desatualizado. Não usar Vercel/Neon.

### Próximo passo
Obter o erro completo em **Detalhes** do último build malsucedido no editor Lovable original; corrigir a causa por micro-rodada Git; aguardar preview atualizado; confirmar o SHA; publicar no Lovable e executar smoke no domínio.

## Micro-rodada de triagem — 30/11/2026

- Baseline main: `d4d4b281de066322c0bd52fb2d426aa252b88d1c`.
- CI run `46490731920` apresentou falhas intermitentes de abertura do diálogo em três cenários E2E do shard 4. A execução anterior `46488362224` passou os mesmos cenários com o mesmo blob de `GlobalTriageLauncher.tsx`.
- Branch corretiva: `fix/triage-launcher-direct-open-20261130`, commit `86b5646bb6d2379cdb80074d63b4539a6452dbc6`.
- Caminho delegado passa a chamar `openFresh` diretamente; eventos externos continuam usando `triage:open`. A alteração aguarda PR/CI e não foi integrada à main.
- Lovable continua recebendo pushes, mas o histórico observado mostra **Build malsucedido** e **A prévia está desatualizada**. Sem detalhes do erro, sem SHA publicado confirmado e sem deploy nesta rodada.
- Fila de 37 mensagens permanece pausada e intocada. Não usar Vercel/Neon.


### Atualização da micro-rodada de triagem — CI #262 (30/11/2026)

- PR #24 encerrada sem merge; branch preservada. Commit `0dc9515a` mantém `triage:open` público após abertura direta.
- CI #262 no SHA `0dc9515a`: Verify PASS; shards E2E 1/2/3 PASS; shard 4 com 174 aprovados, 1 falha e 1 flaky. As 16 falhas de pré-classificação/contexto foram eliminadas. Security PASS e performance-localidades PASS.
- Lighthouse mobile reprovou apenas o TBT da Home (4038.86 ms); main `d4d4b281` aprovou Lighthouse na execução comparável. Não alterar thresholds; reavaliar no próximo SHA.
- Falha remanescente de abertura do diálogo no teste do botão Voltar levou a uma correção específica de sincronização inicial do pathname: commit `80a75773f6b593bcde79e2c593e9c34a6f73de1c`. Ainda sem CI/PR aprovados.
- PR #26 aberta sobre a mesma branch atualizada. Sem merge/deploy.
- Lovable continua sem build/prévia comprovadamente atualizados; não publicar e não alterar fila pausada de 37 mensagens.


## Checkpoint de sincronização — pós-PR #26 — 30/11/2026

- Main atual: `c5d2b35bd8c886403580fd1912bc4d22bf3037b8`; PR #26 integrada. CI #278 da PR passou Verify, E2E 4/4, Lighthouse, Security e Performance localidades.
- CI #284 foi disparada para o push de `c5d2b35` e estava em andamento. A CI #259 da main anterior `d4d4b281` concluiu 11/11 jobs, inclusive smoke pós-publicação, mas não comprova que `c5d2b35` esteja publicado.
- O projeto Lovable original continua sendo `2b500118-071b-4717-8af5-0a679643d5ee`. Nesta rodada, `get_project`, `list_messages`, `list_edits`, `read_file` e `get_project_knowledge` retornaram erro interno; Browser não conseguiu recuperar o contexto da aba. Sem leitura nova do SHA/preview e sem acesso ao conteúdo de **Detalhes**.
- Última observação de editor disponível: pushes GitHub recebidos, porém com **Build malsucedido** e **A prévia está desatualizada**; 37 mensagens na fila pausada. Não retomar, limpar, reordenar ou enviar mensagem à fila.
- PR #25 foi encerrada sem merge devido ao conflito documental introduzido por PRs paralelas. Seu delta funcional foi reaplicado seletivamente na PR #27, baseada na main atual; CI #285 pendente.
- PR #23 continua em execução na branch anterior à PR #26; CI #283 pendente. Depois da CI, reaplicar seletivamente seu runtime/testes sobre a main atual, reconciliando docs.
- Nenhuma publicação foi iniciada. Não usar Vercel/Neon e não publicar com preview desatualizado.

### Próximo gate
Recuperar leitura do projeto original e abrir **Detalhes** do último build malsucedido. Corrigir pelo Git somente a causa comprovada; aguardar preview com SHA igual à main; publicar pelo Lovable original; verificar domínio e executar smoke pós-publicação.