# Assets para Doce Mar

As duas imagens em `public/images/hero/` foram geradas para este protótipo. São imagens ilustrativas; não representam aquários ou produtos reais da loja. O catálogo e as marcas também são fictícios. Os produtos usam ilustrações CSS temporárias, não fotografias.

## Hero da Home · composição A

O disco gravado faz parte da fauna permanente. O aquário usa as mídias aprovadas nas missões 03 e 03.1, sem recodificação. O navegador reproduz cada camada no seu próprio tempo. Todas as fontes estão configuradas em `src/data/aquarium.ts`. A Home não usa os vídeos verdes originais.

### Arquivos para o Cloudinary após autorização

| Caminho local | Bytes | Raster | Uso |
|---|---:|---|---|
| `public/media/hero/background/tank-light.webm` | 4.328.270 | 1600 × 1066, exibição 3:2 | Fundo VP9, 30 fps, 30 s |
| `public/media/hero/fish/mini-discus-primary.webm` | 1.238.465 | 420 × 348 | Disco protagonista |
| `public/media/hero/fish/mini-angelfish-primary.webm` | 976.320 | 372 × 348 | Bandeira principal |
| `public/media/hero/fish/mini-discus-secondary.webm` | 714.140 | 330 × 290 | Disco secundário |
| `public/media/hero/fish/mini-angelfish-secondary.webm` | 412.399 | 264 × 232 | Bandeira secundário |

Os quatro peixes são VP9 com transparência pré-processada, 24 fps, 8 s. Total em vídeo de 7.669.594 bytes. Manter a entrega original do WebM, sem transformação que remova o alpha. Depois do upload, trocar a fonte do fundo e as fontes de vídeo dos peixes no módulo de configuração, preservando os caminhos locais de imagens. Confirmar respostas Range, CORS para leitura de um quadro e alpha real após decodificação. Os WebM locais são ignorados pelo Git. Um checkout sem eles dependerá dos fallbacks até a troca das URLs. O build do Vite copia public, inclusive vídeos de teste locais. Não publicar a pasta dist de desenvolvimento sem revisar seu conteúdo.

### Publicação preparada na Missão 05

Em 14/12/2026, as cinco cópias acima conferiram byte a byte com media-lab/private. Para ativar o CDN, definir no ambiente do build as cinco variáveis abaixo com URLs públicas completas, em HTTPS, no caminho res.cloudinary.com/<conta>/video/upload/...webm. Não incluir credenciais.

| Variável | Arquivo |
|---|---|
| HERO_VIDEO_TANK | tank-light.webm |
| HERO_VIDEO_DISCUS_PRIMARY | mini-discus-primary.webm |
| HERO_VIDEO_ANGELFISH_PRIMARY | mini-angelfish-primary.webm |
| HERO_VIDEO_DISCUS_SECONDARY | mini-discus-secondary.webm |
| HERO_VIDEO_ANGELFISH_SECONDARY | mini-angelfish-secondary.webm |

O vite.config.ts injeta o conjunto em src/data/aquarium.ts e rejeita configuração parcial. Sem variáveis, o build local mantém a cópia normal de public para a prévia. Com as cinco URLs, o build filtra os vídeos de media/hero e media/fish durante a cópia. O ensaio isolado com URLs fictícias gerou zero vídeos, preservando imagens e fontes. Antes da publicação, usar diretório de saída limpo e repetir a verificação de arquivos, CORS, Range e transparência com URLs reais. Nenhum envio realizado.

### Arquivos que permanecem locais

- `public/media/hero/posters/` contém aquarium-poster e ocean nas larguras 720, 1024 e 1376 em AVIF e WebP. A imagem ocean só é usada após o Hero. Os PNGs originais continuam disponíveis nas outras páginas.
- `public/media/hero/fallbacks/` contém os quatro arquivos mini-*.webp homônimos dos peixes. Total de 160.872 bytes. São imagens transparentes independentes, inclusive no modo estático.
- `public/fonts/` contém os WOFF2 latinos de Manrope e Space Grotesk antes obtidos em tempo de execução pelo Google Fonts, com suas licenças OFL. Mantêm a tipografia existente sem bloquear a Home com a requisição externa.
- `media-lab/private/` contém os materiais de trabalho fora de public, protegidos pelo Git. As cópias selecionadas para o site foram comparadas byte a byte com esses arquivos.

## Próximos assets

| Arquivo sugerido | Página | Especificação | Descrição |
|---|---|---|---|
| `public/images/hero/products.webp` | Catálogo | 1920×700, até 400 KB | Cenário panorâmico subaquático, escuro à esquerda |
| `public/images/freshwater/hero.webp` | Água doce | 1920×1080, até 500 KB | Aquário plantado, troncos, verdes naturais |
| `public/images/saltwater/hero.webp` | Água salgada | 1920×1080, até 500 KB | Recife, corais e peixes marinhos |
| `public/media/freshwater/hero.webm` e `.mp4` | Água doce | 16:9, sem áudio, até 5/8 MB | Loop independente com movimentos sutis |
| `public/media/saltwater/hero.webm` e `.mp4` | Água salgada | 16:9, sem áudio, até 5/8 MB | Loop independente com movimentos sutis |
| `public/images/categories/{slug}.webp` | Categorias | 1200×900, até 250 KB cada | Imagem distinta para cada categoria |
| `public/images/products/{slug}-01.webp` | Catálogo e detalhes | 1200×1200, até 200 KB cada | Fotografia real do produto, fundo neutro; vistas adicionais `-02`, `-03` |
| `public/images/brands/{slug}.svg` | Marcas | SVG otimizado | Logotipos oficiais autorizados |
| `public/models/{slug}.glb` | Produto | GLB otimizado | Modelo 3D real opcional, fornecido pelo fabricante |
| `public/frames/aquarium/` | Experiência futura | WebP sequencial | Frames distintos, não repetidos; carregamento progressivo ainda a implementar |

Além da mídia, fornecer catálogo real (SKU, nome, descrição, categoria, marca, preços, estoque e fotos autorizadas), identidade oficial, contatos e políticas aprovadas. Não usar os dados fictícios como dados comerciais reais.
