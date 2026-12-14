# Assets para Doce Mar

As duas imagens em `public/images/hero/` foram geradas para este protótipo. São imagens ilustrativas; não representam aquários ou produtos reais da loja. O catálogo e as marcas também são fictícios. Os produtos usam ilustrações CSS temporárias, não fotografias.

## Hero da Home · 07.1

O único vídeo ativo é `public/media/hero/background/tank-light.webm` (4.328.270 bytes, VP9, 1600 × 1066 com exibição 3:2, 30 fps, 30 s). O disco gravado faz parte do ambiente. Os quatro vídeos de peixes independentes e seus fallbacks foram preservados como material de estudo local e saíram do build.

O primeiro plano em `src/components/aquarium/Hardscape.tsx` reutiliza o currentSrc do poster responsivo. O SVG isola a margem de pedras e plantas, espelha o conjunto e aplica sombra de profundidade. O contorno depende deste enquadramento. Se o poster mudar, revisar a máscara ou substituir o SVG por um WebP com alpha dentro de .aquarium-foreground. Preservar esse contêiner para a animação reversível.

### Publicação após autorização

A única variável de mídia necessária para o CDN é HERO_VIDEO_TANK. Usar a URL pública HTTPS do WebM no caminho res.cloudinary.com/<conta>/video/upload/...webm. Sem a variável, o build inclui a cópia local selecionada se disponível. Com a URL configurada, o build exclui também essa cópia. Os posters continuam locais em ambos os casos. Verificar Range e reprodução ao publicar. Não houve upload.

### Arquivos que permanecem locais

- `public/media/hero/posters/` contém aquarium-poster e ocean nas larguras 720, 1024 e 1376 em AVIF e WebP. A imagem ocean só é usada após o Hero. Os PNGs originais continuam disponíveis nas outras páginas.
- `public/media/hero/fallbacks/` contém os quatro arquivos mini-*.webp homônimos dos peixes. Total de 160.872 bytes. São imagens transparentes arquivadas para os estudos anteriores.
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
