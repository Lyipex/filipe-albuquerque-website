# FA Engenharia Digital V2 — Fase 2: hero interativo

Data: 05/11/2026. Implementação local disponível para revisão visual do responsável. Fase 3 não iniciada.

## Entrega

A home experimental usa agora o dashboard como entrada. A barra mantém exatamente `FILIPE ALBUQUERQUE | ENGENHARIA DIGITAL`, com a instrução `Interaja com o gráfico e explore as seções.` e ícone de mouse abaixo da cena. O cabeçalho tradicional da V1 deixou de ser montado na home; os componentes originais foram preservados.

O cenário combina perspectiva CSS moderada, superfícies creme, bordas iluminadas, sombras difusas, detalhes taupe/grafite e laranja. Planta e miniatura usam uma ilustração transparente; gráfico de piso, cilindros e esferas são CSS. Os quatro cartões e todos os controles têm estrutura independente. A cena não é um bitmap com hotspots.

## Componentes e comportamento

| Componente | Responsabilidade e interação |
| --- | --- |
| `DashboardHero` | Composição da cena, título principal, instrução e agrupamento dos cartões |
| `AreaChart` | Quatro segmentos SVG e legenda de links. Hover/foco realça área e contextualiza a oferta. Links levam à seção existente de serviços |
| `JourneyChart` | Quatro pontos com áreas transparentes de interação ampliadas; prévia no hover/foco e links para Sobre. Percurso temático, sem anos ou métricas inventados |
| `ProjectChart` | Duas barras para as duas prévias habilitadas, com realce e status em planejamento. Links levam a Projetos; não prometem cases entregues |
| `SystemsCard` | Três linhas de navegação: serviços atuais, experiência com ferramentas/processos e prévias de projetos |
| `DashboardIcon` | Ícones SVG locais, sem dependência adicional |
| `FounderLink` | Miniatura clicável para Sobre, nome acessível e resposta discreta no hover/foco |
| `SceneDecorations` | Objetos decorativos fora da árvore de acessibilidade |
| `ExploreNavigation` | Disclosure nativo “Explorar por texto”, com links para Projetos, Serviços atuais, Sobre, Contato e Privacidade |
| `src/lib/portfolio.ts` | Dados públicos tipados dos gráficos, separados do contrato de serviços do formulário |

Os links são âncoras reais e chegam a seções com IDs já existentes e `tabIndex={-1}`. Não há interceptação de navegação, bloqueio por animação, rota fictícia ou modal sem histórico. O disclosure funciona sem JavaScript; conteúdo e links dos gráficos também são renderizados no HTML inicial. As descrições das áreas deixam claro que a oferta atual está focada em web e que não existem páginas comerciais/cases publicados para as demais áreas.

Estados de mouse e foco usam React apenas nos gráficos que exibem prévias contextuais. Toque ativa diretamente os links reais, sem exigir hover ou duplo toque. Legendas e navegação textual fornecem alternativas aos segmentos SVG. O funcionamento manual em teclado/touch ainda precisa ser confirmado em navegador.

## Responsividade e movimento

- Desktop: grade de quatro cartões, planta à esquerda, miniatura à direita e elementos de piso.
- Tablet: dashboard mais largo e redistribuição do cenário.
- Até 700px: cartões em coluna, perspectiva removida, planta/cilindros ocultados e miniatura posicionada abaixo dos cartões para evitar cobertura dos controles.
- Entrada por opacidade e deslocamento curto; linha desenhada progressivamente; respostas curtas em segmentos, barras e miniatura.
- `prefers-reduced-motion` desativa as animações e transições locais; a regra global existente remove a rolagem suave.
- Foco visível local e links da legenda com altura mínima de 44px. Pontos SVG possuem círculos transparentes maiores que os pontos visuais. Dimensões finais em pixels, contraste e ausência de overflow ainda requerem medição no navegador.

## Asset decorativo

Arquivo de produção local: `public/images/dashboard/decorations.webp` (1774 × 887, RGBA, 129.414 bytes). Um único atlas transparente contém planta e miniatura; janelas CSS independentes exibem os recortes, sem duplicação de arquivos. O gráfico de navegação não faz parte desse asset.

Origem: geração pela ferramenta integrada `image_gen`, usando exclusivamente a imagem aprovada como referência visual. Não foi utilizada fotografia do fundador para gerar nova semelhança física. O resultado foi inspecionado visualmente como asset antes da integração e convertido para WebP preservando transparência, sem nova dependência no projeto.

Prompt utilizado:

> Create a transparent PNG asset sheet for this website scene, using attached image as style/reference. Two isolated objects ONLY, side by side with generous transparent separation: on LEFT the exact olive-leaf plant in warm ivory matte ceramic vase from the reference, entire plant and pot visible, on RIGHT the exact stylized brown-haired bearded developer collectible with black glasses, dark clothing, laptop, sitting on ivory ceramic block. Match reference mature clay 3D material, lighting from upper left, warm beige/taupe palette and proportions. Both objects rest at same baseline. No dashboard, no charts, no text, no cylinders, no other objects, no background. Preserve character likeness of the stylized figurine, not any photograph. Transparent alpha. High quality object cutouts suitable to separate into two independent web decorations.

Fonte original gerada preservada fora do bundle: `/home/albuquerque/.codex/generated_images/01a1ae39-6bc0-7540-91ef-b7a2439b9486/exec-cfcfc07f-f9d2-4bd8-97ad-b3d4e72c5b32.png`. A aplicação depende apenas da cópia WebP dentro do repositório.

## Preservação e arquivos

- Integração da home: `src/app/page.tsx`.
- Novos componentes/estilos: `src/components/dashboard/`.
- Dados novos: `src/lib/portfolio.ts`.
- Asset novo: `public/images/dashboard/decorations.webp`.
- Relatório desta fase: `docs/portfolio-v2-fase-2.md`.
- `AGENTS.md` recebeu automaticamente do Next dev uma alteração de nível de título (`#` → `##`) no bloco gerado; seu conteúdo de instrução foi preservado.

Nenhuma dependência adicionada. `Hero`, `Header` e demais componentes V1 continuam disponíveis no código. As seções abaixo do hero mantêm seu conteúdo e visual V1 nesta fase. Não foram modificados endpoint, opções do formulário, remetente/destinatário, variáveis, proteções, SEO, domínio ou infraestrutura. A identidade pública dos metadados continua a V1 até a etapa de integração editorial correspondente.

## Verificações executadas

| Verificação | Evidência |
| --- | --- |
| Lint | `npm run lint`, exit 0 |
| Tipagem | `npx --no-install tsc --noEmit --incremental false`, exit 0 |
| Testes existentes | 22 aprovados: 17 de contato com mocks e 5 de SEO; nenhum envio real |
| Build | `npm run build`, exit 0; home estática gerada e `/api/orcamento` preservada como rota dinâmica |
| HTTP local | Home, Privacidade, atlas, robots e sitemap retornaram 200 no servidor de desenvolvimento |
| HTML renderizado | Um H1, IDs únicos, todos os fragmentos locais encontrados, textos exatos presentes e cabeçalho V1 ausente |
| Proteções | CSP presente na resposta; testes existentes passaram; integrações de produção não foram acionadas |
| Diff | `git diff --check` sem erros na revisão realizada |

Durante a inspeção dos logs de desenvolvimento foi identificado e corrigido um aviso React sobre filhos múltiplos no `<title>` SVG; o conteúdo passou a uma string única.

## Limitações e aprovação visual

O inventário da ferramenta de navegador retornou `The browser access host is unavailable`. Por isso **não há capturas desktop/mobile desta implementação**, teste manual de foco/touch/histórico, inspeção de overflow, auditoria automática de acessibilidade ou medição visual de contraste/performance nesta fase. HTML servido e build não comprovam esses aspectos.

Diferenças conhecidas em relação à referência:

1. Há duas barras de projetos, em vez de quatro, para não inventar projetos que preencham a composição.
2. A miniatura e a planta são variações geradas a partir da referência, não extrações idênticas dos objetos originais.
3. Gráfico de piso e formas geométricas usam CSS: o relevo não reproduz integralmente a textura cerâmica da ilustração.
4. Legendas, nomes dos projetos e instruções contextuais foram acrescentados dentro dos cartões para tornar as ações compreensíveis e os status explícitos.
5. O cenário mobile é vertical e reduz elementos decorativos; não é uma cópia em miniatura da composição desktop.
6. Fidelidade final de proporções, encaixe dos recortes, sombras e tipografia depende de revisão visual no navegador do responsável.

Esses limites permanecem abertos para a revisão visual; não foram declarados aprovados. Não avançar às páginas internas antes da aprovação do responsável.

## Visualização local

```sh
npm run dev -- --hostname 127.0.0.1 --port 3001
```

Abrir `http://127.0.0.1:3001`. A instância usada nos testes foi encerrada após a conferência. A home experimental mantém as seções V1 abaixo do cenário. Para revisão manual, verificar desktop (1440/1024px), tablet (768px), mobile (390/320px), Tab/Enter, disclosure, segmentos, pontos, barras, retorno do navegador e preferência de movimento reduzido.

Branch: `experiment/portfolio-v2`. Nenhum commit, push, merge ou deploy realizado. Próxima ação: revisão visual desta fase e ajustes solicitados; Fase 3 continua aguardando autorização.
