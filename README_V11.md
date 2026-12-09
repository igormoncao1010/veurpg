# VÉU V11 — Mestre assistido + mapas raster + interface compacta

## Instalação (partindo da V10)
1. Exporte um backup de cada mesa no painel do mestre. Feche as abas de mestre e jogadores.
2. Execute `sql/upgrade_v11.sql` inteiro no SQL Editor do Supabase. Não execute os SQL anteriores novamente. O script cria o registro protegido das rolagens e atualiza o código privado do mestre, sem apagar mesas nem personagens.
3. Extraia este ZIP. Copie a pasta `public/` inteira para a raiz do repositório (com index.html, player.html, JavaScript, CSS, theme e audio dentro dela). Substitua `api/artwork.js`, `private/master.js`, `private/artwork-manifest.json`, `CATALOGO_ARTES.csv` e `vercel.json`. Copie somente ART-200.webp e ART-201.webp para `private/artwork/`, mantendo ART-001 a ART-199 existentes. Os arquivos antigos que por engano foram enviados à raiz não são o diretório publicado nesta configuração.
4. Na Vercel: Framework Other, Root Directory raiz do repositório, Output Directory `public`, Build Command vazio. Não publique `private/` nem use a raiz inteira como diretório de saída. Mantenha o GitHub privado se os jogadores não puderem ver os segredos da história. Não publique chaves de serviço.
5. Faça commit, aguarde o deploy, pressione Ctrl+F5. No celular, atualize a página. Abra o painel do mestre, escolha uma mesa de teste e confira o menu Diretor de campanha.

## Recursos
- 43 cenas originais, 5 etapas guiadas por cena, progresso salvo por mesa. 29 evidências essenciais (verde), 16 complementares (amarelo). Classificação editorial baseada na continuidade; pode ser ajustada após playtest. Confirmar descoberta e confirmar revelação são diferentes. Revelação coletiva registrada automaticamente; quando enviada a apenas um jogador, confirme após o grupo receber a informação. Falhas não bloqueiam pistas essenciais.
- Solicitação de dados para um personagem vinculado, resultado único por pedido registrado pelo banco; resolução de consequências pelo mestre. Teste normal, vantagem e desvantagem; outras consequências continuam manuais.
- Tutorial simulado, guia de personagens, ajuda contextual, resumo manual de fim de sessão, modo completo anterior preservado.
- Atlas ART-200 e estrada ART-201 são mapas raster de referência do mestre, 1800×1080. Geometria ilustrativa, nomes e locais da campanha. Não são mapas geográficos reais. Os outros seis mapas existentes continuam em WebP. A exploração progressiva gera WebP/PNG no navegador, sem enviar os mapas completos aos jogadores. Se uma mesa tiver um esquema SVG antigo salvo, revele as áreas novamente para atualizar a projeção.
- Imagens ajustadas à altura da janela, visualizador ampliado opcional, capa e mapa secreto acessíveis por botão; interface compacta e atributos com nomes por extenso. Campos técnicos de expressão de dados preservam a sintaxe necessária ao cálculo.
- A arena continua desaparecendo ao finalizar o combate; os itens e a ficha não são apagados.

## Validação e limitações
JavaScript verificado; navegador Chromium com banco simulado: 215 etapas renderizadas, 45 evidências, teste solicitado e resolvido, mapas raster protegidos no snapshot, modal do mapa dentro da janela, celular de 390 pixels, encerramento da arena. Testes isolados da V10 também passaram. Não executado no Supabase real nem na Vercel; valide em mesa de teste antes de usar a campanha oficial. O tutorial é simulado; painel de conexões entre pistas, desfazer ação e automação completa do diretor sonoro/retomada ainda não implementados. As 199 imagens anteriores e suas ressalvas de revisão permanecem. Nenhuma imagem nova foi gerada por IA.
