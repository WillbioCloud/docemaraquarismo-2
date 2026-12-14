# Doce Mar · Auditoria das mídias
13/12/2026 · Missão 03 · candidatos para avaliação individual

[Abrir Media Lab](http://127.0.0.1:5184/) · [Três voltas sem áudio](http://127.0.0.1:5184/loop3.mp4) · [Comparativo inicial](media-lab/evidence/comparison.jpg) · [Prova conjunta inicial](media-lab/evidence/chromeall.jpg)

## Missão 03.1 · revisão para aprovação visual

**Recomendação de compressão** — tank-light.webm em desktop. A versão anterior de 11,13 MB continua intacta. O arquivo leve atende ao peso proposto com alguma perda de textura em folhas e escamas. O loop continua pendente. Para manter quatro saídas controláveis e fundo contínuo, recomendo encomendar uma nova tomada no Google Flow sem o disco grande, com câmera e iluminação estáveis, plantas discretas e cardume pequeno fora da zona de leitura. A decisão é do usuário. Nenhuma geração, remoção de peixe ou publicação foi feita.

### Aquário · 30 segundos, 30 fps, sem áudio

| Arquivo | Raster codificado | Qualidade / taxa solicitada | MB | SSIM |
|---|---|---|---:|---:|
| aquarium.webm anterior | 1440 × 960 | VP9 CRF 32 | 11,125 | 0,9911 |
| tank-1920.webm | 1920 × 1280 | VP9 36 / 1600k | 7,829 | 0,9799 |
| tank-1600.webm | 1600 × 1066 | VP9 37 / 1250k | 6,154 | 0,9758 |
| **tank-light.webm** | **1600 × 1066** | **VP9 39 / 900k** | **4,328** | **0,9771** |
| tank-1280.webm | 1280 × 854 | VP9 35 / 1050k | 5,133 | 0,9717 |
| tank-900.webm | 900 × 600 | VP9 39 / 620k | 2,973 | 0,9551 |
| tank-1280.mp4 | 1280 × 854 | H.264 CRF 25 veryfast faststart | 6,126 | 0,9819 |

FFmpeg reduziu os 60 fps sem alterar a velocidade, com Lanczos e setdar=3/2. Para larguras que exigem arredondamento a altura é par e o aspecto de exibição permanece 3:2. O navegador pode mostrar 1600 × 1067 ou 1281 × 854. VP9 leve usa good, cpu-used 5 e GOP 120. Os demais VP9 novos usam realtime, cpu-used 6 e GOP 90. Taxa solicitada não é tamanho garantido. SSIM de FFmpeg compara um quadro por segundo com a fonte, ambos normalizados a 1280 × 854. A métrica não mede fluidez nem detalhe em resolução nativa.

[Amostras de textura](media-lab/evidence/quality.jpg) em ordem de leitura — leve, 1920, 1600, 1280, 900, MP4 1280, WebM anterior, MP4 anterior e original. O 900 perde mais definição. Em 16:9 o preenchimento corta altura, removendo boa parte das faixas incorporadas. Em 390:844 a simulação usa cover com posição horizontal 74% e ampliação 1,2× para esconder as faixas. O disco do fundo sai parcialmente pela direita. Para telas altas prefiro poster ou tomada vertical dedicada ao uso irrestrito de vídeo. O corte de exibição não altera o arquivo.

### Continuidade

Pesquisa sobre 900 quadros a 30 fps em luminância 192 × 128, pares separados por ao menos oito segundos, triagem por distância quadrática em grade e inspeção de extremos e movimento. Fluxo óptico Farnebäck na região central/direita em intervalos de quatro quadros antes e depois da junção. Velocidades em pixels por intervalo, direção medida pelo cosseno dos campos. Perto de zero movimento a direção é pouco informativa. Os números de 60 fps da seção histórica usam outra amostragem.

| Prévia com três voltas | Quadros inclusivos | Diferença média de luminância | Velocidade final → inicial | Cosseno |
|---|---|---:|---|---:|
| [Integral](http://127.0.0.1:5184/loop3.mp4) | 0–899 | 2,328 | 0,023 → 0,113 | −0,185 |
| [1,53–9,97 s](http://127.0.0.1:5184/triple-46-299.mp4) | 46–298 | 4,515 | 0,546 → 0,817 | 0,083 |
| [9,97–19,97 s](http://127.0.0.1:5184/triple-299-599.mp4) | 299–598 | 3,912 | 0,689 → 0,228 | 0,187 |

[Extremos](media-lab/evidence/cuts.jpg) · [Teste de mistura a 50%](media-lab/evidence/blend.jpg). As plantas e o tronco dão referência estável, mas os raios oscilam, o cardume muda de lugar e a cabeça do disco desloca-se. A mistura intermediária sobrepõe detalhes da face e dos peixes pequenos. Descartei a dissolução geral e os cortes internos. Os testes não demonstraram emenda invisível. Conservar a sequência integral até decisão sobre uma nova fonte. As prévias internas são MP4 de inspeção de 25,3 e 30 s, não candidatas a publicação.

### Recortes fixos e transparência

Para cada peixe, união de todos os pixels com alpha acima de zero nos 192 quadros aprovados de 768 × 432. Todos os intervalos abaixo são inclusivos. Mantive toda a altura e acrescentei 16 px transparentes acima e abaixo antes de reduzir. Margens não recuperam filamentos já truncados na gravação. Escala Lanczos uniforme, VP9 yuva420p, GOP 12, 24 fps, 8 s, sem áudio. A posição no Lab compensa a origem do recorte.

| Candidato em media-lab/private | X e Y encontrados | Corte X | Saída e CRF | MB anterior → novo | WebP bytes |
|---|---|---|---|---|---:|
| mini-discus-primary.webm | 94–617 e 15–426 | 76–635 | 420 × 348, 29 | 1,815 → 1,238 | 47764 |
| mini-discus-secondary.webm | 124–616 e 0–431 | 106–633 | 330 × 290, 32 | 1,735 → 0,714 | 41942 |
| mini-angelfish-primary.webm | 118–580 e 14–431 | 102–597 | 372 × 348, 30 | 1,765 → 0,976 | 48740 |
| mini-angelfish-secondary.webm | 81–568 e 0–431 | 60–587 | 264 × 232, 31 | 1,839 → 0,412 | 22426 |

O conjunto cai de 7,154 para 3,341 MB. O protagonista mantém a maior resolução e menor CRF. No ensaio desktop de 1104 px úteis os recortes ocupam aproximadamente 346, 228, 228 e 159 px de largura. Para telas maiores ou densas comparar o disco anterior em escala real antes da escolha. [Pares compacto/anterior](media-lab/evidence/pairs.jpg) no aquário, preto, branco e azul escuro. No quadro 96 as silhuetas se mantêm, com suavização de detalhes finos e cauda do bandeira secundário menos definida no preto.

FFmpeg/libvpx decodificou os 768 quadros compactos. Todos têm áreas opacas e semitransparentes. Menores margens até alpha >16 na ordem da tabela foram 14, 10, 11 e 8 px. No Chrome e Edge, amostra do quadro 96 em superfície 420 × 348, alpha de canto 0/1/0/1 e central 255/239/253/229. Os quatro WebP transparentes do primeiro quadro abriram nos dois navegadores. Firefox não encontrado nas instalações locais nem no cache Playwright. Safari e iOS não testados. Usar os WebP caso a transparência real falhe e o poster quando o dispositivo não suportar o custo. Não executar chroma key no cliente.

### Composições e orçamento novo

- A com quatro camadas — [desktop](media-lab/evidence/chrome1four.jpg) e [celular](media-lab/evidence/chrome2four.jpg). Os dois discos azuis competem no centro e podem se cruzar. O disco gravado não pode sair sob controle do scroll.
- B com três camadas — [desktop](media-lab/evidence/chrome1three.jpg) e [celular](media-lab/evidence/chrome2three.jpg). Desativa o disco azul independente e conserva o vermelho e os dois bandeiras. Menos competição, mas a posição do protagonista fica vinculada ao vídeo. Prefiro B para esta fonte se for aceitável perder o controle do protagonista. É possível escolher outra combinação pelos seletores individuais.
- Candidatos a upload **apenas após aprovação** — tank-light.webm mais os quatro mini-*.webm acima para A (7,670 MB), ou sem mini-discus-primary.webm para B (6,431 MB). Alternativas exclusivas tank-1280.mp4 para H.264 e tank-900.webm para conexão limitada se o enquadramento for aceito. Com o 900 e B são 5,075 MB. Não somar versões alternativas ao download. Os quatro fallbacks mini-*.webp somam 160.872 bytes e ficam locais na área de testes até a seleção. Os anteriores continuam versionáveis em public/media/hero/fallbacks.
- Priorizar poster e interface, depois uma fonte de fundo e só então camadas independentes. Não houve medição nova de LCP ou CLS no site. Versões, arquivos de análise e prévias permanecem fora do site em media-lab/private. A pasta e as evidências estão ignoradas pelo Git. Servidor local atualizado na porta 5184. O restante do documento registra a Missão 03 anterior.

## Parecer

Os quatro peixes funcionam como camadas transparentes nos dois navegadores testados. A cena de fundo já inclui um quinto peixe grande. A troca de posição desse disco na emenda é o maior risco para a ilusão de continuidade. Não aprovar automaticamente o loop nem pressupor que o protagonista desapareça da cena quando as quatro camadas saírem. O aquário é 3:2 com faixas escuras incorporadas, enquanto o poster atual é mais largo. Comparar o enquadramento antes da troca de poster para vídeo.

## Origens, rede e FFprobe

Links diretos para os cinco originais, sem transformações. Valores decimais. TTFB de uma requisição GET por URL, em segundos, com curl no Windows. Não é tempo de download nem garantia de latência.

| ID e original | Dimensões | FPS | s | Mbit/s total | Bytes originais | TTFB | Bytes preparados | HTTP / Range |
|---|---|---:|---:|---:|---:|---:|---:|---|
| 0 [Aquário](https://res.cloudinary.com/dxplpg36m/video/upload/v1797200945/docemaraquarismo_vfjcfn.webm) | 3072 × 2048 · 3:2 | 60 | 30,024 | 9.322 | 34984336 | 1.052 | 11125202 | 200 / 206 |
| 1 [Discus principal](https://res.cloudinary.com/dxplpg36m/video/upload/v1797198939/discus-primary_sqlb0b.webm) | 1920 × 1080 · 16:9 | 24 | 8,008 | 7.456 | 7463630 | 0.73 | 1815053 | 200 / 206 |
| 2 [Discus secundário](https://res.cloudinary.com/dxplpg36m/video/upload/v1797198937/discus-secondary_a78jnj.webm) | 1920 × 1080 · 16:9 | 24 | 8,008 | 7.664 | 7671242 | 0.425 | 1734768 | 200 / 206 |
| 3 [Bandeira principal](https://res.cloudinary.com/dxplpg36m/video/upload/v1797198927/angelfish-primary_hngsbc.webm) | 1920 × 1080 · 16:9 | 24 | 8,008 | 7.025 | 7031811 | 0.437 | 1765331 | 200 / 206 |
| 4 [Bandeira secundário](https://res.cloudinary.com/dxplpg36m/video/upload/v1797198930/angelfish-secondary_rl8muh.webm) | 1920 × 1080 · 16:9 | 24 | 8,008 | 4.726 | 4730461 | 0.427 | 1839009 | 200 / 206 |

Resultados comuns verificados nos cinco arquivos com FFprobe e FFmpeg 9.1. WebM VP9 perfil 0, yuv420p, uma faixa Opus em cada original. libvpx-vp9 devolveu yuv420p sem plano alpha. Os quatro fundos verdes são pixels do vídeo. O servidor retornou video/webm;codecs=vp9, Access-Control-Allow-Origin *, Cache-Control public, no-transform, immutable, max-age=2592000 e Content-Range bytes 0-99 com o total correto para cada pedido parcial. Todos os derivados são mudos.

## Fundo

[30 amostras temporais](media-lab/evidence/bg.jpg) · [Extremos originais](media-lab/evidence/ends.jpg) · [Duas emendas ampliadas](media-lab/evidence/seams.jpg) · [Variação perto de 17,7 s](media-lab/evidence/jump.jpg)

O original tem 1.800 quadros de vídeo em 30 s, aproximadamente o dobro da duração prevista. A análise numérica percorreu todos os quadros e a visual usou amostragem distribuída e sequências próximas às mudanças. Não houve avaliação humana ininterrupta de 90 s. Câmera aparentemente fixa, tronco e plantas estáveis nas amostras, folhas com pouca excursão e raios de luz oscilantes. O cardume se concentra e se dispersa junto ao tronco. O disco azul atravessa a área central e vira, ficando bastante estreito de perfil. A variação do brilho e a mudança do cardume merecem atenção. Não atribuo defeito de geração a toda variação.

Média da diferença absoluta de luminância em 240 × 160, escala 0–255. Mediana entre quadros adjacentes 0,173. Último para primeiro 2,582, cerca de 14,9 vezes maior. Pico interno 5,13 no quadro 1059 para 1060. Nos extremos a variação cai a cerca de 0,01 e a posição da cabeça muda no reinício. A troca de pose aparece nas duas junções da prévia. Não encurtei para 15 s nem inverti o movimento. Testaria uma seleção de extremos com posição e velocidade equivalentes e, apenas se necessário, mistura localizada da água. Dissolução geral pode duplicar peixe e filamentos. Se o disco tiver de sair com as demais camadas, será preciso um fundo aprovado sem esse protagonista.

Derivados em public/media/hero/background, 1440 × 960, 30 fps, 30 s, Lanczos, GOP 60. aquarium.webm VP9 CRF 32, b:v 0, cpu-used 5, 2,967 Mbit/s. aquarium.mp4 H.264 CRF 21 veryfast faststart yuv420p, 3,445 Mbit/s e 12.918.551 bytes. A prévia loop3.mp4 repete três vezes o MP4 por cópia de streams e dura 90 s. Os originais foram preservados. Comparar a redução de detalhe e fluidez com o 60 fps no Lab antes de escolher.

## Chroma key offline

Primeira prova em 960 × 540, CRF 26. A máscara mostrou transparência no interior do disco azul e resíduos laterais no segundo bandeira. A revisão priorizou opacidade no corpo e menor custo. A entrega é VP9 alpha 768 × 432, 24 fps, 192 quadros, 8 s, GOP 12, CRF 32, b:v 0, cpu-used 5, auto-alt-ref 0. A taxa em bit/s coincide com o número de bytes na tabela porque a duração é 8 s. Nomes em public/media/hero/fish e WebP do primeiro quadro em fallbacks, qualidade 90.

| ID e arquivo | Verde RGB | Similaridade / suavidade inicial → final | Centro X inicial → final | Área alpha >100 em pixels mín.–máx. | WebP bytes |
|---|---|---|---|---|---:|
| 1 discus-primary | #17BD21 | 0,085/0,26 → 0,074/0,174 | 350 → 365 | 122237–127504 | 72804 |
| 2 discus-secondary | #0FC51F | 0,073/0,29 → 0,073/0,29 | 355 → 374 | 110974–113511 | 85628 |
| 3 angelfish-primary | #0CBE1B | 0,064/0,22 → 0,070/0,265 | 349 → 357 | 80267–83521 | 73930 |
| 4 angelfish-secondary | #12C131 | 0,060/0,245 → 0,104/0,216 | 340 → 371 | 59156–60904 | 69374 |

Cadeia FFmpeg após a leitura do original, substituindo COR, S e B pelos parâmetros finais em notação decimal com ponto.

```
scale=768:432:flags=lanczos,format=rgba,colorkey=0xCOR:S:B,despill=green:mix=0.35:expand=0.025,crop=576:432:80:0,pad=768:432:80:0:color=black@0,format=yuva420p
```

Fundo verde relativamente uniforme nos quatro, com mistura nas bordas. A faixa lateral excluída fica fora do corpo nas amostras. O alpha original não existia, portanto semitransparência é uma estimativa. Foram decodificados todos os 768 quadros dos derivados com libvpx-vp9 para RGBA. Nos quatro a faixa externa de 40 px nos dois lados ficou com alpha máximo zero. Não é prova de ausência de cintilação ou halo em todo o contorno.

- [Disco azul](media-lab/evidence/original-1.jpg) — escamas turquesa com linhas avermelhadas, formato circular consistente e cauda abrindo e fechando. O corpo ficou mais opaco. A cauda clara também ficou mais sólida e o azul menos esverdeado. Verificar fidelidade na escala final.
- [Disco vermelho](media-lab/evidence/original-2.jpg) — desenho branco e vermelho estável nas amostras, cauda escura translúcida e filamentos inferiores próximos à margem. A cauda perde contraste sobre preto.
- [Bandeira prateado](media-lab/evidence/original-3.jpg) — faixas verticais e nadadeiras altas, movimento curto. O extremo inferior alcança a última linha nos quadros 0 e 96. Há risco de ponta truncada já no enquadramento original. Conferir em tamanho grande.
- [Bandeira dourado](media-lab/evidence/original-4.jpg) — menor e mais translúcido, maior deriva horizontal. A cauda e os fios finos são mais sensíveis à compressão. A remoção do verde aqueceu regiões claras. Conferir especialmente no branco.

Todos olham para a direita, com pequena deriva, sem fuga completa nem mudança grosseira de anatomia nas amostras. Não assumir loops de repouso perfeitos. A posição final difere da inicial. O laboratório não adiciona movimento. A prancha agrupa quadros nominais 0, 96 e 188, quatro peixes por grupo, em preto, branco, azul escuro e aquário MP4 derivado do original. Os links individuais acima usam o aquário original 60 fps. Não observei grandes placas verdes remanescentes. As amostras não permitem certificar todas as escamas e bordas em movimento.

## Compatibilidade

Playwright local em Chrome 158 e Edge 159. Reprodução simultânea do fundo e das quatro camadas confirmada por avanço do tempo. Nos dois, no quadro nominal 96, alpha do canto 0 para todos e alpha central 255, 254, 255 e 221 respectivamente. Pixels com alpha entre 9 e 246 foram 4054, 20922, 16552 e 27793. Canvas foi usado apenas para ler pixels no teste. Os originais verdes e o MP4 não são fontes transparentes. Chrome também abriu os quatro fallbacks sobre o vídeo original.

Não testados Safari, Firefox, iOS e Android reais. Antes da integração validar decodificação com amostra de transparência, não apenas canPlayType. Se falhar usar os WebP estáticos, ou apenas poster. HEVC alpha exige fluxo compatível e teste em aparelhos Apple, não foi produzido. Sequência WebP exigiria até 768 imagens e controle de cache e memória, sem justificativa até testar busca por tempo. Para o fundo escolher uma única variante WebM ou MP4 conforme suporte. Não baixar ambas.

## Imagens e orçamento

[Poster](media-lab/evidence/6.jpg) · [Oceano](media-lab/evidence/7.jpg) · cada comparação mostra PNG, WebP e AVIF em sequência. Originais preservados em public/images/hero. Conversão FFmpeg Lanczos, WebP qualidade 86 compressão 6 e AVIF libaom-av1 CRF 30 cpu-used 6 yuv420p. Em escala reduzida preservam composição, raios e cores sem perda grosseira observada. Conferir texturas do coral e sombras ampliadas. Larguras de arquivo não substituem um recorte vertical específico para telas altas.

| Imagem | PNG bytes | 720 WebP / AVIF | 1024 WebP / AVIF | 1376 WebP / AVIF |
|---|---:|---:|---:|---:|
| aquarium-poster | 2414803 | 62972 / 32175 | 109410 / 53073 | 172528 / 78893 |
| ocean | 2711957 | 94360 / 50475 | 164550 / 85175 | 255684 / 129403 |

1. Antes da primeira pintura, um poster responsivo local de public/media/hero/posters, preferindo AVIF com WebP alternativo. Reservar até 200 kB móvel e 350 kB desktop, idealmente 80 kB. Nenhum vídeo obrigatório.
2. Entregar HTML, CSS e JS da interface sem aguardar mídia. Meta inicial de até 150 kB comprimidos para código e até 100 kB para fontes. Reservar dimensões e adiar ocean. LCP móvel ≤2,5 s e CLS <0,1 são metas futuras, não medições desta etapa.
3. Após conteúdo utilizável carregar somente um fundo de até 13 MB se houver condições de rede e movimento. Em economia de dados ou movimento reduzido manter poster. Pausar fora da área visível.
4. Adicionar gradualmente um peixe por vez, até 2 MB cada. As quatro camadas somam 7.154.161 bytes. Com WebM de fundo são 18.279.363 bytes e com MP4 20.072.712 bytes. Teto proposto de 21 MB para vídeo completo opcional em desktop. Em aparelhos limitados priorizar fallback ou só o protagonista.
5. Ativar a composição quando os recursos escolhidos estiverem prontos. Medir travamentos, decodificação, foco, contraste, rede e cache antes de ampliar a entrega. Para Cloudinary propor só derivados aprovados após autorização. Manter posters e fallbacks locais. Vite copia public no build, por isso retirar versões de teste redundantes antes de publicar.

## Operação

Servidor isolado em media-lab/server.cjs e media-lab/index.html, sem imports no site. Para reabrir após encerrar, executar `rtk proxy node media-lab/server.cjs` na raiz. Originais 0.webm a 4.webm e prévia tripla protegidos em media-lab/private pelo .gitignore local. A sessão inicial usa as cópias idênticas em %TEMP%/doce03. Vídeos de public/media/hero já cobertos pelas regras existentes. Evidências em media-lab/evidence. As skills vercel-react-best-practices e web-design-guidelines foram instaladas e confirmadas habilitadas via skills/list. FFmpeg foi suficiente para o tratamento local. Nenhum renderizador adicionado ao site, sem uploads, commit ou push. Aguardar avaliação das cinco mídias antes de qualquer implementação.
