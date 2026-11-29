# Roadmap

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
- [ ] Retirar o endpoint antigo sem proteção e encerrar o alerta; apesar da publicação confirmada, a ferramenta de exclusão recusou a operação e exige uma rodada posterior. O endpoint antigo ainda respondeu 200 sem autenticação.
