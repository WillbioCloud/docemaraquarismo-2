# Progresso — Doce Mar

## Implementado
- Fundação Vite, React, TypeScript e React Router, com rotas independentes e divisão de código por páginas.
- Home cinematográfica responsiva, com duas imagens geradas, categorias, destaques, universos, conteúdo e rodapé.
- Catálogo demonstrativo centralizado, busca e filtros de categoria sincronizados à URL, ordenação, páginas de produto, categorias e universos.
- Carrinho e favoritos persistentes no navegador, quantidade e remoção; checkout demonstrativo sem cobrança ou dados de cartão.
- Interfaces demonstrativas de login/cadastro, conteúdo, contato e página 404.
- Missão 05 aprovada tecnicamente. Missão 06 em avaliação. A composição A mantém o disco do fundo e quatro peixes independentes com repouso B. Ver [fontes e lista para publicação](ASSETS.md).

## Decisões e limitações
- A comparação comercial está em [AUDIT.md](AUDIT.md). Informações comerciais, marcas e preços são fictícios e identificados como demonstrativos.
- Imagens de produtos são ilustrações CSS provisórias. As imagens geradas são referências visuais, não fotos de estoque real.
- Carrinho é uma página, não drawer; checkout é um formulário simplificado, não seis etapas; login não é autenticação. A rota de marcas ainda não é uma experiência de marcas e algumas rotas são aproximações do catálogo.
- Ainda faltam mega menus, filtros completos, busca por marca dedicada, paginação, galeria, builder, comparador, conteúdo técnico validado, integração backend, foco em modais, dados estruturados completos, metadados dinâmicos completos e testes automatizados.
- A Missão 04 usa as cópias aprovadas, sem GSAP, renderizadores ou processamento de chroma key no cliente. Não há trajetórias de scroll ou deslocamento de repouso.
- Conteúdo e políticas institucionais dependem de confirmação da loja; nenhum pagamento ou pedido real é processado.

## Arquivos principais
`src/data/catalog.ts`, `src/store.tsx`, `src/components/`, `src/pages/`, `src/styles/main.css`, `src/main.tsx`, `ASSETS.md` e `public/images/hero/`.

## Missão 04 · 13/12/2026

[Prévia no Vite](http://127.0.0.1:5173/) · [Build local](http://127.0.0.1:4173/) · [Gravação de tela](media-lab/evidence/hero04/hero-motion.webm)

O usuário aprovou o uso definitivo do fundo atual, inclusive o disco gravado na cena. Essa decisão substitui a sugestão de gerar outro fundo em MEDIA-AUDIT.md. A pequena mudança de pose na emenda de 30 s continua presente.

### Camadas e posição

O componente HeroAquarium em src/components/aquarium preserva o conteúdo React e as ações da Home. AquariumBackground combina picture e vídeo. O gradiente ambiental acrescenta luz discreta, aproveitando partículas e reflexos gravados. Cada FishLayer tem um contêiner absoluto relativo ao Hero, outro para a trajetória futura, outro para repouso e outro para orientação. Só o vídeo se move internamente. A camada de contraste precede o conteúdo. Os elementos decorativos ignoram o ponteiro e ficam ocultos para leitores de tela.

Centros X/Y e largura em porcentagem do Hero, ajustáveis em src/data/aquarium.ts. Fases iniciais diferentes para os ciclos de oito segundos.

| Peixe | Desktop | Tablet | Celular | Orientação e fase |
|---|---|---|---|---|
| Disco principal | 61 / 69 / 18,5 | 73 / 69 / 27 | 52 / 28 / 33 | direita, 0 s |
| Bandeira principal | 74 / 22 / 10,5 | 83 / 22 / 16 | 26 / 20 / 19 | esquerda, 2,25 s |
| Disco secundário | 83 / 71 / 10 | 86 / 84 / 14 | 84 / 76 / 21 | esquerda, 4,6 s |
| Bandeira secundário | 50 / 23 / 6,7 | 48 / 19 / 10 | 57 / 15 / 13 | direita, 6,5 s |

### Carregamento e testes

- A Home entra na renderização inicial para evitar que o rodapé ocupe o espaço do Hero durante a espera. O JS inicial passou de 87,14 para 93,07 kB gzip. Comércio e conteúdo permanecem sob demanda. As duas fontes compartilhadas passaram a ser servidas localmente. As demais seções da Home reutilizam imagens otimizadas. As páginas comerciais e institucionais permanecem sem alterações próprias.
- O poster tem prioridade alta. Conteúdo e links independem da reprodução. Depois do poster chegam os quatro WebP e o fundo. Cada vídeo de peixe é solicitado quando a camada anterior inicia ou falha. Verificação de alpha em um quadro antes de exibir cada peixe. A versão estática prevalece se a decodificação de transparência falhar.
- A política inicial usa imagens até 700 px, com movimento reduzido, economia de dados, 2G, VP9 indisponível, até 4 GB de memória informada ou até quatro processadores lógicos. Esses limites conservadores são uma escolha de implementação, ainda sem calibração em aparelhos físicos. Em telas largas com recursos suficientes o botão de pausa controla as cinco camadas. A retomada respeita a pausa manual.
- Build TypeScript/Vite passou. Playwright em Chrome e Edge validou ações dos dois links, menu mobile, pausa por teclado, volta à Home, pausa fora da tela, continuidade na rolagem parcial, mudança de preferência e simulação de aba oculta. Sem solicitações WebM em modo reduzido, economia de dados, pouca memória ou celular. Bloqueio de autoplay simulado interrompeu a fila após o primeiro vídeo. Sem alpha, apenas o fundo animou. Com o fundo e o disco principal indisponíveis, as outras três camadas reproduziram com as duas imagens substitutas.
- A gravação de 12,16 s em 1440 × 900 mostra o início e os loops dos peixes. As caixas de posição permaneceram iguais, o fundo não reiniciou nos ciclos dos animais. Na captura houve perda de 13 de 309 quadros do fundo e de 3 a 8 quadros por peixe. A captura adiciona custo e não representa uma avaliação final de fluidez.
- Capturas locais não versionadas em [1920 × 1080](media-lab/evidence/hero04/1920.jpg), [1440 × 900](media-lab/evidence/hero04/1440.jpg), [1366 × 768](media-lab/evidence/hero04/1366.jpg), [768 × 1024](media-lab/evidence/hero04/768.jpg) e [390 × 844](media-lab/evidence/hero04/390.jpg). Sem excesso horizontal. Cinco vídeos ativos nas quatro maiores simulações, nenhum na menor. [Falha parcial simulada](media-lab/evidence/hero04/fallback.jpg).
- Não foram testados Safari, iOS, Firefox, aparelhos físicos ou a entrega futura pelo Cloudinary. Não houve envio externo de mídias.

### Desempenho preliminar

[Seis execuções finais do Lighthouse 13.8.0](media-lab/evidence/hero04/lighthouse.json), perfil móvel simulado, Chrome headless e Vite preview em 127.0.0.1:4173. A referência de AUDIT.md é a segunda rodada da Missão 02. A nova medição móvel usa o poster e os quatro WebP, sem transferência de vídeos. Não representa o custo da composição animada.

| Indicador | Missão 02 | Missão 04 |
|---|---:|---:|
| LCP | 20,63 s | 0,76 s de mediana |
| CLS | 0,00002 | 0,0049 de mediana |
| TBT | 63 ms | 203 ms de mediana, entre 34 e 512 ms |
| Transferência | 5.275.097 bytes | 518.220 bytes |
| Requisições | 11 | 12 |
| Performance | 74 | 87 a 100 |
| Acessibilidade / SEO | 98 / 91 | 98 / 91 |

Houve redução de transferência e tempo de pintura, com aumento e variação do bloqueio de CPU a investigar. O carregamento das fontes mudou e a Home entra no pacote inicial, portanto a diferença não pode ser atribuída só aos posters. Em desktop Chrome, 1440 × 900, após as cinco camadas iniciarem, uma amostra local de dez segundos sem gravação perdeu 17 de 1.265 quadros somados (1,34%). O fundo perdeu 2 de 301 e o disco secundário 8 de 244. A ordem de requisições foi fundo, disco principal, bandeira principal, disco secundário e bandeira secundário. Não há dados de campo de INP, medições em aparelhos físicos ou garantias de fluidez em outros dispositivos.

### Próxima decisão

Avaliação de repouso realizada na Missão 05 abaixo.

## Missão 05 · 14/12/2026

[A · somente vídeos](http://127.0.0.1:5173/media-lab/rest.html#A) · [B · oscilação](http://127.0.0.1:5173/media-lab/rest.html#B) · [Gravação de 48,8 s](media-lab/evidence/hero05/AB.webm) · [Home](http://127.0.0.1:5173/)

As duas variantes usam a composição A aprovada. A ferramenta media-lab/rest.html, exclusiva do Vite dev, troca o CSS dentro da mesma página sem reiniciar as mídias. A troca manual pode produzir um pequeno deslocamento ao ativar ou desligar a oscilação. Avaliar os ciclos após a troca. Para reabrir, iniciar o Vite com rtk proxy node node_modules/vite/bin/vite.js dev --host 127.0.0.1 --port 5173.

### Observação e escolha

Antes da intervenção, Chrome 1440 × 900, 63 s contínuos, 792 amostras de tempo e [32 amostras visuais das camadas](media-lab/evidence/hero05/sheet.jpg). Duas emendas do fundo e 7/8/8/8 dos peixes na ordem abaixo. Observação por amostragem, com análise adicional do centro da silhueta alpha > 100 nos 192 quadros de cada WebM. Deriva é a extensão entre mínimos e máximos. Emenda é a diferença absoluta entre último e primeiro quadro. Medidas aproximadas em pixels CSS para essa tela.

| Peixe | Deriva X/Y | Emenda X/Y | Pico externo ±X/Y | Períodos X/Y em s | Fase em s |
|---|---|---|---|---|---|
| Disco principal | 9,30 / 1,76 | 7,08 / 1,00 | 1,2 / 3 | 13,7 / 9,6 | 2,1 |
| Bandeira principal | 3,10 / 0,89 | 2,51 / 0,42 | 2 / 4 | 11,9 / 8,7 | 5,4 |
| Disco secundário | 5,31 / 1,12 | 5,02 / 0,39 | 1 / 2,2 | 15,3 / 11,3 | 8,2 |
| Bandeira secundário | 5,58 / 1,48 | 5,56 / 1,29 | 0,6 / 1,6 | 12,8 / 10,1 | 3,7 |

Recomendo B, aplicada na prévia. Em A as caudas e nadadeiras trabalham, mas os corpos permanecem quase na mesma altura mesmo quando o cardume e a luz mudam. B varia discretamente a altura, sobretudo no bandeira prateado. O bandeira distante recebe menos movimento. Os discos azuis chegam a se tocar visualmente e se sobrepor perto de 12–13 s do fundo, repetindo na segunda volta. O disco gravado também passa atrás do bandeira principal. Mantive a hierarquia dos planos, a iluminação e o enquadramento. A emenda de pose do fundo e os pequenos retornos horizontais internos, especialmente no protagonista, continuam perceptíveis. Deslocamento externo contínuo não corrige esses cortes.

Dados em src/data/aquarium.ts, variáveis no FishLayer de HeroAquarium.tsx e duas translações CSS apenas em .fish-rest de aquarium.css. Amplitudes proporcionais ao tamanho do peixe, limitadas a 125%. Períodos e fases independentes dos vídeos. Sem atualizações React por quadro. Apenas vídeos prontos habilitam a oscilação.

### Validação e desempenho

- Build TypeScript/Vite aprovado. JS inicial 93,31 kB gzip. Capturas A e B em media-lab/evidence/hero05, larguras 1920, 1440, 1366, 768 e 390, alturas 1080, 900, 768, 1024 e 844 respectivamente. Sem excesso horizontal. Nas quatro maiores, B usa duas animações por peixe. Na menor, ambas ficam estáticas.
- Playwright em Chrome e Edge passou em pausa e retomada por teclado, pausa ao sair da tela, visibilidade de aba simulada, movimento reduzido, memória baixa e economia de dados simuladas, menu móvel, links de produtos e sobre, retorno sem duplicação, mídia indisponível, falha de alpha e bloqueio de autoplay. Os tempos CSS permaneceram congelados na pausa manual. Safari, iOS, Firefox e aparelhos físicos não testados.
- [Medições](media-lab/evidence/hero05/bench.json) em Chrome headless local, build preview, 1440 × 900, cinco vídeos ativos, sem gravação. Quatro janelas de 12 s na ordem A/B/B/A, mesma página, A com animação desabilitada. A perdeu 6/3.018 quadros (0,20%) e B 8/3.020 (0,26%). CPU acumulada nos processos do navegador via CDP, 7,94 s em A e 7,53 s em B por cerca de 24 s cada. TaskDuration da página subiu de 132 para 288 ms acumulados. Amostra curta, sem evidência suficiente de ganho de CPU. Não mede uso físico de GPU.
- Investigação preliminar do TBT móvel nos seis relatórios anteriores, sem nova rodada de Lighthouse. Na execução de 34 ms, estilo/layout ocupou 368 ms e avaliação JS 159 ms. Na de 512 ms foram 726 e 325 ms, com tarefa de 338 ms sem atribuição. Na referência de 63 ms da Missão 02 foram 412 e 287 ms. São tempos totais de trabalho, não parcelas aditivas de TBT. O perfil móvel não carregou vídeos. Investigar em traces controlados a renderização inicial da Home, fontes e recálculo de layout antes de atribuir causa ou refatorar.
- Cinco mídias conferidas e build CDN simulado sem vídeos conforme ASSETS.md. Git ignora os 11 vídeos locais do Hero. Nenhum vídeo rastreado. Sem alteração de .gitignore nesta missão.

### Próxima decisão

Aguardar aprovação visual e autorização expressa. Para a Missão 06, reduzir gradualmente --rest-weight de 1 a 0 por peixe conforme o scroll assumir .fish-trajectory. Restaurar o peso ao voltar, mantendo fase, orientação e reprodução independente do fundo. Peso zero testado em laboratório. Sem trajetória, instalação de GSAP, commit, push ou upload nesta etapa.

## Missão 06 · 14/12/2026

[Home](http://127.0.0.1:5173/) · [Laboratório](http://127.0.0.1:5173/media-lab/cinema.html) · [Gravação de 38,72 s e 70 capturas](http://127.0.0.1:5173/media-lab/evidence/hero06/index.html)

O laboratório usa a Home em um iframe local. O controle original guarda a posição selecionada e volta ao repouso B no topo. É possível voltar ao trecho, isolar animais, ativar camadas e testar velocidades. Recolher o painel para ver a composição completa. Evidências ignoradas em media-lab/evidence/hero06. As telas com movimento reduzido ou economia de dados respeitam a política do site.

### Direção de movimento

| Peixe | Intervalo | Saída | Variação de altura desktop / tablet | Escala final desktop |
|---|---|---|---|---|
| Disco principal | 12–61% | direita | sobe 19% / 12% | 106,5% |
| Bandeira principal | 16–71% | esquerda | desce 13% / 10% | 97% |
| Disco secundário | 21–75% | esquerda | desce 13,5% / 4,5% | 95% |
| Bandeira secundário | 10–69% | direita | sobe 8,7% / 5,5% | 88% |

O [protótipo](media-lab/evidence/hero06/test.jpg) mostrou o protagonista passando perto do vermelho. A subida começa cedo para separar os planos. Os bandeiras passam por alturas distintas. A distância considera o centro e a largura real de cada camada. Os tempos incluem uma margem já fora do quadro. No tablet a variação de escala é 60% da aplicada no desktop. Há sobreposições breves, especialmente com o disco gravado. Não há inversão de vídeos ou giro ao retroceder no scroll. O retorno percorre a rota ao contrário mantendo a orientação inicial.

GSAP 3.15.1 e ScrollTrigger carregados sob demanda. Uma timeline com scrub de 0,22 s, contexto de gsap.matchMedia e limpeza restrita ao Hero. Dois eixos com curvas distintas dispensaram MotionPathPlugin. Cada .fish-trajectory neutraliza o repouso em 16 pontos percentuais e suspende suas duas oscilações em peso zero. A reprodução continua independente, sem alterar velocidade nem buscar quadros durante o scroll. A interação manual de pausa interrompe as mídias, restaura a composição estática e conserva o espaço da rolagem. Ao reproduzir, a timeline volta ao progresso do visitante.

Sticky nativo por 72% da altura pequena da janela, limitado a 778 px. A timeline termina após revelar 43% da altura do Hero em conteúdo seguinte. O texto perde opacidade e os controles que desaparecem ficam inertes. O gradiente de leitura recua para liberar a saída à esquerda. A faixa de benefícios surge sobre uma transição de cor até o azul já existente. Em celular prevalecem a composição estática e a rolagem normal, sem sticky. Sem interceptar roda, alterar o catálogo ou adicionar efeitos à grade comercial.

### Medições locais

Chrome headless com Playwright. [Comparação de scroll](media-lab/evidence/hero06/perfFinal.json) entre o build preservado da 05 na porta 4176 e a 06 em 4173, janelas de oito segundos, mesma ida e volta de 78% da altura da janela e cinco vídeos ativos. CPU somada dos processos do navegador em segundos. Heap JS usado ao final em MB decimais. Frequência de callbacks requestAnimationFrame e p95 dos intervalos, sem medição de apresentação física pela GPU.

| Tela / versão | Vídeos perdidos / total | Hz / p95 ms | CPU s | Tarefas ms | Heap MB | Tarefas >50 ms |
|---|---|---|---|---|---|---|
| 1440 / 05 | 16 / 1.006 | 37,09 / 28 | 6,05 | 746 | 4,81 | 0 |
| 1440 / 06 | 35 / 1.007 | 36,32 / 28 | 5,45 | 939 | 4,26 | 0 |
| 768 / 05 | 7 / 1.010 | 37,25 / 30,6 | 6,67 | 1.307 | 4,81 | 0 |
| 768 / 06 | 5 / 1.004 | 37,55 / 27,6 | 4,14 | 749 | 5,41 | 0 |

Na [rodada diagnóstica](media-lab/evidence/hero06/perf.json), desativar a animação CSS em repouso na 06 levou o tempo de tarefas de 548 a 148 ms e o recálculo de estilo de 107 a 0 ms. Após suspender oscilações neutralizadas, o tempo de tarefas durante o scroll desktop passou de 1.029 a 939 ms. Ainda existe custo adicional no desktop e perda de 3,48% contra 1,59%. A variação entre rodadas impede atribuir causalidade ou afirmar ganho de CPU.

[Lighthouse móvel](media-lab/evidence/hero06/metrics.json) em ordem 05/06/06/05. Sem vídeos ou módulo de cinema. LCP da 05 em 816 e 1.116 ms, da 06 em 868 e 913 ms. CLS entre 0,00449 e 0,00524 nas duas. TBT da 05 em 178 e 714 ms, da 06 em 208 e 412,5 ms. Foram 12 requisições em ambas, 518.648 e 518.958 bytes respectivamente. Duas amostras por versão não permitem concluir tendência de TBT. Medidas e capturas anteriores ao último ajuste exclusivo de âncora. Build final com JS inicial 93,55 kB gzip contra 93,31 kB na 05. Módulo opcional de 45,31 kB gzip.

### Validação e limites

Playwright em Chrome e Edge, React StrictMode no desenvolvimento e prévia de produção. Simulações 1920 × 1080, 1440 × 900, 1366 × 768, 768 × 1024 e 390 × 844. Capturas em 0, 10, 25, 50, 75 e 100%, além do retorno ao topo. Em 390 px a referência é a altura do Hero estático. Nos demais, todas as caixas das trajetórias saíram lateralmente até 75% e voltaram às posições originais. Gravação de Chrome 1440 × 900, incluindo repouso, saída, categorias, retorno e rolagem rápida.

Testados roda simulada, PageDown, Home, interrupção, reversão parcial e total, redimensionamento, pausa e retomada pelo teclado, acesso ao catálogo e volta. Mesma instância do fundo sem buscas de tempo no trecho de teste. Corrigida a restauração de #explorar após montagem da área sticky. A faixa de categorias voltou a 85 px do topo nos dois navegadores. Um ScrollTrigger na Home, zero no catálogo e na pausa, um após retorno. Oito animações CSS de repouso ao voltar ao topo. Controles do laboratório validados nos dois navegadores. Chrome também verificou foco dos links, pausa fora de vista e falha de um vídeo com os quatro restantes ativos.

No teste desktop do build final houve 16 URLs distintas na 05 e 17 na 06. Foram 18 e 17 requisições totais respectivamente, incluindo repetições de vídeo. Em celular, movimento reduzido e economia de dados simulados, nenhuma requisição de vídeo ou módulo cinematográfico. A resposta 404 da matriz foi identificada no Chrome como /favicon.ico, fora do escopo do Hero. As cinco mídias carregaram. Firefox, Safari, trackpad e barra de rolagem físicos e aparelhos reais não testados. Sem mudança nos assets ou URLs de publicação. Nenhum upload, commit ou push. Aguardar aprovação visual e técnica antes da Missão 07.
