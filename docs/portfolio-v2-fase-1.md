# FA Engenharia Digital V2 — Fase 1: auditoria e arquitetura

Data: 05/11/2026. Status: proposta para aprovação; hero ainda não implementado.

Adendo: arquitetura aprovada pelo responsável em 05/11/2026 nesta conversa. Implementação da fase seguinte registrada em [Fase 2 — hero interativo](portfolio-v2-fase-2.md); o texto abaixo preserva o diagnóstico da entrega inicial.

## Escopo e proteção do repositório

Fonte desta proposta: briefing “MASTER PROMPT — FA ENGENHARIA DIGITAL V2.0” e imagem fornecidos pelo responsável nesta conversa. O briefing autoriza a nova direção experimental e exige aprovação entre fases. A identidade visual antiga permanece como registro da V1, não como restrição à proposta V2.

- Estado inicial: `main`, árvore limpa, commit `ce4416a73b6a6e56362ea61bafd30da9b1249f07`.
- `git branch -avv` e `git ls-remote --heads origin` confirmaram que a `main` local, `origin/main` e a `main` consultada no GitHub apontavam ao mesmo commit.
- Branch criada e selecionada: `experiment/portfolio-v2`, a partir dessa base. Não existia na listagem local/remota consultada.
- Nenhum commit, push, merge, publicação ou alteração de infraestrutura foi realizado. Nenhum segredo foi consultado.
- Nesta fase, somente este relatório é adicionado. As páginas e integrações permanecem como estavam.

## Diagnóstico comprovado no código

| Área | Estado observado | Direção proposta |
| --- | --- | --- |
| Stack instalada | Next.js 16.4.1, React/React DOM 19.2.8, TypeScript 5.9.3, Tailwind 4.3.3, ESLint 9.39.5; Node 24.21.0 | Preservar versões e lockfile |
| Roteamento | App Router; `/`, `/privacidade`, `/api/orcamento`, robots e sitemap | Preservar endpoint e privacidade; ampliar páginas apenas na fase 3 |
| Home | `Header`, `Hero`, `FeaturedProject`, `Services`, `About`, `ContactCTA` e motion | Substituir entrada visual na fase 2; manter destinos existentes enquanto não houver páginas internas |
| Design | Papel, oliva, cantos retos, Figtree, CSS global + Modules | Criar tokens V2 com escopo local; evitar recolorir acidentalmente privacidade e formulário |
| Motion | CSS, IntersectionObserver e componentes de melhoria progressiva | Reutilizar princípios; isolar seletores do novo dashboard para evitar animações duplicadas |
| Projetos | Loja demonstrativa e arquitetura em planejamento; podologia desabilitada | Manter status explícitos; não ativar podologia nem inventar estudos de caso |
| Sobre | Formação em Engenharia de Produção, gestão de projetos, planejamento, processos e ferramentas digitais | Narrativa temática sem anos até validação da cronologia |
| Contato | Formulário com validação compartilhada e servidor; Resend e Upstash por HTTP | Preservar contrato, proteções, destinatário e identificação operacional |
| SEO | Metadados centralizados, canonical Netlify, sitemap e proteção de preview por contexto | Novas rotas entram no sitemap somente quando existirem; revisar marca pública na fase correspondente |
| Segurança | CSP, validação de origem, corpo limitado, honeypot, HMAC, limites e idempotência | Não flexibilizar para suportar efeitos ou bibliotecas |

Foram consultados `AGENTS.md`, README, contexto, decisões, documentação de design, contato e SEO, além dos componentes e configurações relevantes. Os guias locais do Next.js sobre layouts/páginas, Server/Client Components e navegação foram lidos. Não foram analisados sites externos de referência; seus links não foram fornecidos e não são necessários para esta proposta baseada na imagem aprovada.

## Leitura da referência visual

Arquivo acessível: `/home/albuquerque/Downloads/Painel de Engenharia Digital em 3D.png`, aproximadamente 1,71 MB. A referência foi fornecida visivelmente na conversa. Não foi adicionada ao bundle nem convertida em mapa de cliques.

A composição orientadora contém dashboard dominante em perspectiva moderada, barra superior grafite/marrom, grade de quatro cartões, gráfico circular e legenda à esquerda, trajetória à direita, interfaces abaixo à esquerda e barras abaixo à direita. Planta, gráfico de piso, miniatura com notebook e formas discretas equilibram a cena. A base traz mouse e instrução.

Preservar os textos exatos:

- `FILIPE ALBUQUERQUE | ENGENHARIA DIGITAL`
- `Interaja com o gráfico e explore as seções.`

Paleta inicial proposta, sujeita à avaliação visual: marfim `#F6EBE3`, cerâmica `#F0DFD2`, areia `#D0B49E`, taupe `#94745F`, grafite quente `#40352D`, laranja `#EF7C18`. Esses valores são aproximações de direção, não amostras medidas nem contraste já validado. Textos e foco precisam de contraste próprio; o laranja não será a única indicação de seleção.

## Arquitetura proposta

Manter páginas e conteúdo estático no servidor. Limitar estado de interação às peças que precisarem dele. Links continuam links nativos; não depender de handlers para navegar.

```text
src/components/dashboard/
  DashboardHero.tsx            composição semântica da cena
  DashboardHero.module.css     materiais, grade, perspectiva e responsividade
  AreaChart.tsx                segmentos SVG e links equivalentes na legenda
  JourneyChart.tsx             marcos e prévias acessíveis
  ProjectChart.tsx             barras com destinos e status comprovados
  SystemsCard.tsx              atalhos para soluções
  SceneDecorations.tsx         planta, gráfico de piso e formas decorativas
  FounderLink.tsx              miniatura e acesso a Sobre
  ExploreNavigation.tsx        navegação alternativa em disclosure nativo
src/lib/portfolio.ts           dados públicos tipados e destinos compartilhados
```

Os nomes descrevem a organização planejada; nenhum desses arquivos existe como entrega desta fase. Evitar componente genérico de gráfico, biblioteca de dashboard ou abstração para apenas quatro peças.

Na fase 2, substituir o `Header` e o `Hero` na composição da home pelo dashboard, sem menu superior ou CTAs convencionais. Conservar conteúdo existente abaixo para oferecer navegação funcional. Não remover os componentes V1 nem reescrever páginas internas antes de sua etapa.

### Interação e destinos na fase 2

| Elemento | Interação | Destino provisório funcional |
| --- | --- | --- |
| Circular | Hover/foco realça segmento e rótulo; legenda fornece links com alvos confortáveis | `/#servicos`; quatro categorias identificadas, sem alegar que as quatro ofertas já estão detalhadas na V1 |
| Linha | Foco/toque/clique mostra marco temático, sem datas fabricadas | `/#sobre` para narrativa existente |
| Barras | Realce e prévia identificando o projeto e seu status | `/#projetos`, somente itens habilitados; não criar quatro projetos para preencher o desenho |
| Sistemas | Linhas clicáveis com rótulo explícito | Serviços/projetos existentes |
| Miniatura | Resposta sutil ao hover/foco; link acessível “Sobre Filipe Albuquerque” | `/#sobre` |
| Explorar seções | Disclosure textual discreto próximo à instrução inferior | Projetos, Serviços, Sobre, Contato e Privacidade |

As proporções do circular e as alturas das barras serão explicitamente ilustrativas, sem percentuais, volumes, eficiência ou receita. A linha representa etapas temáticas; a ordem cronológica só será publicada após confirmação. A relação quatro categorias → serviços existentes é temporária e deverá estar clara no preview, sem prometer páginas prontas.

Legendas e links devem existir no HTML mesmo sem JavaScript. No gráfico circular, usar SVG vetorial independente; os links da legenda oferecem alternativa de teclado/touch equivalente. As prévias devem responder a foco e toque, não depender somente de hover nem ocultar informação necessária ao clique. Não usar `role="application"` ou anunciar continuamente movimentos via leitor de tela.

### Rotas previstas para a fase 3

`/projetos`, `/projetos/[slug]`, `/servicos/web`, `/servicos/aplicativos`, `/servicos/automacao`, `/servicos/dados`, `/sobre`, `/processo` e `/contato`. Criar estudos de caso somente quando houver material validado. Até lá, não disponibilizar links para URLs inexistentes. Usar `next/link`, preservar histórico, acesso direto e recarga. Não fazer da navegação um modal sem URL.

## Assets e dependências

Nenhuma dependência adicional proposta para o hero. SVG + CSS + React atendem a gráficos, estados e animações. Motion/GSAP só entram se uma necessidade demonstrada exceder essa solução; WebGL/Three.js/Spline não entram nesta arquitetura.

Planta e gráfico de piso podem ser ilustrações SVG/CSS independentes. A miniatura colecionável é o principal risco de fidelidade: uma forma vetorial simplificada pode perder o acabamento da referência. Na fase 2, avaliar um asset decorativo isolado a partir da referência fornecida; caso geração/edição de imagem seja necessária, seguir a skill específica de imagem e verificar o resultado antes de integrá-lo. Não usar o dashboard completo como imagem nem sobrepor hotspots. Fotografias existentes no repositório não serão presumidas como autorização para gerar nova semelhança física.

`design-taste-frontend`, `imagegen-frontend-web` e `unlazy` não foram carregadas ou executadas. A skill Sites foi consultada para o fluxo local; a solicitação explícita impede registro, sincronização e publicação por esse serviço.

## Motion e adaptação mobile

- Entrada curta: opacidade e elevação de até 8px, aproximadamente 450–650ms; controles disponíveis desde o início, sem aguardar timeline.
- Respostas de foco/hover em 160–220ms; seleção não depende apenas de cor.
- Desenho da linha por SVG como melhoria opcional; não representa medição.
- Perspectiva moderada apenas no desktop; evitar inclinar texto a ponto de comprometer leitura.
- Com `prefers-reduced-motion: reduce`, remover deslocamentos, desenho animado e rolagem suave; manter conteúdo e foco visíveis.
- Mobile: reorganizar cartões em coluna, reduzir adornos e remover perspectiva; conservar legendas legíveis e alvos de pelo menos 44px. Não reduzir toda a cena como uma única imagem.
- Validar 320, 390, 768, 1024 e 1440px, além de zoom e teclado. Meta: ausência de rolagem horizontal e de foco encoberto.

## Riscos e decisões ainda abertas

1. **Fidelidade da miniatura e dos materiais:** exige preview visual desktop/mobile; CSS isolado não garante a aparência da imagem.
2. **Conteúdo dos projetos:** não há comprovação suficiente no código para Vessel Mobilization, entregas internas ou cases com resultados. Não publicar nomes, dados ou capturas sem validação.
3. **Trajetória:** formação e áreas estão registradas, datas e sequência detalhada não. Não fabricar anos ou crescimento.
4. **Serviços e contato:** `serviceOptions` alimenta UI, validação e testes. A nova taxonomia exige migração coordenada na fase 3, mantendo o contrato do endpoint e sem alterar configuração externa.
5. **Estilos compartilhados:** `tokens.css` e regras globais V1 podem interferir em cantos, foco e motion. Encapsular V2 antes de migrar o restante.
6. **Indexação experimental:** produção local sem `CONTEXT` é indexável pela regra atual. Um eventual preview remoto exige contexto apropriado e aprovação; nenhum foi publicado.
7. **Fontes:** Figtree usa `next/font/google`; builds podem precisar de acesso à origem para preparar o asset. Não adicionar outra família nesta etapa.

## Verificações desta fase

- ESLint: aprovado (`npm run lint`, exit 0).
- TypeScript: aprovado (`npx --no-install tsc --noEmit --incremental false`, exit 0).
- Testes existentes: 22 aprovados, 17 de contato e 5 de SEO, executados juntos com o registrador TypeScript local. Contato usa mocks; não houve envio real ou consulta a Redis real.
- Build: aprovado (`npm run build`, exit 0); páginas estáticas geradas e `/api/orcamento` preservada como rota dinâmica.
- Nenhuma validação visual em navegador, auditoria nova de acessibilidade, medição de Core Web Vitals ou teste em aparelho real foi executado nesta fase. A inspeção do código não equivale a essas verificações.

## Entregas e critérios das próximas fases

1. **Aprovar esta arquitetura:** confirmar a abordagem 2.5D, navegação alternativa e tratamento honesto das lacunas de conteúdo.
2. **Hero:** implementar cena, quatro cartões independentes, atalhos funcionais e estados de teclado/touch. Entregar preview local verificável, capturas desktop/mobile e resultado das verificações. Aprovação visual obrigatória antes das páginas internas.
3. **Páginas internas:** implementar arquitetura editorial e conteúdo validado; integrar novos serviços ao contato de forma coordenada e ampliar SEO.
4. **Refinamento:** continuidade de navegação, motion e acabamento, preservando usabilidade imediata.
5. **Auditoria final:** build, lint, tipagem, testes, navegação/histórico, teclado, contraste, movimento reduzido, mobile, SEO e desempenho; registrar limites de cada evidência.

Para inspecionar esta entrega, abrir este documento na branch `experiment/portfolio-v2`. `npm run dev` continua mostrando a V1 porque o hero ainda aguarda a passagem de fase. Este relatório não representa aprovação do usuário nem autorização de commit/publicação.
