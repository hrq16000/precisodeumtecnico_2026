# Triagem V2 — contrato de passagem do contexto dos CTAs (E360-R2.1)
Data: 29/11/2026. Escopo: Preciso de Um Técnico. Melhoria candidata, não publicada.

## Defeito
GlobalTriageLauncher recebia category, symptomSlug, city e neighborhood e passava somente source ao TriageWizardV2. A página do assistente de sintomas chama openTriage com equipamento canônico, mas o wizard ignorava esse dado. Os testes de pré-classificação legados ainda esperam evento triage:open mesmo quando o interceptor chama openFresh diretamente; distinguir esse contrato antigo das falhas de experiência reais. Não alterar testes legados para mascarar problemas.

## Correção e limites
- Passar o detail existente ao wizard e preencher estado inicial já mesclado com rascunho de sessão, por helper puro em deepLinkContext.ts.
- Aceitar IDs do catálogo real V2 e categorias legadas inequívocas. Validar sintoma contra o equipamento; traduzir apenas a equivalência tela quebrada. Não inventar classificação para sintomas sem equivalente.
- Preservar equipamento, descrição, sintoma, etapa, sessão e localidade já preenchidos. Não juntar cidade e bairro incompatíveis. A restrição não confirma a cobertura geográfica nem substitui confirmação humana.
- Sem novo storage, chamadas IA, logs, dependências, preços, mudança de modalidade, banco, consentimento ou envio WhatsApp. Deep-link existente permanece inalterado; restauração completa e ergonomia continuam em R2.
- Testes unitários de preenchimento, categoria inválida, sintoma desconhecido, preservação de rascunho e localidade. E2E do CTA de TV atualizado para exigir identificação pré-preenchida, nenhum reload, retorno à etapa de equipamento sem avanço automático e seleção TV preservada. CI/QA focal pendente. Não consolidar como publicado antes de gate.
- Padrão reutilizável: handoff entre assistente e triagem deve transportar IDs canônicos, preservar escolhas explícitas e usar fallback conservador; contratos de catálogo e geografia são locais.

## Governança
Base `ea6ef6571d6f5db75ebb3c26a431a84060203f42`. Candidata independente da PR #9 (R1, estabilização SSR) e #10, para não interromper CI #64 em andamento. Arquivos runtime não sobrepostos às PRs funcionais consultadas #3, #6–#10. Sem merge/publicação até validar estabilização e regressões críticas, verificar compatibilidade com HEAD vigente e host. Fila Lovable mantém-se pausada. Rollback: revert do commit específico se integrado.
