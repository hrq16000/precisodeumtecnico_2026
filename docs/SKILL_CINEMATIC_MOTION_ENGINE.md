# Skill universal — Cinematic Motion & Scroll Experience

**Projeto:** Preciso de um Técnico  
**Escopo:** sistema visual e de interação do próprio projeto, sem copiar identidade, textos, componentes, layout ou ativos de qualquer site de referência.  
**Natureza:** contrato reutilizável de implementação e revisão; não é uma lista de bibliotecas para instalar.

## 1. Objetivo

Elevar páginas existentes com movimento cinematográfico, profundidade espacial, scroll motion, tipografia cinética, transições e microinterações. O movimento deve explicar hierarquia, orientar a leitura, dar feedback e reforçar a identidade do projeto — nunca competir com o conteúdo, atrasar o atendimento ou esconder funcionalidades.

A referência visual fornecida é inspiração de linguagem de movimento. A inspeção textual não comprova quais efeitos, bibliotecas ou tecnologias ela executa; portanto, não atribuir tecnologias específicas sem evidência.

## 2. Famílias de movimento

### 2.1 Scroll Motion
- Reveal acionado pela entrada na viewport, com saída/entrada reversível quando fizer sentido.
- Parallax em camadas com amplitude discreta.
- Progresso de leitura e animações vinculadas ao scroll.
- Scroll-scrubbing e transições entre seções quando a narrativa exigir.
- Sticky storytelling e sequências horizontais somente quando agregarem compreensão e mantiverem alternativas de navegação.

### 2.2 Motion 3D
- Perspectiva, profundidade, planos e camadas espaciais.
- Elementos flutuantes com movimento lento e limitado.
- Tilt por ponteiro apenas em dispositivos com hover preciso.
- Rotação e iluminação sutis, sem prejudicar legibilidade ou foco.
- Experiências WebGL/Three.js apenas quando o valor visual justificar custo, carregamento e manutenção.

### 2.3 Cinematic Typography
- Entradas sequenciais por linha ou palavra, máscaras e blur-to-focus.
- Stagger, escala e opacidade com easing coerente.
- Preservar texto integral para leitores de tela, seleção, tradução, indexação e cópia; não fragmentar semanticamente o conteúdo.

### 2.4 Microinterações
- Feedback visual em botões, links, menus, filtros e cards.
- Hover magnético ou tilt apenas como aprimoramento progressivo; nunca como requisito para descobrir ou acionar algo.
- Bordas/halos luminosos e movimento de ícones com intensidade controlada.
- Estados de foco, pressionado, carregando, sucesso e erro continuam claros sem depender da animação.

### 2.5 Scroll avançado
- Revelação progressiva de imagens, fundos em camadas e sequências coordenadas.
- Pinning, galerias horizontais e timelines só em páginas narrativas apropriadas.
- Nunca prender a rolagem global, impedir voltar a rolar, sequestrar teclado ou quebrar âncoras/links.

## 3. Níveis de adoção

1. **Base global:** transições curtas, reveals, entradas e microinterações nas páginas públicas, com conteúdo sempre disponível.
2. **Scroll e profundidade:** parallax, progresso de leitura, camadas e animações sincronizadas, aplicadas por contexto.
3. **Cinematográfico/3D:** cenas hero, tipografia cinética, máscaras e experiências espaciais onde o conteúdo justificar.
4. **Refinamento:** acessibilidade, responsividade, estabilidade, Web Vitals, revisão visual e regressão.

**Home:** entrada tipográfica por deslocamento curto (sem apagar H1/CTA nem animar o `main`/hero inteiro na hidratação); brilho pontual de um ciclo no CTA, sem mover o alvo; cascata dos filhos diretos do grid com atraso total limitado; sinais factuais como 24h e ano de fundação mantêm seu valor real desde SSR (scale-in em vez de count-up falso). Não aplicar todos os efeitos em todas as páginas. Home pode receber maior expressividade; páginas de serviço, cidade/região, benefícios e galerias recebem movimento relacionado ao conteúdo; formulários, triagem, autenticação e áreas administrativas priorizam clareza, rapidez e estabilidade, com motion mínimo.

## 4. Seleção de tecnologia

Inspecionar arquitetura, dependências e componentes existentes antes de escolher a técnica. Reutilizar primeiro o que o projeto já possui:
- CSS transforms/animations e CSS 3D para perspectiva e microinterações.
- Web Animations API para entradas coordenadas e canceláveis.
- Intersection Observer para detectar entrada na viewport e conteúdo dinâmico.
- CSS Scroll-Driven Animations/Scroll Timeline somente com fallback funcional.
- Framer Motion/Motion ou GSAP + ScrollTrigger somente se já presentes ou se uma necessidade real justificar a dependência.
- Three.js/React Three Fiber apenas para 3D real, com carregamento sob demanda e fallback estático.
- Lenis não é padrão: só adotar após provar compatibilidade com teclado, âncoras, foco, touch, histórico e navegação nativa.

**Proibição de duplicidade:** não instalar várias bibliotecas para o mesmo efeito, não criar observadores/listeners por componente quando uma camada compartilhada resolve e não adicionar dependências, serviços pagos, mídia remota ou binários automaticamente.

## 5. Acessibilidade e robustez

- Respeitar `prefers-reduced-motion` desde o CSS inicial e também quando a preferência mudar em tempo de execução.
- Em redução de movimento, remover parallax, rotação, scrub, loops e transições não essenciais; manter conteúdo, foco e feedback.
- Não ocultar conteúdo no SSR esperando hidratação, Intersection Observer ou JavaScript. Sem JS, sem suporte à API ou em erro, a página continua completa e legível.
- Não animar sob foco de teclado; foco visível, ordem de tabulação e navegação por âncoras permanecem previsíveis.
- Efeitos de ponteiro são aprimoramento opcional; toque e teclado recebem comportamento equivalente e completo.
- Respeitar contraste, leitura, zoom, textos longos e usuários sensíveis a movimento.

## 6. Performance

- Priorizar `transform` e `opacity`; evitar animações contínuas sem função e propriedades que provoquem recálculo de layout.
- Evitar leitura/escrita repetida de layout, scroll handlers pesados e timers permanentes.
- Limitar camadas e filtros; usar parallax e blur com parcimônia, sobretudo em mobile.
- Carregar recursos 3D sob demanda; não bloquear renderização inicial nem o conteúdo principal.
- Preservar LCP, CLS, INP, TBT e budgets existentes. Comparar com a mesma base e viewport; nunca elevar orçamento para acomodar animação.
- Reduzir ou desligar efeitos não essenciais em dispositivos modestos e em `prefers-reduced-motion`.

## 7. Aplicação e QA

Validar, no mínimo:
- Viewports 390, 768 e 1440 px.
- Mobile touch e desktop com ponteiro preciso.
- Teclado/foco, reduced-motion inicial e dinâmico.
- Scroll para baixo e para cima, âncoras e navegação SPA.
- Conteúdo inserido depois da hidratação.
- SSR e visibilidade com JavaScript desabilitado.
- Ausência de overflow horizontal, bloqueio de CTA, regressão de formulários e perda de conteúdo.
- Testes E2E focados, suíte de regressão e Lighthouse nos budgets existentes.

Revisar screenshots e comportamento no preview real antes de declarar QA visual aprovado. Teste de fonte, simulação ou CI parcial não equivale a homologação visual integral.

## 8. Contrato de entrega

Antes de cada intervenção, consultar `AGENTS.md`, `docs/STATUS_EXECUCAO.md`, roadmap, main, branches, PRs, commits e checks. Trabalhar em micro-rodadas, sem reconstruir páginas nem sobrescrever mudanças paralelas.

Registrar **feito**, **em andamento**, **pendente**, **bloqueado**, arquivos, SHA, PR, CI, resultado de QA, rollback e status separado de integração, sincronização Lovable e publicação. Documentação/PR aberta não equivale a main, preview, Lovable sincronizado ou produção publicada.

Preservar rotas, SEO, dados, privacidade, consentimento, preços, triagem, formulários e contratos comerciais. Não alterar banco ou infraestrutura nesta skill.

### Restrições permanentes deste projeto
- Projeto **Preciso de um Técnico**, independente de Encontre um Técnico.
- Somente repositório `hrq16000/precisodeumtecnico_2026` e Lovable existente.
- Vercel proibido; não usar Vercel para build, preview, publicação, DNS ou gates.
- Lovable Cloud existente preservado; sem Supabase dedicado, Neon ou migração de banco.
- Sem fila/Max Mode ou consumo de créditos de geração presumido.
