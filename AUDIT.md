# Doce Mar Aquarismo · Missão 02

13/12/2026 · main c38002a · auditoria anterior à inclusão dos vídeos

## Decisão recomendada

Preservar a composição da Home. A prioridade comercial é permitir que alguém encontre uma espécie ou equipamento, confirme a disponibilidade e faça uma pergunta sobre aquele item. Hoje o redesign demonstra uma compra, mas não conclui um pedido. A prioridade técnica antes de ativar vídeos é reduzir o custo das duas imagens de fundo. Ambas chegam já na primeira visita.

[Galeria com cinco tamanhos](audit-02/index.html) · [Painel de abertura das páginas](audit-02/overview.jpg) · [Resultados por rota](audit-02/routes.json) · [Medições](audit-02/metrics.json)

## Escopo e verificações

O diff de origin/main até HEAD estava vazio. A revisão find-bugs foi estendida ao aplicativo existente. Leitura integral de index.html, package.json, src/main.tsx, src/store.tsx, src/components/Layout.tsx, src/components/ProductCard.tsx, src/pages/Home.tsx, src/pages/Commerce.tsx, src/pages/Content.tsx e src/data/catalog.ts. Revisão dirigida de src/styles/main.css, lockfile, imagens e saída compilada. Não há script de testes no manifesto.

- npm ci restaurou 30 pacotes. npm run build passou (TypeScript e Vite 8.4.2). Desenvolvimento em 127.0.0.1:5173 e produção local em 127.0.0.1:4173. Playwright 1.65.1 e Lighthouse 13.8.0 em %TEMP%/doce02, fora do site. Scripts locais matrix.cjs e flow.cjs nessa pasta.
- Playwright abriu 43 URLs por tamanho em Chrome, incluindo os oito produtos, oito caminhos de categoria, três artigos, busca vazia, marca de exemplo e rota desconhecida. 1920 × 1080, 1440 × 900, 1366 × 768, 768 × 1024 e 390 × 844. As 215 navegações retornaram HTTP 200 e renderizaram H1. Nenhuma excedeu a largura do documento. Capturas de página inteira com animações desativadas, por isso a altura do arquivo varia. O JSON contém arquivo, status, excesso horizontal em px, H1, quantidade de cards e verificação de fonte pelo navegador. A revisão visual usou miniaturas e amostras, sem comparação pixel a pixel.
- Chrome 158 e Edge 159 em 390 × 844 reproduziram busca, ordenação, favorito, adição, incremento, recarga e remoção. Persistiram duas unidades e um favorito. A soma duplicou corretamente e a remoção voltou ao vazio. [Chrome](audit-02/chromecart.jpg) · [Edge](audit-02/msedgecart.jpg). Computer Use confirmou no servidor de desenvolvimento que Produtos com seta navega diretamente para /produtos.
- Sem testes em Firefox, Safari ou aparelhos físicos. Não foram validados leitores de tela, cada link externo, pagamento, serviços de terceiros ou infraestrutura de produção. As URLs parametrizadas têm amostragem. Nenhum pedido foi enviado.
- A [Vercel](https://github.com/vercel-labs/agent-skills) publica [vercel-react-best-practices](https://github.com/vercel-labs/agent-skills/blob/main/skills/react-best-practices/SKILL.md) e [web-design-guidelines](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md). A primeira agregaria revisão de carregamento e renderizações no React. A segunda complementaria foco e formulários. Avaliação apenas, sem instalação global ou Superpowers.

## O que vale preservar

A [Home ampla](audit-02/1920-home.jpg) reserva a esquerda escurecida para leitura e a direita para o aquário. O destaque turquesa conecta a palavra principal ao CTA. O fundo escuro, o logotipo e as duas famílias tipográficas dão continuidade às páginas. O catálogo guarda filtros na URL, o estado vazio oferece retorno e o preço fictício é identificado. Há foco visível em controles, redução de movimento em CSS, navegação com links reais e divisão do JavaScript por grupos de páginas.

## Referências e jornadas

O [site original](https://www.docemaraquarismo.com.br/) respondeu 200 no Chrome. A [captura](audit-02/original.jpg) mostra a identidade e os atalhos. A página também apresentou atualização de estoque, pronta entrega, novidades, encomendas, catálogo de espécies, compra online, categorias de organismos, nomes científicos, fichas técnicas, alertas de últimas unidades, quantidades e WhatsApp por item. Não verificamos o fechamento do pedido original. Não importar valores ou disponibilidade da captura como dados atuais. A marca gráfica original difere da marca em CSS do redesign. Confirmar o arquivo oficial antes de publicar.

O [MotionSites](https://motionsites.ai/) respondeu 200. Na [abertura móvel](audit-02/motion.jpg), título compacto em caixa alta, luz concentrada, CTA claro e filtros conduzem à galeria. O navegador encontrou 24 elementos de vídeo e cinco animações no instante observado. Isso não mede decodificação simultânea nem comprova fluidez. Aplicar a separação de planos e a passagem clara do destaque para a exploração. Evitar copiar tipografia, urgência promocional e volume de mídia. Não foram avaliadas transições internas de templates restritos.

| Jornada | Resultado no redesign | Próxima decisão |
|---|---|---|
| Primeiro aquário | O [guia](audit-02/390-blog-primeiro-aquario.jpg) repete o texto dos outros dois artigos. Não encaminha a uma seleção inicial. | Publicar conteúdo revisado e ligar etapas aos itens pertinentes. |
| Água doce | [Página própria](audit-02/768-agua-doce.jpg), seleção fixa e CTA genérico. | Definir compatibilidade com a loja. |
| Marinho | [Fundo distinto](audit-02/768-agua-salgada.jpg), mesmos quatro cards e destino. | Preservar o ambiente ao entrar no catálogo e diferenciar espécies e equipamentos. |
| Equipamentos | A rota contém dois itens. Iluminação e filtragem estão separadas. | Oferecer atalhos de subcategoria e busca tolerante a acentos. |
| Comparação | Favoritos ajudam a guardar itens. Faltam especificações comparáveis e comparação lado a lado. | Priorizar fichas antes do comparador. |
| Carrinho | Edição local funciona. Entrega, pagamento, estoque e envio do pedido são demonstrações. | Definir o canal de pedido e a validação de estoque. |
| Empresa | [Sobre](audit-02/390-sobre.jpg) existe, com texto ilustrativo. | Obter conteúdo institucional aprovado. |
| Atendimento | [Contato](audit-02/390-contato.jpg) remete a Sobre e não oferece canal. | Validar contato oficial e incluir contexto do produto. |

**Navegação proposta.** Substituir Ofertas por Sobre nós quando houver conteúdo validado. Manter /ofertas, selo e filtro promocional em Produtos e exibir na Home apenas promoções verificadas. Até lá, um atalho de contato funcional tem mais utilidade que destacar o texto provisório.

## Prioridades e evidências

P0 significa impeditivo para venda real. P1 indica alta prioridade, P2 média e P3 refinamento. Os caminhos abaixo são relativos a src, salvo indicação.

| Nível e natureza | Evidência e localização | Recomendação verificável |
|---|---|---|
| P0 · integração ausente | data/catalog.ts:3–13, pages/Commerce.tsx:6, pages/Content.tsx:7–8. Oito itens fictícios, conta simulada e checkout que limpa o estado local. Sem pedido ou canal operacional. | Manter modo demo até validar catálogo, atendimento e confirmação de pedido. Nunca limpar uma venda real antes da confirmação. |
| P1 · falha | components/Layout.tsx:3. Abrir menu e pesquisa juntos sobrepõe os painéis. Enviar a busca deixa o menu aberto nos dois navegadores. [Evidência](audit-02/chromemenu.jpg). | Usar um estado exclusivo, fechar na navegação e com Escape, devolver foco e atualizar aria-expanded e o nome Abrir/Fechar. |
| P1 · busca | pages/Commerce.tsx:2. A busca por aquario retorna zero apesar de Aquário no catálogo. O filtro usa apenas minúsculas. | Normalizar acentos e espaços. Testar equivalência entre aquário e aquario. Usar replace durante digitação para não empilhar histórico por letra. |
| P1 · taxonomia | pages/Content.tsx:2, pages/Commerce.tsx:2,8 e main.tsx:4. /categorias/agua-doce e /categorias/agua-salgada dão zero. Os cards normais vão para rotas diferentes. /marcas/aqua-design mostra todos os oito itens, pois o slug é ignorado. | Usar IDs estáveis e rotas canônicas. Redirecionar ambientes e filtrar a marca ou retirar a rota incompleta. |
| P1 · desempenho | pages/Home.tsx:3–9, data/catalog.ts:2 e styles/main.css. Dois PNGs somam 5.126.760 bytes. O oceano abaixo da dobra compete com o poster. | Medir variantes responsivas AVIF/WebP, priorizar só o poster e adiar fundos secundários. Repetir Lighthouse antes de ativar vídeo. |
| P1 · resiliência | store.tsx:4 e main.tsx:4. JSON inválido tem fallback, mas valores válidos com formato errado não são validados. Gravações sem tratamento e ausência de limite de erro para chunks. Risco identificado por leitura. | Validar IDs, tipos e quantidades, tolerar storage indisponível e testar recuperação de falha de importação. |
| P2 · filtros | pages/Commerce.tsx:2. Checkboxes são exclusivos. Em /equipamentos a categoria padrão retorna ao tentar desmarcar. Outra categoria pode contradizer o título. Maiores descontos reduz oito resultados a dois. | Distinguir ordenação e filtro, usar seleção simples explícita ou permitir múltiplas categorias e sincronizar título e URL. |
| P2 · rotas | pages/Commerce.tsx:3,8–9, pages/Content.tsx:6. Produto inexistente usa 404 visual, categoria desconhecida exibe catálogo e artigo desconhecido exibe texto genérico. /404 responde 200 no preview. | Uniformizar estado ausente e validar HTTP no servidor definitivo. |
| P2 · finalização | pages/Commerce.tsx:6. /checkout abre sem itens, não resume a seleção e o padrão do CEP admite apenas hífens como entrada de oito caracteres. | Bloquear carrinho vazio, exibir resumo e validar oito dígitos com hífen opcional na posição correta. |
| P2 · acessibilidade | components/Layout.tsx:3–4, ProductCard.tsx:3 e pages/Home.tsx. Setas sugerem dropdown inexistente. O menu aberto se anuncia como Abrir. Falta main na Home, catálogo e ambientes. Lighthouse sinaliza hierarquia de títulos e nome acessível divergente. | Corrigir semântica, retirar setas sem submenu, identificar cada favorito, anunciar inclusão com região de status e validar teclado e leitor de tela. |
| P2 · SEO | index.html da raiz e main.tsx:4. Descrição única, título derivado do caminho, sem canonical, metadados sociais ou dados estruturados. Favicon 404 e robots.txt inválido no preview. | Configurar metadados por entidade, ícone, sitemap e robots no deploy. Nunca indexar ofertas fictícias como reais. |
| P2 · manutenção | main.tsx:3, store.tsx:4, pages/Home.tsx:5,9 e Content.tsx:4–5. Imports lazy repetidos em três grupos, artigos e regra de links duplicados, arquivos comprimidos em linhas longas. Contexto único atualiza consumidores de favoritos ao mudar carrinho. | Extrair dados e função de rota, formatar em mudança separada e medir com Profiler antes de dividir contextos. Não há medição de custo de render individual. |
| P3 · acabamento | Home.tsx:3–10, components/ProductCard.tsx:2 e styles/main.css. Contador 01 / 04 sem sequência, promessas abstratas e objetos CSS repetidos. | Remover sinais sem função, usar benefícios confirmados e fotografias aprovadas. |

## Leitura visual

Na avaliação design-taste-frontend, a [Home 1440](audit-02/1440-home.jpg) e a [1366](audit-02/1366-home.jpg) priorizam o CTA e preservam espaço para o aquário. O limite mínimo de 680 px pede cuidado em telas baixas. Em [390](audit-02/390-home.jpg) o recorte desloca o foco para a vegetação e a segunda ação quebra para outra linha. Em [768](audit-02/768-produtos.jpg) a navegação recolhe e os filtros ainda ocupam coluna. No [celular](audit-02/390-produtos.jpg) a faixa horizontal esconde parte das opções. Indicar continuação e filtros ativos. O rodapé agrupa bem os destinos, mas notas de 9 px e links de 12 px merecem revisão. O gradiente protege a esquerda, enquanto a foto sob o texto de Sobre exige medir contraste nos frames mais claros.

O diagnóstico unslop é de refinamento localizado. A mesma dupla de imagens ilustra [categorias](audit-02/1440-categorias.jpg), artigos e ambientes. Substrato parece alimento e termostato parece luminária. A [ficha](audit-02/390-produtos-termostato-aqua.jpg) repete a descrição e reserva grande área à ilustração. A seção chamada newsletter leva ao blog. A direção proposta é manter o fundo profundo, reservar o turquesa às ações e à hierarquia, dar escala real aos produtos, substituir frases genéricas por orientação útil e fazer cada transição apontar para a próxima ação.

## Desempenho antes dos vídeos

Home de produção local, Chrome headless no Windows, Lighthouse 13.8.0 com perfil móvel simulado padrão, cache reiniciado. Executar novamente após build e preview com lighthouse http://127.0.0.1:4173/ --chrome-flags="--headless" --only-categories=performance,accessibility,seo --no-enable-error-reporting. Parâmetros numéricos no JSON. Repetir ao menos três vezes sem capturas concorrentes e comparar medianas na próxima etapa de otimização.

| Execução | Performance | Acessibilidade | SEO | FCP | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| Durante capturas | 52 | 98 | 91 | 1,7 s | 20,7 s | 0,300 | 211 ms |
| Depois das capturas | 74 | 98 | 91 | 1,67 s | 20,63 s | 0,00002 | 63 ms |

Na primeira execução o rodapé se deslocou. O fallback curto do Suspense é uma hipótese a validar reservando altura. Na segunda o pequeno deslocamento foi no logo. O LCP alto persistiu. Lighthouse contou 11 requisições e 5.275.097 bytes na segunda execução, incluindo fontes externas. O build gerou 304,21 kB de JS (97,45 kB gzip somando chunks), dos quais 273,21 kB no arquivo principal (87,14 gzip). CSS 21,44 kB (5,63 gzip). Home e ProductCard somam 13,46 kB de JS antes de compressão.

Sem limitação de rede, contexto novo de 390 × 844, leitura após três segundos, Chrome/Edge respectivamente registraram load em 282/348 ms, LCP observado em 976/1072 ms, nove entradas contando navegação e heap JS aproximado de 3,48/3,13 MB. O evento load antecede a pintura final. Essa amostra não mede RAM total, GPU, vazamentos ou INP de campo. As condições diferem das do Lighthouse.

## Limites da revisão funcional

Entradas revisadas por find-bugs incluem query, slugs, formulários, botões e localStorage. Saídas JSX textuais, sem HTML bruto identificado. Na aplicação lida não há consultas SQL, comandos, templates executáveis, operações autenticadas, chaves, criptografia ou API de pedidos. Injeção, XSS, autorização/IDOR, CSRF, fixação de sessão e exposição de segredos não tiveram achados confirmados nesses caminhos. Não há backend para validar autenticação, expiração, limitação de taxa ou concorrência de estoque. Fontes consultam Google. Riscos de lógica incluem quantidades sem teto, estado antigo, gravações concorrentes entre abas e ausência de validação de formato. Sem teste de carga ou auditoria de dependências. Nenhum formulário real foi submetido.

## Plano técnico do Hero, sem implementação

1. Manter Header e Logo em Layout, links, headline, descrição, âncora #explorar e CTA de Home. Extrair somente a seção .hero para HeroAquarium. Manter .hero-bg com poster estático. Em data/catalog.ts substituir futuramente os caminhos locais desativados por configuração de mídia validada. Não montar fontes até aprovação.
2. Inserir em sequência .hero-video para o fundo, camada ambiental, quatro elementos independentes e .hero-shade antes de .hero-content. Usar IDs discus-primary, discus-secondary, angelfish-primary e angelfish-secondary. Configurar fonte Cloudinary, posição, escala, profundidade, orientação, amplitude, velocidade, saída e ajustes por largura. Preservar a seção Dois mundos já existente.
3. Em styles/main.css revisar limites de altura, object-position, recorte móvel, gradiente, z-index e hero-in. Tornar planos decorativos inertes a ponteiro e acessibilidade. Reservar zona de leitura. Não aplicar transform GSAP no mesmo elemento que recebe translateY de .hero-content. Usar contêiner externo para trajetória e interno para repouso, com a mídia proporcional.
4. Só após aprovações, reduzir repouso quando iniciar scroll e controlar a saída com timeline reversível. Sincronizar currentTime apenas dos peixes após metadados. Medir busca e quadros perdidos. Não interromper fundo por causa do scroll. Evitar capturar a roda, remover foco de ações invisíveis e oferecer pausa.
5. No efeito do componente usar gsap.context com ref local e matchMedia. Na desmontagem reverter contexto e consultas, remover listeners, desconectar observers, cancelar callbacks de frame, pausar vídeos e liberar fontes próprias. Testar montagem dupla em StrictMode, ida ao catálogo e retorno sem triggers duplicados. Não destruir triggers de outras páginas.
6. Para movimento reduzido, economia de dados ou falha, iniciar pelo poster e carregar sob demanda. Ocultar vídeo via CSS não impede tráfego. Reduzir peixes conforme medições, pausar fora de vista e conservar conteúdo interativo mesmo com Cloudinary indisponível.

## Ordem de execução sujeita a aprovação

Primeiro validar com a loja o canal de pedido e os dados autorizados. Planejar correções de navegação, busca e peso das imagens em escopo aprovado separado. Na Missão 03, apenas após autorização, validar as cinco mídias. Depois avaliar composição, repouso e scroll em entregas independentes. Repetir a matriz visual, fluxos de compra e baseline a cada mudança relevante. Nenhuma correção ou integração foi aplicada nesta auditoria.
