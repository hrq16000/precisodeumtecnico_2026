# Roadmap

## Segurança das mídias administrativas — dois achados selecionados

- [x] Substituir links assinados de leads e auditoria por busca autenticada com verificação administrativa no servidor a cada pedido e sem cache.
- [x] Validar revogação, limpeza das prévias e ambos os caminhos (9 testes + navegador com conta temporária); atualizar somente os dois achados selecionados.

- [x] Ampliar o sistema global de animações para todas as rotas, inclusive conteúdo dinâmico.
- [x] Intensificar entradas de seções, cartões, navegação, rodapé e transições de rota com estilo marcante.
- [x] Preservar `prefers-reduced-motion`, foco, leitura, LCP/CLS e fluxos existentes.
- [x] Adicionar e executar testes E2E de movimento, navegação e redução de movimento.
- [x] Validar o resultado no preview e registrar apenas as alterações desta rodada.

## Correção do bloqueio de publicação

- [x] Alinhar manifesto de sitemap, gates, preview e CI à saída atual do TanStack Start.
- [x] Validar saída atual, compatibilidade Nitro e bloqueio de artefatos ausentes/corrompidos com testes (7/7).

## Consulta das O.S. abertas no navegador

- [x] Confirmar o destino incorreto dos dois links da abertura de O.S.
- [x] Direcionar ambos à consulta local existente sem alterar o acompanhamento oficial.
- [x] Validar abertura, consulta pelos dois links e restauração após recarregar, sem envio externo.
- [x] Auditar entradas genéricas, PDF/QR, consulta oficial, polling e funções atuais do banco; preservar registros e permissões.
- [x] Oferecer comprovante local após consulta oficial vazia/indisponível sem substituir status oficial (15/15 E2E).

## Ciclo Evolução 360° (29/11/2026)
O [plano operacional E360](docs/EVOLUCAO_360.md) consolida oito macro-rodadas, sem reiniciar as rodadas históricas. E360-R1 em andamento; demais etapas planejadas. Consultar os checkpoints e os contratos antes de implementar ou publicar.


## Proteção da integração MCP

- [x] Ativar autorização OAuth e exigir tokens verificados, preservando as ferramentas.
- [x] Preservar retorno após login/cadastro e adicionar consentimento explícito.
- [x] Verificar recusa anônima em todos os caminhos, consentimento aprovado/negado, falhas recuperáveis e manifesto (16 testes).
- [x] Publicar e verificar a revisão protegida: sete caminhos recusam acesso anônimo, descoberta funciona e consentimento retorna ao login com autorização preservada.
- [x] Retirar o endpoint antigo sem proteção e encerrar o alerta: a função legada `mcp` foi excluída do backend e passou a responder 404 (`Requested function was not found`); a fonte dela já não existia no repositório.


## Evolução visual solicitada — 30/11/2026

- [x] Ler os anexos e conciliar a solicitação com a estabilização R1 e a frente visual R7/#19 existente.
- [x] Reconciliar o novo anexo de 06:09 UTC: main/local `dd0ddd5`, R1 `9942737` com CI enfileirada e R7 com 23 arquivos reservados; registrar a correção de segurança exclusiva da main antes de qualquer integração.
- [x] Aplicar evolução visual da Home na main pelo commit `be25728c`; reutilizar os componentes/motion já integrados, sem duplicar a #19.
- [ ] Reconciliar o delta exclusivo da #19 contra `be25728c` e concluir a homologação R1 antes de publicar no Lovable.
- [ ] Publicar no Lovable e confirmar produção somente após os gates vigentes e a revisão elegível na main.


## Fechamento R1 — conciliação e performance visual | 30/11/2026

- [x] Incorporar a evolução cinematográfica da main `be25728c` à candidata R1 sem descartar os deltas funcionais e de segurança.
- [x] Corrigir metadados SSR da Home (og:image, twitter:image e WebPage).
- [x] Ajustar transição SPA para não movimentar o main da Home e preservar movimento nas demais rotas.
- [x] Corrigir expectativa de host do E2E mobile; CI #216 E2E 4/4 e Verify PASS.
- [x] Identificar as três imagens responsáveis pelo bloqueio Lighthouse e preparar variantes WebP sem novas dependências.
- [ ] Integrar variantes WebP e srcSet para logo e galeria Smart TV; retirar artifact temporário da CI.
- [ ] Aprovar Lighthouse desktop/mobile e concluir CI integral.
- [ ] Integrar PR #9 à main; depois conciliar o delta residual da PR #10 e #19.
- [ ] Confirmar sincronização no Lovable original, revisar preview, publicar e executar smoke de produção.

- [ ] Otimizar a variante da logo do cabeçalho para eliminar desperdício residual de 4,3 KB no Lighthouse sem reduzir qualidade nem relaxar budgets; depois repetir CI integral.


## Pedido 30/11/2026 17:11 UTC
- [x] Publicar Home otimizada (publicação solicitada)
- [ ] Medir LCP real móvel após novas visitas
- [x] Contatos WhatsApp: triagem já grava nome, telefone e mensagem em leads antes de abrir o WhatsApp; cliques anônimos em wa_bypass_events
- [x] Painel admin do catálogo (fotos, vídeos, categorias) com login Google e e-mail/senha — vitrine pública ainda não lê o catálogo

## Pedido 30/11/2026 17:26 UTC
- [x] Assistente de sintomas só com login
- [x] Eventos: clique "Avaliar meu atendimento" e avaliação concluída (sem dados pessoais)
- [x] Catálogo publicado exibido na Home
- [x] Painel de contatos: botão WhatsApp direto por contato
- [x] QA 390/768/1440 e publicação
- [ ] Medir LCP real da Home (aguarda visitas)


- [ ] Confirmar no Lovable o SHA da main e a publicação efetiva; o registro de pedido/QA no roadmap não substitui confirmação do editor e smoke.


## Correções após CI #228 — 30/11/2026

- [x] Logo responsiva: variante 240w de 1.522 bytes entre 160w e 450w, preservando original de alta densidade.
- [x] Hover/foco: hover-lift deixa de deslocar cards com foco dentro.
- [x] Auth SSR: um único meta robots noindex, emitido pela rota; Google OAuth preservado.
- [x] Navegação E2E: prompt de localização neutralizado somente no setup do teste.
- [ ] CI integral do novo HEAD verde, incluindo E2E 4/4 e Lighthouse desktop/mobile.
- [ ] Merge R1, sincronização Lovable, publicação e smoke confirmados.


## Fechamento R1 — 30/11/2026
- [x] Integrar PR #9 na main: merge commit `a416b59f3ed06deacf9b642a80b1c47664b72f0d`.
- [x] Homologar CI #229 conforme registro do merge: Verify, E2E 4/4, Security, Performance localidades e Lighthouse desktop/mobile PASS, sem relaxar budgets.
- [ ] Confirmar sincronização do SHA da main no projeto Lovable original.
- [ ] Confirmar preview atualizado, publicar pelo Lovable e executar smoke no domínio oficial.
- [ ] Medir LCP real móvel após visitas suficientes.


## Atualização conciliada — R1 Git concluída / Lovable pendente — 30/11/2026

- [x] PR #9 integrada à main em `a416b59f3ed06deacf9b642a80b1c47664b72f0d`.
- [x] CI #240 verde no HEAD integrado: Verify, E2E 4/4, Lighthouse, Security e Performance localidades (8/8).
- [x] Correções de auth SSR, foco/hover acessível, navegação E2E e entrega responsiva da logo incluídas.
- [ ] Confirmar no projeto Lovable original `2b500118-071b-4717-8af5-0a679643d5ee` o SHA recebido da branch `main`.
- [ ] Confirmar preview, publicar pelo Lovable e confirmar o domínio `precisodeumtecnico.com`.
- [ ] Smoke pós-publicação e registro de evidências.
- [ ] R7/#19: reconciliar 17 commits exclusivos contra 59 commits de divergência; não mesclar branch integralmente.
- [ ] PR #10: avaliar teste SSR/social residual e reaplicar somente se ausente.
- [x] PR #22: correção de foco já absorvida pela R1; não duplicar.

**Regra:** merge Git não é publicação. A etapa Lovable só fecha após SHA confirmado, preview atualizado, publicação concluída e domínio verificado.


## Bloqueio real de publicação Lovable — 30/11/2026

- [x] Confirmar visualmente no editor que os pushes da main chegam como “Pushed from GitHub”.
- [x] Identificar que o build Lovable falha e a prévia permanece desatualizada nos commits recebidos.
- [ ] Obter o erro completo em **Detalhes** do último build malsucedido.
- [ ] Corrigir a causa pelo Git, sem executar a fila antiga (37 mensagens, pausada).
- [ ] Confirmar build e prévia atualizada no Lovable original.
- [ ] Publicar pelo Lovable e confirmar domínio/estado publicado.

**Não confundir:** CI GitHub #240 verde = homologação do código; não significa build Lovable, preview ou publicação.


## Checkpoint 30/11/2026 — R1 Git/CI concluída; publicação Lovable pendente

- [x] PR #9 integrada à main em `a416b59f3ed06deacf9b642a80b1c47664b72f0d`.
- [x] CI #240 verde (Verify, E2E 4/4, Lighthouse, Security e Performance localidades).
- [x] CI #241 pós-merge: reexecução Lighthouse aprovada; 11/11 jobs verdes, incluindo smoke e sitemaps. Nenhum budget ou teste foi relaxado.
- [x] PR #10 retargetada para main e reconciliada sem force-push; delta exclusivo de 27 linhas de regressão social SSR; CI #246 em execução.
- [x] PR #19 retargetada para main, histórico preservado; reconciliação 3-way pendente (17 à frente, 61 atrás, 23 caminhos).
- [x] PR #22 fechada como supersedida; foco de teclado e CSS já estão na R1 integrada; branch/commit preservados.
- [ ] Recuperar o erro completo do build Lovable: o editor mostra builds malsucedidos e preview desatualizado; fila com 37 mensagens permanece pausada.
- [ ] Confirmar SHA atual da main no Lovable original, atualizar preview, publicar e executar smoke no domínio.
- [ ] Integrar #10 após CI #246 aprovado.
- [ ] Conciliar seletivamente R7/#19, corrigir lint e executar CI própria.

**Estado da rodada:** R1 = 1/8 com gates Git/CI concluídos; ciclo de publicação ainda aberto. Nenhuma macro-rodada posterior foi declarada homologada.


## Delta de continuidade — 30/11/2026

- [x] R1 PR #9 integrada; CI #241 pós-merge 11/11 PASS após retry isolado do Lighthouse.
- [x] PR #10 integrada em `fd6401dd24963ef5f567da9b697e4c0912e9d75d`; CI #246 Verify/E2E 4/4/Lighthouse/Security/Performance PASS.
- [x] Contrato de motion Emil/Reanimate incorporado ao AGENTS e teste de retorno SPA/Home adicionado à main (`84e9568`, `37d9063`); CI main #249/#250 ainda pendente.
- [x] PR #22 fechada como supersedida, mantendo branch/commit.
- [ ] PR #19 preservada e retargetada para main; 17 commits à frente/61 atrás/23 caminhos. Não mesclar a branch antiga: seus componentes de Home/SEO/motion estão defasados em relação à main. Aguardar CI da main e fechar como supersedida somente após validação da cobertura seletiva.
- [ ] Lovable: obter erro em **Detalhes** do build; pushes recebidos até `020a2fe`, mas build falha e preview está desatualizado. Fila 37 permanece pausada.
- [ ] Após corrigir o build, confirmar SHA e preview no Lovable original, publicar e executar smoke no domínio.
- [ ] Depois do fechamento da R1 em produção, retomar R2–R8 sem reconstruir as entregas existentes.

**Contagem:** R1 = 1/8 com gates Git/CI homologados; 0/8 ciclos completos com publicação Lovable confirmada.


## Correção de estado — 30/11/2026

- [x] PR #19 fechada sem merge como supersedida; branch/HEAD fb47d55d preservados. Skills/motion mais atuais e o teste SPA/Home foram conciliados seletivamente na main; não reabrir branch antiga sem delta novo.
- [x] PR #10 integrada em fd6401dd; CI #246 Verify/E2E 4/4/Lighthouse/Security/Performance PASS.
- [ ] CI #250 no código pós-PR10: Verify PASS; E2E e Lighthouse/Security/Performance ainda em execução/fila no último checkpoint.
- [ ] Lovable: build falha e preview desatualizado; 37 mensagens pausadas. Abrir Detalhes do último build, obter erro, corrigir pelo Git, confirmar preview/SHA e publicar.
- [ ] R1 só encerra após publicação Lovable e smoke do domínio; R1 Git/CI já aprovada.

**Contagem:** 1/8 com gates Git/CI completos; 0/8 ciclos completos com publicação confirmada.


## Conciliação seletiva — 30/11/2026

- [x] PR #10 integrada em `fd6401dd24963ef5f567da9b697e4c0912e9d75d`; CI #246 aprovou Verify, E2E 4/4, Lighthouse, Security e Performance localidades. O delta é teste SSR/social de `/status-os`, sem runtime.
- [x] PR #19 fechada como supersedida, sem merge bruto. A main já contém versões mais atuais de CSS cinematográfico, GlobalReveal, RouteMotion, Home, busca inteligente, reduced-motion e testes; a branch/commits originais foram preservados.
- [x] PR #13 fechada como supersedida pela PR #21 integrada (`328f32baf46d9285be18c5275d1ded785aee6498`); `SLA.shortLabel` e a micro-rodada atual da Home já estão na main.
- [x] PR #5 fechada como supersedida; o documento Emil já tinha blob idêntico na main e o plano R1–R5 foi preservado em `docs/EVOLUCAO_VIVA_360.md`.
- [ ] Confirmar build/preview do Lovable original, SHA sincronizado, publicação da main atual e smoke do domínio. A última evidência disponível mostra build malsucedido e preview desatualizado; fila antiga de 37 mensagens permanece pausada e intocada.
- [ ] Obter o erro completo em **Detalhes** do build Lovable e corrigir somente pelo Git. Vercel/Neon permanecem proibidos.

**Estado:** R1 integrada e homologada no Git/CI; publicação do HEAD atual ainda não confirmada. Evolução visual R7 seletivamente presente na main; seguir a execução R1–R5 sem reimportar a PR #19.

## Continuidade executiva — 30/11/2026 (pós-PR #26)

- [x] Integrar PR #26 (launcher da triagem) em `c5d2b35bd8c886403580fd1912bc4d22bf3037b8`; CI #278 passou Verify, E2E 4/4, Lighthouse, Security e Performance localidades.
- [ ] CI #284 para o HEAD atual da main `c5d2b35` em execução; aguardar conclusão sem iniciar outra suíte.
- [x] Fechar PR #25 sem merge devido a conflito documental; preservar a branch e reaplicar seu delta funcional na PR #27, agora baseada na main atual.
- [ ] PR #27: CI #285 em execução; integrar apenas após aprovação dos gates.
- [ ] PR #23: CI #283 em execução; branch ficou documentalmente divergente após o merge #26. Não mesclar bruto; reaplicar seletivamente runtime/testes sobre a main atual após CI.
- [ ] Lovable original: conector indisponível nesta rodada; última observação segue build malsucedido/preview desatualizado e 37 mensagens pausadas. Obter log em **Detalhes**, corrigir pelo Git, confirmar SHA/preview e publicar.
- [ ] Não usar Vercel/Neon; checks externos de rate limit não autorizam mudar hospedagem.

**Estado:** PR #26 integrada; PR #27 e PR #23 pendentes de CI/conciliação. R1 não está concluída como release enquanto a publicação do HEAD atual no Lovable não for comprovada.

## MICRO-RODADA 2 — conversão da Home (30/11/2026)

- [x] Reordenar a jornada mantendo CatalogShowcase, RelatedLinksSection e conteúdo interno.
- [x] Retirar AuthoritySince somente da Home.
- [x] Adicionar link discreto de preços no Hero e faixa de preços derivados da fonte única logo após ServicesSection.
- [x] Atualizar somente os dois diferenciais especificados, mantendo seis cards e “Maior Rede do Brasil”.
- [x] Pré-preencher triagem dos seis cards de sintomas pelo deep-link canônico, com fallback de rota sem JS.
- [x] Verificar buildReviewLink() e link de avaliação já exibido em /status-os; [ ] mensagem outbound WhatsApp empresa → cliente pendente porque o repositório não contém handler de conclusão/sender da O.S.
- [x] Adicionar breakdown de conversão por superfície/source no relatório.
- [ ] CI integral da branch/PR verde.
- [ ] Preview Lovable atualizado, SHA confirmado, publicação e smoke do domínio.
- [ ] Medir variação de cliques por data-wa-source usando export real e mesma janela temporal.

**PODE — próxima rodada:** sintomas de outras verticais; combobox no QuickQuoteForm; unificação de queries Supabase; foto no Hero; marquee de marcas; timing do modal de localização; remodelação completa.


## MICRO-RODADA 2 — validação e correções CI | 30/11/2026

- [x] Corrigir handoff dos cards da Home: contexto validado e persistido com import lazy; emitir o contrato público `triage:open` sem trocar a rota.
- [x] Remover aliases `servico`/`service` antigos quando um card define o próprio problema; cobrir o caso no E2E.
- [x] Corrigir semântica de taxa: sem views = `n/d`, não 0%.
- [x] Remover da PR o gate global de lint recém-introduzido, pois `eslint .` falha na baseline preexistente em centenas de arquivos; preservar os gates existentes e os gates `check:prices`/`check:layout`.
- [x] Fechar PR #24 sem merge: chamada direta `openFresh` não emite `triage:open` e quebrou 16 testes de contrato; branch preservada.
- [ ] Aguardar CI `46499448362` no HEAD `fc593350`; não mergear com gate vermelho/pendente.
- [ ] Decidir política de draft existente ao escolher novo sintoma na Home; alinhar os emissores de `source` com `data-wa-source` antes de declarar breakdown plenamente fiel.
- [ ] Resolver build/preview/publicação Lovable no projeto original; sem Vercel/Neon e sem retomar a fila de 37 mensagens.

### Triagem contextual — ajuste de tipagem e QA | 30/11/2026

- [x] openTriage tipado pelo contrato TriageOpenDetail, mantendo cidade/bairro explícitos.
- [x] Removido symptom virus_slow do card de memória insuficiente; equipamento PC/Notebook é o único dado inequívoco.
- [x] E2E distingue o diálogo “Triagem técnica” do prompt de localização e suprime o prompt antes da navegação.
- [x] E2E de movimento amostra a altura real do Hero.
- [ ] Novo CI verde; validar contexto pré-selecionado no wizard e persistência.


- [x] Link da O.S. com foco visível; E2E verifica navegação por teclado e indicador de foco.


## Atualização da MICRO-RODADA 2 — conciliação com main — 30/11/2026

- A main recebeu commits documentais concorrentes após `c5d2b35`; a branch da micro-rodada foi reconciliada com o HEAD mais recente `a994cd9`.
- O runtime e os testes da micro-rodada foram preservados; `roadmap.md` foi unido ao checkpoint documental mais recente.
- CI do HEAD final reconciliado pendente em PR sucessora; a CI #283 valida somente o SHA original da PR #23.
- Não integrar/publicar até todos os gates do novo SHA estarem verdes e o Lovable confirmar o mesmo SHA com preview atualizado.


## Checkpoint R2 — Home, triagem contextual e localização — 30/11/2026

- [x] PR #29 integrada à main em `2afee3d`; CI #293 verde no HEAD `02bf7ba`.
- [x] PR #27 validada no HEAD anterior `e8fc5c9`: Verify, E2E 4/4, performance, Lighthouse e Security aprovados.
- [x] PR #27 conciliada com a main `2afee3d`, preservando os ajustes de localização voluntária, invalidação de GPS obsoleto, foco restaurado e testes.
- [x] Incorporadas à branch da PR #27 as três correções de revisão da Home: primeira dobra medida antes do foco; fallback `surface/source` após trim; invalidação da requisição assíncrona de triagem em navegação/desmontagem.
- [ ] CI verde do novo HEAD reconciliado da PR #27.
- [ ] Revisão final e integração em 01/12; manter main e produção sem novas alterações antes da data.
- [ ] Depois da integração: sincronizar Lovable, confirmar SHA/preview e publicar apenas com homologação confirmada.
- [ ] Próxima micro-rodada: R2 Navegação, reaproveitando `RouteMotion`, WAAPI, CSS cinematográfico e reduced-motion; sem instalar dependências sem necessidade.
