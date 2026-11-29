# Auditoria da consulta de Ordem de Serviço — 29/11/2026

## Regra

Qualquer entrada de consulta deve permitir encontrar a O.S. salva na fonte correta. O comprovante salvo no navegador não equivale a recebimento confirmado nem a status oficial; um resultado oficial existente sempre prevalece.

## Inventário verificado por leitura de código

| Lugar | Resultado |
| --- | --- |
| `/abrir-os` e `/ordem-de-servico` | Ambas usam a mesma página. Corrigidos os dois links de consulta para `/consultar-os`; descrição do código agora esclarece a consulta no mesmo navegador. |
| Confirmação, rascunho e registros locais | `serviceOrderDraft` e `serviceOrderRecords` geram o código e guardam o registro localmente. Preservados sem novas gravações no servidor ou alteração de registros existentes. |
| Comprovante final: link e QR code | Já apontam a `/consultar-os?os=...`; nenhuma correção necessária. |
| PDF | Já indica `/consultar-os`; nenhuma alteração em comprovantes ou termos anteriores. |
| `/consultar-os` | Lê o registro local pelo código. Ajustado aviso de ausência para não sugerir que uma abertura em outro aparelho está automaticamente no acompanhamento oficial. |
| `/status-os`: protocolo | Mantém a consulta oficial primeiro. Quando vazia, oferece o comprovante local existente em vez de afirmar que o código não existe; quando indisponível, mantém o erro e oferece o comprovante como alternativa. |
| `/status-os`: celular, consentimento e descarte | Consulta por celular continua oficial; sem autorização, nenhuma consulta ou alternativa local é acionada. Descarte preservado. |
| `/status-os`: atualização automática, compartilhamento, QR e avaliação | Usam exclusivamente o resultado oficial; preservados, inclusive quando concluído. |
| Rodapé, hub de soluções, guia de videogames, busca interna e `/obrigado` | Entradas genéricas continuam em `/status-os`; o fallback de protocolo da própria página cobre o registro local sem substituir o acompanhamento oficial. |
| Rotas e sitemap | As três rotas de consulta/abertura existem; alias usa a página corrigida. Sitemap já registra ambas as consultas. Acrescentados metadados próprios em `/status-os`. |
| Funções de consulta por protocolo e celular | Definições atuais lidas diretamente do banco: leem `service_orders` e retornam somente campos públicos. Não leem registros do navegador. Sem mudanças de função, permissões, configuração ou dados. |
| Rotinas em segundo plano | O polling de `/status-os` é a única rotina encontrada ligada à consulta; preserva o status oficial. Busca no código e nos scripts não encontrou job que sincronize registros locais. Não foi adicionada sincronização. |

## Verificação

- Playwright: 15/15 testes passaram (abertura, dois links, recarregamento, WhatsApp pré-preenchido, fallback de localização, consulta oficial vazia/indisponível, prioridade oficial e consentimento).
- Conferência visual em 390, 768 e 1440 px: links corretos e sem overflow horizontal; redução de movimento preservada.
- Gate de atributos dos CTAs: aprovado.
- Build observado: OK.
- Execução local usou Chromium completo disponível por configuração temporária; não instalou dependências nem alterou a configuração de navegador do projeto.
- QA de confirmação não envia mensagens reais. Registros concluídos, pagos, enviados ou cancelados, permissões e configurações não foram alterados.
- Não houve publicação nesta rodada. Consulta entre aparelhos de registros exclusivamente locais continua indisponível; centralização durável requer a rodada própria prevista no contrato do motor de atendimento.