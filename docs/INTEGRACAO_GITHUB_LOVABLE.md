# Integração oficial GitHub ↔ Lovable — Preciso de um Técnico

**Última confirmação visual:** 29/11/2026  
**Status:** vínculo correto confirmado; integração não precisa ser recriada.

## Fonte única da verdade

- **Repositório canônico:** https://github.com/hrq16000/precisodeumtecnico_2026
- **Branch acompanhada pelo Lovable:** `main`
- **Projeto Lovable:** projeto existente do Preciso de um Técnico, preservando seu histórico, configurações, secrets, domínio e banco.
- **Estado mostrado em Project Settings → Git:** Repository Connected; `main`; “In sync with GitHub”.
- **Evidência:** captura de tela enviada pelo proprietário em 29/11/2026. A tela mostra o repositório exato acima, branch `main`, estado Connected e mensagem “Lovable and GitHub are on the same commit”.

O repositório histórico `hrq16000-a11y/precisodeum_old` não é destino de novas alterações, não deve receber commits, PRs ou deploys. Mantê-lo apenas como referência histórica até decisão explícita de arquivamento.

## Como a sincronização funciona

O Lovable está ligado a uma branch específica — neste caso, `main`. Portanto:

1. Alterações feitas em branches de trabalho e PRs ficam no GitHub, mas não aparecem no checkout do Lovable que acompanha `main`.
2. Após CI e revisão aprovadas, a PR é integrada à `main`.
3. O Lovable sincroniza a nova revisão da `main`; a indicação “In sync with GitHub” confirma a igualdade entre os commits daquela branch e do projeto, não a incorporação de PRs ainda abertas.
4. Preview e publicação são etapas separadas. Sincronização não significa deploy nem site público atualizado.
5. Depois do merge, verificar a revisão no Lovable, abrir preview, executar smoke e só então publicar conforme autorização e gates.

## Contrato operacional obrigatório

- Toda evolução de código, documentação, testes, SEO, funil, painel, integrações e infraestrutura deste produto permanece neste repositório.
- Usar branches curtas e PRs para mudanças; basear/reconciliar cada PR com a `main` atual.
- Não criar um segundo repositório, projeto Lovable ou linha paralela para contornar a sincronização.
- Não fazer merge para `main` com CI vermelho, checks pendentes ou conflito funcional; não reduzir budgets para transformar falha em aprovação.
- Não editar em paralelo pelo agente do Lovable e pelo GitHub sem sincronização/reconciliação explícita. Lovable pode ser usado para preview e ajustes pontuais autorizados; GitHub continua sendo a fonte de verdade.
- Não rodar fila/Max nem consumir créditos do Lovable sem autorização explícita. A confirmação do vínculo não autoriza gasto ou execução de agente.
- Nunca declarar “publicado” com base apenas em commit, merge ou status “In sync”. Exigir deploy concluído e smoke de produção.

## Fotografia do estado em 29/11/2026

- `main`: `ea6ef6571d6f5db75ebb3c26a431a84060203f42`.
- PR #9: aberta, base `main`, head `1211bd6d436d2282842ed573df9b905266b0be7d`.
- PR #10: aberta, base `main`, head `10008aa2622f8f882996ba7963bafb421f2d1d6a`.
- PR #11: aberta, base `main`, head `e0b1d6b07068fa7bda8f85d989d44718c4cea294`.
- CI #91 para a head da PR #9: Verify e quatro shards E2E aprovados; segurança, Lighthouse e performance das localidades reprovados. A falha de segurança identificou imports de módulos `.server` em wrappers TanStack de server functions e um import apenas de tipo; precisa de guard consciente do split server-function e comprovação no bundle cliente. Lighthouse identificou scripts acima do orçamento de 358.400 bytes em seis rotas; o maior valor foi 432.438 bytes. Não houve merge nem publicação.
- O Lovable permanece corretamente conectado à `main`; a ausência dessas alterações no preview do Lovable é explicada pelo fato de elas ainda estarem somente em PRs, não por vínculo com outro repositório.

## Próximo fluxo de liberação

1. Corrigir as causas reais dos gates de segurança e performance, sem excluir controles nem relaxar budgets.
2. Reexecutar CI integral e validar as PRs concorrentes #10/#11 contra o HEAD atualizado.
3. Integrar as mudanças aprovadas à `main` em ordem reconciliada.
4. Conferir no Lovable que o SHA sincronizado corresponde ao novo HEAD da `main`.
5. Abrir preview, executar smoke responsivo/funcional e verificar SEO/SSR.
6. Fazer deploy/publicação e confirmar a URL de produção e o SHA implantado.

**Regra de encerramento:** uma alteração só é “visível no Lovable” após sincronização da branch conectada; só é “publicada” após deploy e verificação real em produção.
