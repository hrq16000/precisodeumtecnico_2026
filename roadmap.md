# Roadmap

## Integração visual e desempenho móvel — 30/11/2026 06:12 UTC

- [x] Conciliar os deltas visuais da R7 e otimizações focais da R1 na versão local, preservando byte a byte a proteção das mídias; não promover a árvore R1 completa ainda reprovada.
- [x] Medir a Home com dados reais e diagnóstico móvel; otimizar fontes, marca, carregamento de autenticação/triagem e CSS decorativo sem relaxar budgets.
- [x] Validar triagem, pesquisa, SEO, reduced-motion em 390/768/1440 e os nove testes de mídia; confirmar ACL runtime do RPC legado revogada para visitantes.
- [ ] Concluir integração completa da R1/#9 e conflitos remotos da #19; bloqueio: CI da candidata ainda reprovada, incluindo entrega de imagens.
- [ ] Homologar Lighthouse móvel na saída compilada e publicar; bloqueio: medição local 2,668–2,736 s ainda acima de 2,5 s e suite JS Playwright sem binário compatível (fallback Python validado).

## Segurança das mídias administrativas — dois achados selecionados

- [x] Substituir links assinados de leads e auditoria por busca autenticada com verificação administrativa no servidor a cada pedido e sem cache.
- [x] Validar revogação, limpeza das prévias e ambos os caminhos (9 testes + navegador com conta temporária); atualizar somente os dois achados selecionados.

## Evolução visual solicitada — 30/11/2026

- [x] Ler os anexos e conciliar a solicitação com a estabilização R1 e a frente visual R7/#19 existente.
- [x] Reconciliar o novo anexo de 06:09 UTC: main/local `dd0ddd5`, R1 `9942737` com CI enfileirada e R7 com 23 arquivos reservados; registrar a correção de segurança exclusiva da main antes de qualquer integração.
- [x] Aplicar os deltas de animações da Home já existentes na #19, conciliados localmente sem duplicar o pacote e com QA Python em três tamanhos.
- [ ] Publicar no Lovable e confirmar produção somente após os gates vigentes e a revisão elegível na main.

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

## Proteção da integração MCP

- [x] Ativar autorização OAuth e exigir tokens verificados, preservando as ferramentas.
- [x] Preservar retorno após login/cadastro e adicionar consentimento explícito.
- [x] Verificar recusa anônima em todos os caminhos, consentimento aprovado/negado, falhas recuperáveis e manifesto (16 testes).
- [x] Publicar e verificar a revisão protegida: sete caminhos recusam acesso anônimo, descoberta funciona e consentimento retorna ao login com autorização preservada.
- [x] Retirar o endpoint antigo sem proteção e encerrar o alerta: a função legada `mcp` foi excluída do backend e passou a responder 404 (`Requested function was not found`); a fonte dela já não existia no repositório.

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
