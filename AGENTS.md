@C:\Users\willbio\.codex\RTK.md

# Doce Mar Aquarismo

Use rtk como prefixo dos comandos de shell neste ambiente. Preserve o trabalho local, a identidade e a estrutura React, TypeScript, Vite e React Router. Faça alterações incrementais. Não reconstrua o site do zero.

## Aprovação por missão

Execute exclusivamente a missão autorizada. Ao terminar, informe entregas, arquivos modificados, testes e resultados, limitações, decisões e riscos. Forneça prévia local para mudanças visuais e peça aprovação. Pare até receber autorização explícita do usuário para a próxima missão. Não declare conclusão sem testes correspondentes. A aprovação de uma missão não autoriza executar as demais.

## Roteiro e uso das skills

Leia o SKILL.md e as referências pertinentes antes de usar cada skill. As sete skills audiovisuais ficam em ~/.codex/skills/<nome>/ neste computador. São guias auxiliares para trabalho offline. Mantenha protótipos e renderizadores separados do site.

- 00 — Recuperação Git. Preserve backups locais e alterações não commitadas. Nunca envie os vídeos nem incorpore o backup da recuperação à main. Não reescreva o histórico remoto.
- 01 — Inventário e instruções. Use skill-installer para instalações autorizadas. Não altere a interface.
- 02 — Auditoria. Use find-bugs para fluxos e regressões e design-taste-frontend para avaliar a interface existente. Revise rotas, catálogo, busca, filtros, carrinho, detalhes, navegação, SEO, acessibilidade, dados fictícios e desempenho. Priorize achados. Avalie Ofertas versus Sobre Nós sem inventar fatos ou reformular a interface.
- 03 — Valide individualmente os cinco vídeos aprovados do Cloudinary com FFprobe e FFmpeg. Verifique disponibilidade, bytes, bitrate, codec, dimensões, duração, FPS, direção, bordas, nadadeiras, verde residual e continuidade entre frames extremos. Confirme alpha decodificado em fundos contrastantes e navegadores reais. WebM por si só não comprova transparência. Use media-use apenas para tratamentos locais e remotion-multimedia para metadados complementares se necessário. Prefira propor chroma key offline. Não substitua originais.
- 04 — Monte o Hero com materiais aprovados e apresente a composição antes do scroll. Para estudos offline, hyperframes orienta composições HTML e hyperframes-cli orienta diagnóstico, inspeção de frames e render local. Em estudos React, consulte remotion-best-practices para selecionar regras e remotion-markup para camadas, recortes e sincronização. Use somente o fluxo necessário.
- 05 — Observe a natação em repouso. Use movimentos externos sutis, independentes e assíncronos. Se houver apenas fuga, avalie um frame adequado ou proponha um loop adicional. Não deforme a anatomia nem repita a fuga.
- 06 — Preserve a composição A com o disco gravado e o repouso B. Use GSAP e ScrollTrigger sob demanda para a trajetória, sem sincronizar currentTime com o scroll. Mantenha os vídeos independentes. Teste reversão, rolagem rápida, âncora, pausa e desmontagem. A prévia isolada fica em media-lab/cinema.html. Não trocar a mídia aprovada.
- 07 — Executar uma etapa por vez com aprovação visual explícita entre elas. 07.1 Hero com hardscape, 07.2 continuidade seletiva do vídeo, 07.3 header e busca, 07.4 entradas de seções, 07.5 interações comerciais. Consultar hyperframes-registry para referências offline. Não importar templates nem inventar material marinho.
- 08 — Valide desempenho, falhas e compatibilidade. Use Playwright se disponível, DevTools e inspeção visual manual. Execute build de produção e testes existentes. Registre cobertura real e lacunas.

## Composição e qualidade

Regra definitiva da Missão 08.6 para a Home. Manter uma única instância de tank-light.webm do Hero ao fim de Dois mundos, sem buscar quadros com a rolagem. Observar .aquarium-region inteira e manter a reprodução ao passar sob benefícios e produtos sólidos. Mostrar o mesmo fundo em Explore seu universo e Dois mundos com #030d14 a 85% em toda a largura e bordas graduais. Nunca aplicar opacity às seções ou ao conteúdo. Manter manifesto, conteúdo editorial, newsletter e rodapé fora da região, sólidos. Preservar pausa manual e automática, poster responsivo, política estática móvel e limpeza na desmontagem. Testar continuidade temporal e isolamento visual nas duas direções.

Desde a etapa 07.1, a direção da Home substitui o estudo das missões 04–06. Use apenas o vídeo principal do aquário com o disco já gravado, proporcional, responsivo, mudo, automático, em loop contínuo, com playsInline e poster. Não reintroduza peixes sobrepostos nem suas trajetórias. Use o primeiro plano de pedras e plantas à esquerda, com saída diagonal reversível e aproximação suave do fundo.

Preserve logo, navegação, título, descrição e CTA em HTML React interativo. Camadas decorativas ficam fora da árvore de acessibilidade e não interceptam cliques. Garanta contraste, teclado, foco visível, controle de pausa e alternativa estática para movimento reduzido. Preserve a rolagem nativa e o acesso ao catálogo.

Priorize o conteúdo inicial e evite downloads e decodificações simultâneas desnecessárias. Pause mídia e animações fora de vista, limpe listeners e timelines na desmontagem e preserve o modo estático em telas pequenas. Teste conexão lenta, falha do Cloudinary, cache e carregamento progressivo. Meça LCP, CLS, INP quando disponível, memória, CPU, GPU, frames perdidos e banda. Diferencie métricas de laboratório e dados reais.

Toda mudança visual exige comparação antes/depois, capturas desktop, tablet e celular e inspeção em movimento nos estados relevantes. Confira enquadramento, legibilidade, recortes, loop, interação e ausência de saltos. Na validação final cubra Chrome, Edge, Firefox e Safari. Identifique simulações e navegadores não testados.

## Ambiente e limites

Em 13/12/2026, FFmpeg e FFprobe 9.1 estavam no PATH, com Chrome e Edge disponíveis para DevTools. GSAP, ScrollTrigger (plugin do GSAP) e Playwright não estavam resolvíveis no projeto. Revalide antes de instalar. Não use dependências de outro projeto. As skills não instalam as CLIs audiovisuais.

Em 14/12/2026 a Missão 06 incluiu GSAP 3.15.1 com ScrollTrigger. O módulo cinema.ts é assíncrono e usa o contexto de gsap.matchMedia. Preserve a limpeza local com revert e não use killAll. O Playwright de validação continua externo ao bundle.

Não adicione dependências redundantes. HyperFrames e Remotion só podem entrar no bundle com justificativa e aprovação explícita. Não execute telemetria opcional, autenticação externa, serviços pagos, geração audiovisual externa, uploads ou consumo de créditos sem autorização. Distribua os vídeos pelo Cloudinary e mantenha brutos fora do Git.
