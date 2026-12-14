# Doce Mar · Auditoria técnica 08.1

14/12/2026 · Windows · main 999a594 · referência local sem alterações de interface

## Decisão de versão

A única branch anunciada por origin foi main, no mesmo hash local. PROGRESS.md termina na 07.1. O código inspecionado preserva a margem de pedras e plantas e o disco gravado. Ainda exibe Ofertas, sem compartilhamento do vídeo com #explorar e .worlds, submenus, sistema geral de entrada, voo de produto, toast ou animação de contador. Esses itens das etapas 07.2–07.5 não puderam ser avaliados. Não presumir regressão nem reconstruir a versão aprovada. Confirmar a referência antes de 08.2.

## Prioridades e critérios de aceite

| Prioridade | Reprodução e evidência | Próximo teste |
|---|---|---|
| Alta · 08.2 | [844 × 390](media-lab/evidence/08/chrome844x390.jpg), toque simulado. O Hero tem mínimo de 680 px. Os CTAs ficam em Y 478–532. Com 175 px de scroll ainda estão abaixo da tela, já inertes. Com 420 px entram em Y 261–315 com opacidade zero. Pausa começa em Y 600. O problema combina sticky, limite por largura em useAquarium.ts e fade em cinema.ts. | Condicionar sticky e fade ao espaço disponível. Confirmar CTAs e pausa visíveis e operáveis antes da saída em paisagem. |
| Alta · 08.3 | src/store.tsx:4 e Layout.tsx:3. Em contexto isolado, dm-cart com JSON inválido é tolerado, mas o JSON válido null quebra Object.values no Header e a página fica vazia. Não há validação de IDs, inteiros positivos, favoritos ou proteção de escrita. | Testar null, arrays, tipos errados, IDs desconhecidos, valores negativos, fracionários e storage indisponível. Preservar itens válidos. |
| Alta · 08.3 | src/main.tsx. Interromper o download de Commerce-*.js em /produtos deixa a rota sem H1 e gera exceção. Suspense só trata a espera. | Exibir erro acessível com nova tentativa e preservar o carrinho. |
| Alta · 08.3 | [Menu e busca](media-lab/evidence/08/chromemenu.jpg) em 390 × 844. Abrir ambos e pressionar Escape mantém os dois painéis. Faltam aria-expanded, controle e restauração de foco. Quatro setas são links simples. | Exclusão mútua, Escape, Tab, retorno de foco, fechar ao navegar e indicar apenas submenus reais. |
| Alta · 08.3 | Commerce.tsx:2,8, Content.tsx:2 e main.tsx. Busca aquario retorna 0 e aquário 1. /marcas/aqua-design retorna os 8 produtos. As duas categorias de ambientes retornam 0. /agua-doce e /agua-salgada usam os mesmos quatro itens. | Normalizar busca, validar slugs e filtrar por dados aprovados. Não inferir compatibilidade. Separar ordenação por desconto do filtro que exclui itens. Rever o filtro fixo de /equipamentos. |
| Alta · 08.3 | Commerce.tsx:6. Checkout sem itens mostra formulário. O navegador aceita oito hífens como CEP. O envio limpa o carrinho local. | Guardar checkout vazio, validar entradas e manter explícita a simulação. Sem pedido, pagamento ou autenticação reais. |
| Média · 08.3 | Lighthouse detectou contraste de 3,4 para 1 nos pequenos textos dos benefícios no desktop, abaixo de 4,5. A opacidade da entrada altera o contraste efetivo. Footer salta para h4. Favoritos sem identificação por item, sem status ao adicionar. Header móvel com controles de 36 px. | Medir durante e após o fade, revisar headings, nomes, foco, alvos e região de status. |
| Alta antes de expor publicamente · 08.3–4 | index.html e main.tsx. Sem noindex, canonical ou Open Graph. Description fixa, título por caminho. Favicon 404, robots inválido, sitemap ausente. /404 responde HTTP 200 no Vite. Produto desconhecido mostra 404 visual, categoria inválida mostra 8 itens e artigo inválido mostra texto genérico. | Impedir indexação demonstrativa, uniformizar ausências e validar HTTP no host real. Não publicar dados comerciais fictícios como reais. |
| Média · 08.4 | README não documenta instalação. Vite aceita qualquer host de desenvolvimento. Sem URL externa, o vídeo ignorado não acompanha um clone. Dois PNGs de 5.126.760 bytes somados continuam usados em páginas internas. | Isolar preview, revisar hosts, testar checkout limpo, plano de CDN, rotas SPA e recursos internos responsivos. |

## Home · Lighthouse 13.8.0

Build local, preview em 127.0.0.1:4173. Cinco execuções frias por perfil, alternadas em Chrome 158 headless. Perfil padrão móvel simulado e preset desktop. Mediana e intervalo mínimo–máximo, sem descartar valores extremos. [Dados brutos locais](media-lab/evidence/08/lh.json).

| Indicador | Móvel | Desktop |
|---|---|---|
| Performance | 97 (77–100) | 88 (83–99) |
| Acessibilidade / SEO | 98 / 91 constantes | 92 / 91 constantes |
| FCP e LCP, mesmos valores registrados | 760 ms (757–823) | 208 ms (206–212) |
| CLS | 0,00523 (0,00449–0,00523) | 0,00719 (0,00719–0,00763) |
| TBT | 184 ms (22–1.117) | 301 ms (99–394) |
| Transferência | 356.610 bytes constantes | 3.482.350 bytes (3.220.206–3.678.958) |
| Requisições / vídeo | 8 / 0 | 10 / 1 |
| Tarefas longas na carga | 4 (3–7) | 2 (1–3) |

LCP e CLS dentro das referências. TBT móvel muito variável, incluindo tarefa de 622 ms sem atribuição na primeira execução. Desktop abaixo da meta de pontuação e acima do TBT desejado. A execução móvel mais lenta não baixou vídeo. Não atribuir o bloqueio inteiro ao GSAP ou ao decodificador. Investigar a montagem inicial, estilos, composição e decodificação em traces repetidos. O oceano de 129.673 bytes chega já na abertura. Avaliar adiamento sem prejudicar a primeira rolagem.

Comparação histórica com AUDIT.md, segunda execução móvel da Missão 02, sem capturas concorrentes. Performance 74, FCP 1,67 s, LCP 20,63 s, CLS 0,00002, TBT 63 ms, 11 requisições e 5.275.097 bytes. A transferência caiu cerca de 93%. A referência era uma amostra única. Na 04 as medianas móveis foram LCP 0,76 s e TBT 203 ms. Na 06 o móvel transferiu 518.958 bytes em 12 pedidos. Não há base para afirmar melhora sustentada de TBT.

Build gzip em kB. JS inicial 93,26 contra 87,14 na 02 e 93,55 na 06. Cinema opcional 45,18, Commerce 3,44, Content 2,11. CSS 6,37 contra 5,63 na 02. Sem INP de campo, RAM total ou utilização física de GPU. O tempo de CPU acumulado dos processos do navegador não é tempo de bloqueio.

## Rolagem, cache e ciclo de vida

[Performance API e Chrome DevTools Protocol](media-lab/evidence/08/profile.json), oito segundos de ida e volta até 78% da altura da janela. Em 1440 × 900, 5 de 239 quadros perdidos, 72,8 callbacks/s, p95 de 13,6 ms, CPU acumulada 5,48 s, tarefas 860 ms e heap JS final 5,51 MB. Em 768 × 1024, 0 de 240, 75 callbacks/s, p95 de 13,5 ms, CPU 3,31 s, tarefas 794 ms e heap 5,48 MB. Sem tarefas longas durante esses percursos. O ensaio preliminar desktop perdeu 20/241 e foi interrompido no teste posterior de navegação porque apontar scrollIntoView ao Hero sticky não equivale a voltar ao topo. O ensaio completo usou scrollTo(0,0). A etapa 07.1 registrou 6/240 e 0/240, amostras curtas sem garantia de melhora. Na recarga os recursos estáticos principais registraram 300 bytes por entrada, compatíveis com revalidação local, sem inferir cache do CDN.

O mesmo elemento pausou fora do Hero, inclusive em #explorar e .worlds. Retomou do tempo anterior. Não há vídeo compartilhado visível nessas duas seções. Não encontramos múltiplos vídeos ativos.

No primeiro ensaio automatizado com referências Playwright de elementos, os contadores após quatro voltas subiram de 779 para 2.724 nós e de 278 para 498 listeners. Uma sonda com referências fracas ainda encontrou quatro vídeos desconectados, todos pausados e com tempo imóvel. Ao eliminar os handles de elemento no controle, cinco retornos via [logo](media-lab/evidence/08/retention.json) e [histórico](media-lab/evidence/08/back.json) estabilizaram em 779 nós e 278 listeners após a primeira volta, com coleta forçada e nova leitura após quatro segundos. Com redução de movimento, 624 e 231. Não há vazamento crescente confirmado no aplicativo. Antes de alterar a desmontagem, repetir com snapshots de retenção sem referências do teste.

## Cobertura funcional e técnica

[Resultados por navegador](media-lab/evidence/08/flow.json). Chrome 158.0.8127.108 e Edge 159.0.4402.55 com toque simulado. Onze tamanhos da Home por navegador, de 360 × 800 a 2560 × 1440, incluindo 2560 × 1080 e 844 × 390. Quatorze rotas adicionais em 390 × 844. Sem excesso horizontal do documento nas amostras. Em 2560 × 1440 o teto de 1080 px deixa uma faixa escura visível enquanto a composição está fixa. Inspecionar a [captura](media-lab/evidence/08/chrome2560x1440.jpg) antes de ajustar. Em 430, 390 e 360 px o modo estático funcionou. Não há justificativa para habilitar vídeo móvel nesta etapa.

Um toque seguido de nove cliques programáticos rápidos entre dois produtos persistiu seis e quatro unidades e um favorito em ambos os navegadores. Sem adições extras. Ausência de feedback animado limita o teste. Sem exceções JS nos fluxos normais testados. A resposta 404 do favicon permanece. Movimento reduzido e economia simulados evitaram vídeo. Bloqueio local da mídia manteve o H1 e removeu o vídeo. Falhas de conexão com CDN real não foram testadas.

### Movimento, código e manutenção

- HeroAquarium, useAquarium e cinema usam cancelamento de importação, limpeza do timeout e do frame, desconexão do IntersectionObserver e reversão de matchMedia. O header remove seu listener. Não encontrei vestígios de FishLayer, animações de repouso, processamento de alpha ou carregamento dos quatro peixes no aplicativo. Preservar o acervo. As ferramentas antigas do Media Lab referenciam camadas históricas fora do build.
- O vídeo pertence ao Hero. Nenhuma outra seção reproduz o mesmo fundo. Existe uma instância, um pedido parcial por execução desktop do Lighthouse, sem necessidade demonstrada de outra arquitetura. O SVG reaproveita o poster. Rolagem controla transformações e opacidade sem buscar frames. A pausa desmonta a timeline e devolve a composição inicial, o que pode mudar o enquadramento no meio do percurso. Conferir com a referência visual.
- CSS usa transições locais de 200–400 ms e fade de vídeo de 550 ms. A entrada de benefícios e o scrub são locais ao Hero. Não há stagger global. O objeto de produto recebe transition apenas em hover, com saída abrupta. A categoria declara transição de background-size sem alteração no hover. A regra de duas colunas de .catalog-grid se repete em 900 e 600 px. O filtro de fundo do header e o filtro do SVG são candidatos a medir antes de qualquer mudança. Sem will-change indiscriminado identificado.
- TypeScript com noUnusedLocals e noUnusedParameters passou. Nenhum export nomeado claramente órfão na triagem. React, roteador, ícones e GSAP estão em uso. Vite, plugin React e TypeScript são ferramentas de build declaradas como dependências. Revisar latest e o posicionamento dos pacotes em 08.4. Contexto único invalida consumidores de carrinho e favoritos juntos. Não há custo por componente confirmado pelo React Profiler.
- npm audit retornou zero vulnerabilidades conhecidas na execução. Revisão de código não identificou segredo evidente, eval ou injeção explícita de HTML no frontend. Parâmetros são exibidos pelo React. A validação de entradas e armazenamento continua insuficiente. Sem avaliação de backend, autenticação real ou pagamentos.
- FFprobe e decodificação integral por FFmpeg sem erro em public/media/hero/background/tank-light.webm, VP9 1600 × 1066, 30 fps, 30 s, 4.328.270 bytes. Único candidato atual ao CDN, sem alpha, configurado por HERO_VIDEO_TANK em vite.config.ts e src/data/aquarium.ts. Poster e recorte ficam locais. Nenhum vídeo rastreado pelo Git. Verificação definitiva de instalação limpa, URL e entrega pertence à etapa 08.4.

### Evidências e limites

Scripts e relatórios locais ignorados em media-lab/evidence/08. Build com rtk npm run build, prévia local em 4173. Ambiente de medição externo em %TEMP%/doce02, Playwright e Lighthouse 13.8.0. Executar separadamente com rtk proxy node seguido de media-lab/evidence/08/ e do script lh.cjs, summarize.cjs, flow.cjs, low.cjs ou profile.cjs. Reexecutar substitui as respectivas evidências. Não há script de testes no package.json. Esta coleta local não substitui a suíte reproduzível da validação final.

Sem Firefox ou WebKit instalados no cache Playwright. Sem Safari, leitores de tela, trackpad e aparelhos físicos. WebKit do Playwright não substitui Safari e iPhone reais. Não foram esgotadas combinações de filtros, falhas de rede, links ou compras. Aguardar autorização antes de modificar código.
