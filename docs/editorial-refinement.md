# Refinamento editorial — Etapas 0, 1 e 2

Data: 06/11/2026. Estado atual: ajustes finais de galeria, textura, Serviços, Sobre e motion concluídos no worktree editorial; sessão encerrada para revisão posterior. Os adendos anteriores registram entregas históricas.

A primeira entrega abaixo é um registro histórico. Sua apresentação de Projetos, os estados mobile pendentes e a contagem de projetos foram substituídos pelo [adendo da Opção D](#adendo--opção-d-galeria-horizontal-cinematográfica).

## Isolamento e base

- Worktree autorizado: `/home/albuquerque/1. Sites/filipe-albuquerque-website-editorial`.
- Branch: `experiment/editorial-refinement`, criada diretamente de `ce4416a73b6a6e56362ea61bafd30da9b1249f07`, o mesmo commit da `main` local e da remota consultada antes da criação.
- Destino conferido como inexistente antes de `git worktree add -b`.
- Árvore do novo worktree limpa imediatamente após a criação; nenhum arquivo do dashboard foi incorporado.
- Todas as operações seguintes ocorreram no novo worktree. Nenhuma alteração, transferência de arquivos, stash, reset ou clean foi executada no diretório original. `experiment/portfolio-v2` permanece associada ao worktree anterior.
- Dependências preparadas com `npm ci --no-audit --no-fund`. `package.json` e `package-lock.json` permanecem idênticos à base. Nenhuma biblioteca adicionada.
- Sem commit, push, merge, deploy, alteração de domínio ou consulta/cópia de segredos.

## Diagnóstico e decisões

O hero e a tipografia existentes já estabeleciam a direção editorial. O refinamento preserva Figtree, papel `#F3F0EA`, tinta `#333333`, oliva `#626044`, cantos retos e destinos de navegação. A seção de projetos tinha uma prévia ampla, mas a descrição ficava separada da imagem e o modo de exploração acrescentava uma etapa de interação.

As duas entradas habilitadas continuam sendo loja demonstrativa e arquitetura, ambas em planejamento. As fotografias e composições existentes são referências ilustrativas, não capturas de implementação. Podologia continua desabilitada. Não há material suficiente para publicar estudos de caso ou resultados.

## Etapa 1 — identidade e superfícies

- Header: “FILIPE ALBUQUERQUE” / “ENGENHARIA DIGITAL”, com uppercase e tracking por CSS; nome acessível atualizado.
- Hero: removido integralmente “Nº 01 - Desenvolvimento web”, incluindo seu espaço superior associado; título, texto, CTAs e composição preservados.
- Numerações editoriais removidas dos rótulos; títulos semânticos mantidos. Em Contato, a única alteração é “Nº 05 - Contato” → “Contato”, sem mudar classes, layout ou comportamento.
- Textura local `public/images/editorial-paper.svg`: 444 bytes, ruído fractal com opacidade baixa, fundo das seções claras da home. Não é uma camada sobre o conteúdo: fotografias, prévias e campos continuam opacos. Contato e privacidade não recebem a textura.
- Removida a divisória superior redundante da introdução de Projetos; continuidade por papel e espaçamento.

## Etapa 2 — projetos

Mantidos `FeaturedProject`, `ProjectCarousel` e `ConceptPreview`, sem uma nova abstração de galeria.

- Composição ampla: história à esquerda e prévia à direita; arquitetura inverte a composição no desktop. Em telas abaixo de 1024px, texto e prévia formam uma coluna.
- Seletores diretos dos dois projetos, botões anterior/próximo, contador discreto com anúncio e swipe horizontal pontual. Rolagem da página continua vertical e nativa.
- Controle Desktop/Mobile individual por projeto, com botões nativos e `aria-pressed`. O formato escolhido é preservado ao alternar entre projetos.
- Desktop reutiliza a composição ilustrativa existente, dentro de moldura de navegador. Mobile mostra uma moldura com mensagem explícita de captura pendente. Não foi fabricada uma versão responsiva do projeto.
- Modelo `Project` passa a aceitar `mobileImage`, além de `image`, para integrar capturas reais no futuro. Nenhuma captura real foi adicionada nesta entrega.
- Prévia rolável diretamente, sem botão extra para ativação; região interna focável e rotulada. Setas esquerda/direita dentro da prévia alternam projetos. Rolagem interna é reiniciada nas mudanças de projeto ou formato.
- Avisos e créditos próximos à imagem; nenhuma demonstração externa ou iframe carregado. Links para estudos de caso não foram criados.

## Motion e acessibilidade

Reutilizado o `MotionLayer` existente. Novas entradas curtas de 300ms usam transform/opacity; controles têm feedback de cor e setas. Estilos novos de animação estão condicionados a `prefers-reduced-motion: no-preference`, em conjunto com a regra global existente. Nenhuma biblioteca de animação adicionada.

Botões nativos, alvos mínimos de 44px, foco global, grupos rotulados, região de prévia focável e anúncios discretos foram implementados. O frame permanece montado durante a troca para conservar o foco; o formato muda dentro de uma área de altura reservada. A galeria exige JavaScript para alternar os itens; a primeira prévia e sua descrição já vêm no HTML.

## Arquivos

- `src/components/Header.tsx`, `Hero.tsx`: identidade e remoção do identificador do hero.
- `src/components/FeaturedProject.tsx`: introdução, continuidade visual e correção do texto.
- `src/components/ProjectCarousel.tsx`, `ProjectCarousel.module.css`: galeria, formatos, composição editorial e estados.
- `src/components/Services.tsx`, `About.tsx`, `ContactCTA.tsx`, `FAQ.tsx`, `Method.tsx`, `Process.tsx`: apenas retirada dos prefixos numéricos. Os três últimos não estão montados na home atual.
- `src/app/globals.css`, `public/images/editorial-paper.svg`: textura restrita às superfícies claras da home e espaçamento de Projetos.
- `AGENTS.md`: Next.js alterou automaticamente o nível do heading do bloco gerado ao iniciar `next dev`; conteúdo das regras preservado.
- Este relatório e `docs/evidencias/editorial-refinement/http.json`.

## Verificações executadas

| Verificação | Resultado |
| --- | --- |
| Testes da base antes das mudanças | 22 aprovados |
| `npm run lint` após implementação final | Exit 0 |
| `npx --no-install tsc --noEmit --incremental false` | Exit 0 |
| `node --import ./tests/register-typescript.mjs --test tests/contact.test.mjs tests/seo.test.mjs` | 22 aprovados; 17 contato + 5 SEO |
| `npm run build` após implementação final | Exit 0; home/privacidade estáticas, orçamento dinâmico preservado |
| `git diff --check` | Exit 0 |
| Comparação com a base | Lockfile, dependências, formulário, módulos do servidor e configuração Next.js sem alterações |
| HTTP local | 200 em `/`, `/privacidade`, `/robots.txt`, `/sitemap.xml` e textura |
| HTML inicial da home | Um h1, hero preservado, controles Desktop/Mobile, aviso ilustrativo e nenhum destino de âncora ausente |

Evidência HTTP: [http.json](evidencias/editorial-refinement/http.json). Testes de contato usam mocks; não houve envio de e-mail ou consulta real a Redis.

## Preview e limites

Preview local: <http://127.0.0.1:3100/>. Projetos: <http://127.0.0.1:3100/#projetos>.

Servidor iniciado somente no novo worktree, vinculado a loopback, sem publicação. Para reiniciar: `npm run dev -- --hostname 127.0.0.1 --port 3100`, dentro desse worktree. Nenhuma configuração privada foi copiada: canais dependentes de variáveis locais, como WhatsApp, podem aparecer indisponíveis no preview, preservando a lógica existente.

A tentativa de abrir o navegador retornou “The browser access host is unavailable”. Não foram feitas capturas desktop/mobile, validação visual de viewports, testes de swipe/teclado no navegador, emulação de movimento reduzido, auditoria automatizada de acessibilidade, verificação de console ou medição de performance. Responsividade e acessibilidade foram implementadas e revisadas no código; isso não substitui esses testes.

Pendências: aprovação visual desta galeria; capturas Desktop/Mobile de projetos reais; materiais oficiais e autorização dos futuros estudos de caso. A validação visual deverá incluir 320, 390, 768, 1024 e 1440px, zoom, teclado, swipe e movimento reduzido.

**Parada após a Etapa 2:** Serviços interativos, linha do tempo de Sobre e expansão de estudos de caso aguardam autorização posterior à aprovação visual. A retirada de números em Serviços/Sobre pertence somente à Etapa 1.


## Adendo — Opção D: Galeria Horizontal Cinematográfica

Revisão solicitada após a primeira entrega. Escopo exclusivo: Projetos, testes correspondentes e documentação. Branch `experiment/editorial-refinement`; nenhum commit ou publicação.

### Direção e materiais

Ordem atual:

1. **Joyce Machado × Efeito Cazu** — site em desenvolvimento; Dualidade Criativa. O responsável informou que produzirá e adicionará os materiais posteriormente e autorizou seguir com uma composição tipográfica conceitual. A peça combina uma metade clara com tipografia serifada e outra oliva com tipografia sem serifa, sem simular uma captura do site. A referência visual aprovada não foi disponibilizada nesta sessão; a implementação segue as diretrizes textuais e aguarda avaliação visual.
2. **Loja Virtual Conceito** — demonstrativo em planejamento. Fotografia de óculos já existente, com crédito Kaboompics / Pexels e identificação como referência.
3. **Site de Arquitetura** — conceito em planejamento. Fotografia arquitetônica já existente, com crédito Dmitriy Frantsev / Unsplash e identificação como referência.

Nenhuma nova fotografia, captura, dependência ou resultado de projeto foi inventado. As fotografias passaram a ser exibidas diretamente na galeria, em vez de compor interfaces fictícias. O arquivo `ConceptPreview.tsx` e seus estilos anteriores foram preservados, mas não são importados pela nova galeria.

### Comportamento

- Track horizontal com projeto dominante: 82% da largura no desktop e 86% no mobile; vizinhos aparecem parcialmente. A posição é ajustada para mostrar o próximo no início, ambos no meio e o anterior no final.
- Navegação finita, sem autoplay, clones ou repetição automática: setas, seletores diretos, Left/Right, Home/End e swipe. Gestos predominantemente verticais e multitoque não mudam o projeto. Nenhum listener de wheel, scroll preso, pin ou bloqueio de rolagem.
- Track com transform e transição de **1000ms**, easing `cubic-bezier(.22,.68,.15,1)`; opacidade acompanha a seleção. Entradas da seção em **800ms** e feedback de hover em **400ms**.
- Timings e variáveis de entrada limitados à seção Projetos; estilos globais e motion das demais seções não foram alterados nesta revisão.
- Slides inativos usam `inert` e `aria-hidden`. A região da galeria recebe foco antes de ocultar um slide focado ou desabilitar a seta que possui foco. Há instrução acessível, anúncio do projeto selecionado e botões de pelo menos 44px.
- Transições e animações novas condicionadas a `prefers-reduced-motion: no-preference`; sem espera de animação para aceitar a próxima interação.
- Estados de captura mobile pendente removidos. Desktop/Mobile só aparece quando **ambos** `image` e `mobileImage` estiverem presentes, reservados para capturas reais. Nenhum dos três projetos oferece esse controle atualmente.
- Todos os projetos são renderizados no HTML inicial. A troca de seleção exige JavaScript; a primeira composição e seu conteúdo ficam visíveis desde o HTML.

### Verificação desta revisão

- `npm run lint`: exit 0.
- `npx --no-install tsc --noEmit --incremental false`: exit 0.
- Testes existentes + cinco testes SSR novos: **27 aprovados**, sem falhas. Comando: `node --import ./tests/register-typescript.mjs --test tests/contact.test.mjs tests/seo.test.mjs tests/project-gallery.test.mjs`.
- Testes SSR conferem ordem dos três projetos, slides inativos, limites iniciais das setas, lista vazia, avisos de referência e disponibilidade condicional de formatos. Usam um adaptador de imagem e de CSS; não validam otimização de imagens, layout nem eventos de navegador.
- `npm run build`: exit 0, incluindo compilação e TypeScript. Rotas existentes preservadas.
- Preview HTTP 200; três projetos na ordem correta, somente o primeiro acessível inicialmente, ausência de controles de formatos sem capturas reais e destinos de âncora presentes.
- Hashes de Hero, Header, Serviços, Sobre, Contato, formulário, CSS global, tokens, composição da home, dependências e lockfile conferidos antes/depois: todos iguais nesta revisão.

Evidências: [HTTP e preservação de arquivos](evidencias/editorial-refinement/gallery-http.json), [testes](evidencias/editorial-refinement/gallery-tests.txt), [build](evidencias/editorial-refinement/gallery-build.txt), [lint](evidencias/editorial-refinement/gallery-lint.txt). Hashes iniciais em `gallery-protected-before.json`.

Arquivos desta revisão: `FeaturedProject.tsx`, `ProjectCarousel.tsx`, `ProjectCarousel.module.css`, `tests/project-gallery.test.mjs`, `tests/register-components.mjs`, documentação de assets, este relatório e evidências. O carregador de componentes é exclusivo dos testes e não adiciona pacotes.

Preview mantido em <http://127.0.0.1:3100/#projetos>. O navegador voltou a retornar “The browser access host is unavailable”. Assim, não foram executados testes visuais, interação real por teclado/swipe, console, emulação de movimento reduzido ou auditoria de acessibilidade no navegador. Os resultados SSR/HTTP e a revisão de código não substituem essas verificações.

**Parada para aprovação visual:** nenhum avanço em Hero, Serviços, Sobre ou Contato. Materiais finais de Joyce Machado × Efeito Cazu continuam a cargo do responsável.


## Correção — três cartões conforme referência anexada

A galeria anterior **não foi aprovada**. Este adendo substitui sua composição e comportamento, preservando o histórico acima.

- Ordem: **Site de Arquitetura → Joyce Machado × Efeito Cazu → Loja Virtual Conceito**. Arquitetura inicia selecionada.
- Leitura visual da imagem fornecida: cartão dominante com aproximadamente 54% da largura útil, segundo com 28%, terceiro com 18%; alturas em aproximadamente 100%, 89% e 80%, centralizadas verticalmente. Implementação usa essas proporções, intervalos curtos, cantos de 8px, sombras discretas, imagem de fundo, título branco sobreposto, badge de status e três indicadores pequenos.
- Selecionar outro cartão o leva à primeira posição e amplia sua área, mantendo os outros dois visíveis no desktop. O movimento interpola posição e dimensões por 1050ms, sem remontar cartões ou distorcer textos por escala. Easing suave `cubic-bezier(.22,.68,.15,1)`; hover 425ms; entrada 850ms. Estilos restritos à seção.
- Clique, Tab, Enter/Espaço, Left/Right, Home/End e swipe foram implementados. Foco nos cartões também os destaca, mantendo o cartão focado visível no mobile. Nenhum bloqueio do scroll vertical. Multitoque e gestos predominantemente verticais não selecionam projetos. Cliques sintetizados logo após swipe são suprimidos para evitar seleção dupla.
- Mobile: cartão principal ocupa 86% da área e revela parte do próximo; navegação cíclica pelos três. Desktop: todos os cartões acessíveis, sem `inert` ou ocultação dos projetos menores.
- Blocos de descrição sob a galeria removidos. CTA “Conversar sobre um projeto” e sua implementação de link comercial removidos de toda a seção. Não foram acrescentados links “Ver detalhes” ou páginas fictícias. Sob a galeria ficam apenas indicadores e crédito curto do material ativo.
- Fotografias existentes preservadas como referências. Joyce continua com o estudo tipográfico provisório autorizado, sem captura inventada. Badges e descrições acessíveis distinguem planejamento, desenvolvimento, fotografia de referência e composição conceitual.
- `prefers-reduced-motion`: novas transições só são ativadas em `no-preference`; regras globais de movimento reduzido preservadas.

Arquivos desta correção: `FeaturedProject.tsx`, `ProjectCarousel.tsx`, `ProjectCarousel.module.css`, testes correspondentes, relatório e evidências. Nenhuma dependência adicionada. Comparação SHA-256 confirma que Hero, Header, Serviços, Sobre, Contato, formulário, CSS global, tokens, composição da home, dependências e lockfile continuam idênticos ao início desta revisão.

Verificações: lint, TypeScript e build aprovados; **27 testes aprovados**, incluindo cinco testes SSR da galeria atualizados para os novos requisitos. Preview HTTP 200, ordem e seleção inicial conferidas no HTML, sem CTA comercial na seção. Evidências: [testes](evidencias/editorial-refinement/cards-tests.txt), [build](evidencias/editorial-refinement/cards-build.txt), [HTTP e preservação de escopo](evidencias/editorial-refinement/cards-http.json), [lint](evidencias/editorial-refinement/cards-lint.txt).

Comparação com a referência realizada na leitura de composição, proporções, hierarquia de texto, recortes e geometria implementada. **Não houve comparação da página renderizada nem validação de gestos/motion no navegador**: a nova tentativa retornou “The browser access host is unavailable”. Não há evidência de fidelidade visual final ou de teste interativo real; SSR e HTTP não substituem esses testes.

Preview: <http://127.0.0.1:3100/#projetos>. Execução encerrada para aprovação visual, sem commit, push ou deploy e sem avanço para outras seções.


## Encerramento — galeria, superfícies, Serviços, Sobre e motion

06/11/2026. Execução autorizada até o encerramento, sem aprovações intermediárias. Branch `experiment/editorial-refinement`; todas as operações no worktree editorial. Nenhum comando ou alteração no outro worktree, commit, push, merge, deploy ou nova dependência.

### Mudanças

- **Galeria:** preservadas ordem Arquitetura → Joyce Machado × Efeito Cazu → Loja Virtual Conceito, seleção inicial de Arquitetura, proporções 54/28/18 e transições de 1050ms. Retirados os nomes decorativos duplicados no material de Dualidade Criativa: o nome do projeto aparece uma única vez, com tipografia e espaço inferior próprios, separados do rótulo. O fundo continua dividido entre papel e oliva. A supressão de clique após swipe usa o timestamp do evento, preservando a pureza exigida pelo lint.
- **Papel:** asset SVG de 861 bytes, com duas escalas de ruído, granulação fina em tom quente e fibras discretas. Aplicado como background no canvas claro do body e nas seções claras diretamente dentro de main, incluindo a página de Privacidade. Sem overlay sobre conteúdo; imagens e componentes opacos cobrem o fundo naturalmente. Contato, com fundo escuro opaco, não recebe textura.
- **Serviços:** quatro tabs, Desenvolvimento Web, Sistemas, Automação e Dados. Painéis editoriais em duas colunas, explicando definição, problema e possíveis entregas. Pequeno fluxo textual contextual por solução; viabilidade e escopo condicionados à análise técnica, sem alegação de expertise ou resultados. Seleção por clique/teclado, roving tabindex, Left/Right, Home/End, `aria-selected` e relações tab/panel. Painéis inativos ficam inacessíveis com `inert`/`aria-hidden`; entrada do conteúdo em 900ms e área com altura reservada pelo maior painel. Os anchors legados `landing-pages`, `sites-institucionais`, `redesign` e `chatbots` continuam levando ao início de Serviços, preservando os links do rodapé. O formulário mantém sua taxonomia e contrato originais.
- **Sobre:** fotografia e seu comportamento preservados; título “Da engenharia à tecnologia.” e quatro marcos temáticos sem datas, cargos ou resultados novos. Linha do tempo em lista ordenada, expansão por botões com `aria-expanded`/`aria-controls`, navegação Up/Down/Home/End e revelação individual durante o scroll pelo MotionLayer existente. Sem animação de rolagem forçada.
- **Motion:** novas entradas em 850–900ms, hover em 425ms, painéis/linha do tempo em 900ms e galeria em 1050ms. Tokens de duração novos limitados a header/main para preservar as animações de Contato. Atualizados os tempos da navegação do header. Transições novas dependem de `prefers-reduced-motion: no-preference`; regra global de movimento reduzido preservada. Retirado da home o ServiceMotion antigo para evitar dois sistemas na seção.

Arquivos novos: `ProfessionalTimeline.tsx` e `tests/editorial-interactions.test.mjs`. Atualizados Serviços, Sobre e seus módulos CSS, galeria e seu módulo CSS, Header.module.css, globals.css, page.tsx, textura, relatório e evidências. `AboutTextMotion`/`ServiceMotion` anteriores continuam no código, sem uso na home. Nenhuma edição em Contato, formulário, rodapé, integrações, fotografia ou dependências nesta revisão; comparação SHA-256 registrada.

### Verificações e limites

- Lint e TypeScript: exit 0.
- Build Next.js: exit 0, rotas existentes preservadas e orçamento dinâmico.
- **30 testes aprovados**: 22 existentes, cinco da galeria e três de semântica/estado inicial dos painéis e da linha do tempo. Testes de contato usam mocks; nenhum envio real.
- HTTP 200 em home, Privacidade e textura. HTML com um h1, quatro tabs e quatro painéis, imagens com alt, todos os destinos de âncoras e referências ARIA presentes.
- Revisão de responsividade no código: até 767px, Serviços em coluna e tabs em duas colunas, Sobre em coluna e galeria com prévia do próximo; dimensões flexíveis, controles de ao menos 44px, foco existente preservado.
- Navegador da sessão novamente indisponível: **sem validação visual, emulação de viewport, zoom, leitura por tecnologia assistiva, console ou teste real de teclado/swipe/movimento reduzido**. A checagem semântica e a revisão de CSS não certificam essas experiências nem a eliminação visual de todo overflow. Essa é a principal pendência para revisão posterior, junto aos materiais finais de Joyce ainda aguardados.

Evidências: [HTTP/ARIA e preservação](evidencias/editorial-refinement/final-http.json), [testes](evidencias/editorial-refinement/final-tests.txt), [build](evidencias/editorial-refinement/final-build.txt), [lint](evidencias/editorial-refinement/final-lint.txt). Preview local mantido em <http://127.0.0.1:3100/>. Trabalho encerrado, sem publicação ou nova solicitação de aprovação intermediária.
