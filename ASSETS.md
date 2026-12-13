# Assets para Doce Mar

As duas imagens em `public/images/hero/` foram geradas para este protótipo. São imagens ilustrativas; não representam aquários ou produtos reais da loja. O catálogo e as marcas também são fictícios. Os produtos usam ilustrações CSS temporárias, não fotografias.

## Prioridade 1: vídeo principal para Google Flow

| Arquivo | Uso | Formato / proporção | Peso sugerido |
|---|---|---|---|
| `public/media/hero/hero-aquarium.webm` | Hero desktop | WebM VP9, 16:9, 1920×1080, sem áudio | até 5 MB |
| `public/media/hero/hero-aquarium.mp4` | Fallback do vídeo principal | MP4 H.264, 16:9, 1920×1080, sem áudio | até 8 MB |
| `public/images/hero/aquarium-poster.png` | Poster/fallback principal | imagem horizontal, 16:9 | preferencialmente WebP até 500 KB na versão final |

Para ativar o vídeo após fornecer os arquivos, altere `heroVideoEnabled` para `true` em `src/data/catalog.ts`. O vídeo roda em loop, mudo e inline, com fallback estático; em mobile e com movimento reduzido a imagem é priorizada. O parallax por camadas ainda não está implementado.

### Briefing sugerido para o Google Flow
Use a imagem atual como referência visual. Plano subaquático fotorrealista em aquário plantado, peixe disco azul e laranja à direita, pequenos neons, troncos, rochas, luz solar atravessando a superfície, partículas sutis. Deixe o terço esquerdo escuro e limpo para texto. Movimento lento de câmera para a frente, com profundidade real entre primeiro plano, peixe e fundo; peixes e folhas se movem organicamente, sem mudança brusca de enquadramento. Loop de 8–12 segundos, sem cortes, sem texto, logotipos, botões ou elementos de interface. Exporte também o frame inicial como poster. Evite inserir a tipografia no vídeo.

Para um parallax realmente controlável pelo cursor/scroll, forneça camadas alinhadas no mesmo enquadramento (primeiro plano com plantas, sujeito, fundo e partículas) com transparência onde aplicável, além do vídeo master. A implementação de composição por camadas será uma próxima etapa; um vídeo único não permite parallax independente real.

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
