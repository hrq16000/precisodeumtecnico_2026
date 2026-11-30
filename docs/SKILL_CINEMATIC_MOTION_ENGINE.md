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

## 9. Referências complementares — Emil Kowalski e Reanimate

**Decisão permanente do proprietário:** o portal inteiro deve transmitir uma experiência viva, dinâmica, responsiva e interativa — em 100% das superfícies aplicáveis, sem transformar cada elemento em animação permanente. Movimento é uma camada progressiva de resposta à intenção real: conteúdo, feedback, navegação e estados, preservando a identidade do Preciso de um Técnico. Não sacrificar rapidez, estabilidade, SEO ou acessibilidade. Em busca, triagem, OS, consentimento, autenticação e administração, preferir feedback curto e funcional; não obrigar movimento decorativo.

### 9.1 Engenharia de interação (Emil Kowalski)

- Fonte: [emilkowalski/skills](https://github.com/emilkowalski/skills), módulo [emil-design-eng](https://github.com/emilkowalski/skills/blob/main/skills/emil-design-eng/SKILL.md). Reutilizar a análise histórica já realizada na [PR #5](https://github.com/hrq16000/precisodeumtecnico_2026/pull/5), preservada em [docs/skills/EMIL_DESIGN_ENGINEERING.md](skills/EMIL_DESIGN_ENGINEERING.md). O estado histórico desse documento não é o estado atual de release.
- Adotar decisão por propósito e frequência; interação frequente é rápida ou imediata. Usar duração curta, easing de saída para entradas, transições interrompíveis, feedback tátil/visual, origem correta dos popovers, continuidade espacial, foco e conteúdo disponível. Preferir tokens locais, não criar outro sistema de motion.
- Não obrigar fade-in em todos os menus, listas ou seções. Estados importantes não dependem de animação. Hover é melhoria opcional em ponteiro preciso; touch e teclado mantêm o fluxo completo. Usar CSS/WAAPI antes de adicionar biblioteca.
- Estado: referência estudada na #5; princípios já parcialmente presentes na R7 (CSS/WAAPI, stagger com teto, reduced-motion, movimento contextual). Documento original incorporado à candidata #19 nesta micro-rodada, não instalado como plugin/CLI. Nenhuma publicação confirmada.

### 9.2 Engenharia de motion por referência (Reanimate)

- Fonte: [NiazMorshed2007/reanimate](https://github.com/NiazMorshed2007/reanimate), [SKILL.md](https://github.com/NiazMorshed2007/reanimate/blob/main/skills/reanimate/SKILL.md). O projeto externo propõe observar, especificar, implementar e comparar animações, inclusive sequências de scroll, gestos e efeitos 3D.
- Adaptar somente o método à criação **autoral**: identificar superfície e trigger; registrar ordem, duração, easing, stagger, amplitudes, direção, interrupção, fallback e propriedades; implementar solução própria na stack existente; comparar o comportamento com o objetivo do brief e a versão anterior do nosso portal. Não reproduzir interface, composição, identidade, textos, imagens, fontes, shaders, ativos ou código proprietário de terceiros. Não prometer fidelidade pixel a pixel.
- Quando uma referência visual autorizada existir, analisar somente padrões abstratos de movimento (sem copiar). Usar gravação/frames de forma pontual na superfície que precisa do refinamento, com viewport e trigger equivalentes, e documentar diferenças relevantes, não acumular artefatos pesados. Sem referência fornecida, a especificação é autoral e não se reivindica captura ou comparação realizada.
- Estado: método documentado nesta R7.2c; CLI, scripts, ffmpeg/Chromium e as dependências do Reanimate **não foram instalados ou executados**. Não baixar binários nem ampliar o bundle de produção. Qualquer uso futuro da ferramenta de captura depende de autorização e necessidade comprovada; reusar a infraestrutura de QA existente quando viável.

### 9.3 Cobertura por superfície — evolução incremental

| Superfície | Movimento e interação desejados | Situação na R7 |
| --- | --- | --- |
| Home / landing | cena 3D CSS, tipografia, scroll, cards e CTA com feedback finito | implementado na candidata; não publicado |
| Catálogo, localidades, serviços, conteúdo e galerias | reveal contextual, progresso de leitura, microinterações, imagens com profundidade | base global e galerias implementadas; expansão localizada por intenção |
| Header, desktop/mobile e menus | navegação responsiva e imediata, abertura curta com foco visível, indicação de página atual | R7.2c: três listas compartilhadas refinadas, sem opacidade zero |
| Busca, filtros e assistente | resultados vivos, sugestão/seleção contextual, estados de interação compreensíveis | evoluir componentes existentes com R2/R3; não duplicar lógica |
| Formulários, triagem, OS e autenticação | feedback de seleção, carregando, erro e sucesso; foco estável, sem animação bloqueante | motion funcional por contexto; não alterar regras nem dados |
| Admin | resposta a filtros, seleção e ações, transições discretas | evolução conforme R6 e permissão real |
| Todas as superfícies | fallback estático, SSR, teclado/touch, reduced-motion, orçamento vigente | conservar; não confundir projeto vivo com movimento constante |

### 9.4 Especificação focal R7.2c — menus públicos

- Destino: Header (desktop Serviços/Regiões e sheet mobile); trigger: abertura do menu; técnica: CSS progressiva opt-in.
- Animação própria: deslocamento vertical de 3 px para repouso, duração 140 ms, curva `--motion-ease-out`, escalonamento de 16 ms limitado a 80 ms; opacidade sempre disponível. Nenhum temporizador, listener, wrapper ou dependência nova. Se o item receber foco, cancelar seu movimento de entrada; reduced-motion/sem suporte permanece legível.
- Retirar `opacity-0 animate-fade-in` das três listas: o CSS global desabilita animações em reduced-motion, logo o estado anterior podia deixar itens invisíveis. Adicionar foco visível e indicação semântica de página/local ativo nos links principais. Preservar todos os destinos, controles Radix, eventos, rotas, CTA/WhatsApp e regra comercial.
- Esta micro-rodada não executa suite manual ou nova captura; reaproveitar a CI automática já definida, sem reruns em massa nem redução de critérios. A implementação não equivale a homologação/publicação.

### 9.5 R7.2d — descoberta contextual e sintomas

- Superfície: busca inteligente canônica em páginas existentes e bloco de sintomas da Home. O feedback é derivado de seleção real: equipamento canônico e localidade explicitamente confirmada; nenhum dado presumido. Não criar conversa/IA paralela à R2, catálogo, nova rota ou persistência.
- Direção visual: painel com hierarquia, ícone, gradiente e linha luminosa estáticos; chips de contexto reagindo às escolhas, CTA estável e quebra de títulos longos; campos e sugestões adequados ao touch. Lista abre em movimento curto de 3 px/140 ms sem ocultar opções. Feedback de cor/borda 160 ms; ícone/seta dos sintomas 200 ms apenas em ponteiro preciso, sem mover o alvo. Foco e reduced-motion completos.
- Autocomplete: setas navegam, Enter confirma opção real destacada, Escape fecha, aria-activedescendant mantém foco no campo, scroll local preserva destaque, vazio/loading reais. Não selecionar automaticamente; não alterar matching, dados ou handoff ao wizard. Manter IDs e data-testid existentes.
- Aderência: R7.2c e R1 preservadas, #11 (handoff) continua separada; mudança focal, CSS nativo, sem dependências ou scripts externos. Não confundir código implementado com homologação. CI automática existente, sem rerun manual redundante.


### 9.6 R7.2e — acabamento de marcas, FAQ e foco dos sintomas

- Preservar o motor de busca/sintomas da R7.2d; garantir foco dos cards por outline independente da shadow decorativa, e feedback de press por cor/borda sem deslocar hit area.
- Marcas atendidas: informação, não controle; manter os 18 nomes estáveis, retirar affordance falsa de clique e usar linha decorativa única scaleX .05→1 em CSS View Timeline (entry), sem captura de ponteiro ou animação dos rótulos. Fallback estático e sem JS.
- FAQ: feedback funcional sincronizado com o estado Radix, foco explícito e borda/sombra de 160ms; nenhum novo estado, altura animada adicional, conteúdo/schema ou regra. Reduced-motion conserva destaque e interação. CI existente e QA real condicionam a homologação.
