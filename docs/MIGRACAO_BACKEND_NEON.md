# Backend, Vercel e migração para Neon — Preciso de um Técnico

**Data do registro:** 29/11/2026  
**Escopo exclusivo:** produto pioneiro **Preciso de um Técnico**.  
**Fora do escopo:** **Encontre um Técnico** (projeto, repositório, Vercel, domínio, dados e credenciais independentes).

## 1. Identidade canônica e limites

| Camada | Identificador confirmado |
|---|---|
| Produto | Preciso de um Técnico |
| Repositório | `hrq16000/precisodeumtecnico_2026` |
| Branch de produção acompanhada pelo Lovable | `main` |
| Lovable | Projeto existente “Preciso de um técnico”; preservar histórico e configurações |
| Vercel | Projeto `precisodeumtecnico-2026`, equipe `msolus` |
| Neon | Store `precisodeumtecnico`, recurso próprio associado ao projeto Vercel |
| Domínio pretendido do produto | `precisodeumtecnico.com` |

**Regra inviolável:** nunca compartilhar repositório, branch, PR, banco, secrets, domínio, deploy ou rollback com Encontre um Técnico. Antes de qualquer ação, confirmar que o destino continua sendo este repositório e este projeto Vercel.

## 2. Estado verificado em 29/11/2026

### GitHub e Lovable

- O repositório canônico é `hrq16000/precisodeumtecnico_2026`.
- O Lovable acompanha a branch `main`; alterações que permanecem em branches/PRs não chegam ao checkout do Lovable até serem integradas à `main`.
- HEAD da `main` observado nesta rodada: `518fa394100ee87de5ea387a0b699ae81aba34e5`.
- PRs de evolução anteriores continuam separadas e não devem ser tratadas como publicadas. A PR #9 está aberta, com 29 commits à frente e 1 atrás da `main` no momento da comparação; não foi integrada nesta rodada.
- O Lovable não foi editado em paralelo nesta rodada. O objetivo é manter GitHub como fonte de verdade e sincronizar o Lovable após integração aprovada.

### Vercel

- Projeto correto: `precisodeumtecnico-2026`, conectado ao repositório acima e à branch `main`.
- O deployment de produção mais recente inspecionado, criado a partir do commit `518fa394`, falhou durante o `postbuild`. A correção em PR #12 gerou um Preview `READY` no deployment `dpl_8wvM7suDyqomnMjRLDgjfGCriEfN` (build concluído).
- Erro exato: `Arquivos de produção ausentes: dist/client, .output/public, .output/client`.
- O build já havia gerado `.vercel/output/nitro.json` e os artefatos de função em `.vercel/output/functions`; o resolver de artefatos não reconhecia o diretório estático do Build Output API da Vercel, `.vercel/output/static`.
- O erro não é causado pela conexão Neon nem por uma falha de credencial PostgreSQL.
- O projeto ainda não foi considerado produção ativa: a tela de projeto indicava `live=false` e os domínios observados eram aliases `vercel.app`; o domínio próprio ainda precisa ser vinculado somente depois da homologação. A proteção SSO de Preview permanece ativa. A região de função foi ajustada para `gru1` para alinhar com Neon São Paulo; o Preview `READY` anterior foi criado antes dessa mudança e ainda reportava `iad1`, então confirmar `gru1` no próximo deployment.

### Neon — integração já provisionada

- A integração Neon da Vercel está ativa e com recurso `available/ready`, associado somente ao projeto `precisodeumtecnico-2026`.
- Região reportada pela integração: `gru1` (São Paulo).
- Plano reportado: Free; Auth gerenciado habilitado.
- As variáveis Neon já estão injetadas em Development, Preview e Production. Entre elas: `DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `PGHOST`, `PGUSER`, `PGDATABASE`, `POSTGRES_URL` e variáveis de Neon Auth.
- **Não criar uma segunda `DATABASE_URL`.** A integração já fornece a variável pooled e a URL direta.
- `DATABASE_URL`: conexão pooled para consultas normais do servidor.
- A lista atual de variáveis Vercel não contém `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` nem `SUPABASE_SERVICE_ROLE_KEY`. O app ainda as exige em `src/integrations/supabase/client.ts`, `client.server.ts` e `auth-middleware.ts`; portanto, o Preview está **build-ready**, mas o runtime de autenticação, admin e dados ainda não está pronto para homologação funcional. A migração de backend é obrigatória antes de produção.
- `DATABASE_URL_UNPOOLED`: conexão direta para migrations, dumps e operações que dependem de sessão.
- Ambas são exclusivamente server-side. Nunca usar prefixo `VITE_`, nunca enviar ao browser e nunca registrar o valor em logs.
- `VITE_NEON_AUTH_URL` e `NEON_AUTH_BASE_URL` são endpoints de autenticação Neon; não são URLs de conexão PostgreSQL. O Neon Auth está provisionado pela integração, mas ainda não substitui o Supabase Auth no código.

## 3. Backend atual: Lovable Cloud, sem Supabase dedicado

**Declaração do proprietário:** o Preciso de um Técnico não possui um projeto Supabase dedicado. O backend atual é o provisionado/gerenciado pela Lovable Cloud. Não criar nem presumir um Supabase próprio.

O código atual confirma dependência efetiva do stack Supabase:

- Cliente Supabase no browser via `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY`.
- Cliente administrativo server-side via `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`.
- Autenticação baseada em Supabase Auth, `auth.users`, sessões JWT, `auth.uid()`, tabela `user_roles` e função `has_role`.
- Políticas RLS nas tabelas públicas e privadas.
- Supabase Storage com bucket privado `triage-media`.
- Sete diretórios de Edge Functions identificados: `mcp`, `sitemap-status`, `submit-sitemap-gsc`, `submit-sitemap-indexnow`, `triage-media-alerts`, `triage-media-cleanup` e `triage-media-upload`.
- Agendamentos atuais usam `pg_cron` e `pg_net` para limpeza horária e alertas a cada dez minutos.

### Inventário versionado do banco

- 23 arquivos SQL em `supabase/migrations`.
- 2 arquivos SQL em `drizzle/migrations`.
- `drizzle/schema.ts` está vazio (placeholder gerado).
- `drizzle.config.ts` usava apenas `LOVABLE_DB_MIGRATION_URL`, variável que não faz parte da integração Neon da Vercel.
- Tipos gerados identificam 11 tabelas de aplicação:
  `data_deletion_requests`, `internal_cron_tokens`, `leads`, `reviews`, `service_orders`, `terms_acceptances`, `triage_alert_state`, `triage_media_failures`, `triage_media_uploads`, `user_roles` e `wa_bypass_events`.
- Funções PostgreSQL relevantes: `has_role`, `get_service_order_status`, `get_service_orders_by_phone` e `verify_internal_cron_token`.

**Importante:** a existência desses arquivos comprova o esquema versionado, não a quantidade de registros vivos, a integridade do banco atual ou a conclusão de um dump. Nenhuma contagem de linhas foi presumida.

### Limitação de acesso ao backend Lovable Cloud

O backend Lovable Cloud não equivale a um Supabase próprio com connection string externa disponível. A documentação de suporte do Supabase confirma que projetos Lovable Cloud não expõem diretamente URL/credenciais de conexão externa nem SQL Editor no painel Supabase. Nesta rodada, as chamadas disponíveis de inspeção do banco no conector Lovable falharam internamente; portanto, ainda não houve exportação de dados vivos nem leitura de contagens. A próxima etapa deve usar a exportação/consulta autorizada do próprio Lovable Cloud ou um fluxo de exportação seguro executado no projeto Lovable.

## 4. Arquitetura de destino aprovada

**Neon será o PostgreSQL principal do Preciso de um Técnico**, com Vercel como hospedagem do app. A integração está pronta para fornecer credenciais, mas o aplicativo ainda não foi migrado para usá-las.

A migração precisa cobrir mais do que trocar uma variável:

1. **PostgreSQL:** consolidar o esquema final das 23 migrations Supabase e das 2 migrations Drizzle; criar baseline Neon reproduzível e preencher o schema Drizzle.
2. **Dados:** exportar dados vivos da Lovable Cloud, preservar UUIDs, timestamps, relacionamentos e sequências; importar para Neon e comparar contagens/checksums por tabela.
3. **Autenticação:** substituir Supabase Auth por Neon Auth gerenciado (já habilitado na integração) ou outra solução deliberada; preservar a conta administrativa e o modelo de papéis. Não remover o controle de acesso até homologar login, sessão, logout e autorização.
4. **Autorização/RLS:** reimplementar políticas e validações no modelo Neon/servidor. Neon PostgreSQL não fornece automaticamente o PostgREST, `auth.uid()` e o contexto JWT do Supabase.
5. **Arquivos:** migrar o bucket privado `triage-media` para armazenamento privado compatível com Vercel ou serviço escolhido; preservar ACL, URLs assinadas, auditoria e retenção.
6. **Funções:** portar Edge Functions para funções server-side Vercel, mantendo validação, segredos, rate limits, logs e contratos.
7. **Agendamentos:** preservar limpeza horária e alertas de dez em dez minutos. `pg_cron` é suportado pelo Neon, mas o fluxo atual depende também de `pg_net` para HTTP contra Edge Functions Supabase; não presumir compatibilidade. Avaliar Vercel Schedules/endpoint protegido ou outro scheduler, com idempotência e observabilidade.
8. **Corte:** executar em Preview com cópia de dados, validar, congelar gravações durante o corte final ou usar sincronização incremental, comparar novamente e só então apontar produção para Neon.
9. **Rollback:** manter Lovable Cloud e seu conjunto de dados intactos até aprovação do novo backend; não apagar tabelas, arquivos, secrets ou projeto de origem durante a migração.

### Critérios de aceite da migração

- 100% das tabelas e relações esperadas presentes.
- Contagens por tabela e checksums/controles de integridade reconciliados.
- Nenhum dado de produção perdido ou duplicado.
- Login administrativo, papéis e autorização validados.
- Leads, termos, OS, avaliações, pedidos de exclusão e eventos de WhatsApp persistidos.
- Upload privado, leitura autorizada, limpeza e alertas funcionando.
- Zero dependência de Supabase Data API no runtime depois do corte planejado.
- Smoke funcional e responsivo em 390/768/1440.
- Deploy READY, domínio correto e rollback documentado.

## 5. Alterações desta rodada

- Resolver de build passa a reconhecer `.vercel/output/static`, diretório estático do Build Output API da Vercel.
- Testes de contrato de saída passam a cobrir `.vercel/output/static`, além de `dist/client` e saídas Nitro standalone.
- Configuração Drizzle passa a priorizar `DATABASE_URL_UNPOOLED` para migrations, mantendo `LOVABLE_DB_MIGRATION_URL` apenas como fallback de transição.
- `.env.example` documenta as duas variáveis Neon como server-only e deixa explícito que o corte de backend ainda está pendente.
- Esta documentação não afirma que o build já foi corrigido em produção, que os dados já foram exportados ou que o aplicativo já utiliza Neon. Essas etapas dependem de CI, Preview e homologação.

## 6. Segurança operacional

- A senha de conexão Neon foi compartilhada em conversa e deve ser rotacionada no Neon Console antes de qualquer uso. Não reutilizar a credencial exposta.
- Após rotação, confirmar que a integração Vercel sincronizou as variáveis Development/Preview/Production; nunca copiar valores de segredos para Git.
- Nenhuma credencial Supabase da Lovable Cloud deve ser inventada ou copiada de outro projeto.
- Não utilizar credenciais, bancos ou secrets de Encontre um Técnico.
- Não executar migração destrutiva, drop, limpeza de origem ou cutover sem backup/export validado e plano de rollback.


## Checkpoint 29/11/2026 — OG SSR da consulta de OS

- A CI executada na `main` (commit `518fa394`) já falhava no gate de metadata pela ausência de `og:image` em `/status-os`; portanto, essa falha antecede a PR de build/Neon.
- Corrigida a origem SSR: `buildSocialImageMeta` em `src/lib/seo/ogImage.ts` é chamada no `head` das duas rotas de consulta; `SEOHead` deixa de duplicar as mesmas tags após hidratação quando `socialImageFromRoute` está ativo.
- Adicionado E2E para crawler sem JavaScript e hidratação, garantindo exatamente uma ocorrência de cada tag social e imagem JPEG acessível.
- A PR #10 contémia a mesma correção em branch separada; a implementação foi incorporada aqui para eliminar o bloqueio de metadata no fluxo da PR #12. Não declarar o gate verde até nova CI.
- A suíte E2E da própria `main` também está vermelha; seus failures continuam separados e não foram ignorados nem desativados.


## Checkpoint adicional — SSR social e estado do Preview | 29/11/2026

- O Preview Vercel `dpl_8wvM7suDyqomnMjRLDgjfGCriEfN` concluiu com `READY`, comprovando que o resolver agora aceita a saída Nitro/Vercel.
- O workflow da `main` no commit `518fa394` falhou no gate de metadados por ausência de `og:image` em `/status-os`; o mesmo bloqueio apareceu no primeiro CI da PR #12 e já existia na base.
- A PR #12 incorpora a correção SSR de imagem social nas duas rotas de consulta de OS, evita duplicidade na hidratação e inclui E2E com JavaScript desativado e ativado. A nova CI ainda precisa confirmar o gate.
- O projeto Vercel ainda não possui domínio próprio associado, permanece `live=false`, e o Preview tem SSO. Build READY não significa runtime funcional: as variáveis Supabase ainda exigidas pelo código não estão presentes na Vercel. Não promover nem vincular domínio até concluir Neon Auth, persistência, storage e funções.


## Checkpoint adicional — SSR da página inicial | 29/11/2026

- Smoke no Preview protegido, com acesso temporário controlado, confirmou HTTP 200 para `/`, `/status-os` e `/status-da-ordem-de-servico`; a imagem social JPEG responde HTTP 200.
- A inspeção do HTML bruto sem executar JavaScript encontrou que a home entregava somente o título estático: sem `description`, canonical, `og:image` ou Twitter image. A causa era a dependência exclusiva de `SEOHead` via Helmet, que só atualiza o head após hidratação.
- Corrigido o contrato SSR: `__root.tsx` agora fornece metadados sociais de fallback para rotas sem head próprio; `src/routes/index.tsx` define title/description/canonical/OG/Twitter específicos da home; `Index.tsx` evita duplicar imagem durante hidratação.
- `/status-os` também recebe canonical SSR. Adicionado E2E da home com JavaScript desativado e ativado, incluindo contagem de tags e resposta JPEG.
- O fallback do root não substitui a necessidade de head específico em rotas prioritárias; a auditoria SSR das demais rotas permanece como pendência documentada.


## Checkpoint de validação SSR — canonical e testes | 29/11/2026

- A rota `/status-os` agora emite canonical SSR para `https://precisodeumtecnico.com/status-os`, alinhado à rota alias `/status-da-ordem-de-servico`.
- Os testes E2E sociais das rotas de OS também verificam canonical tanto sem JavaScript quanto após hidratação.
- Ajustado o teste de metadados da home para manter template literals válidos no TypeScript. A confirmação final será feita pela nova execução da CI.
