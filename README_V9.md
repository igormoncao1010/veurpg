# VÉU V9 — Interface cinematográfica

Atualização cumulativa de interface sobre a V8. Preserva regras, lore, áreas de trabalho, fotos, convites, inventário, áudio e os confrontos individuais. Não cria novos inimigos, personagens ou mesas.

## Instalação
1. Exporte o backup de cada mesa e feche todas as abas do VÉU.
2. Se a V7 ainda não foi instalada no Supabase, execute primeiro `sql/upgrade_v7_pre_requisito.sql` (somente se estiver na V6). Caso já esteja na V7 ou V8, pule esse arquivo.
3. Execute integralmente `sql/upgrade_v9.sql` no SQL Editor. Este arquivo contém a infraestrutura da V8 e a substituição do código privado do mestre pela V9. Não execute a V8 separadamente. O SQL não apaga personagens ou campanhas. A instalação em banco real ainda não foi testada.
4. No GitHub, envie as pastas `public/`, `private/`, `api/`, `sql/` e `vercel.json`, mesclando e substituindo arquivos de mesmo nome. Não envie a pasta externa do ZIP como uma subpasta. As 139 imagens (63 iniciais, 5 entidades e 71 itens) e 15 MP3 estão incluídos; não apague artes adicionais que você tenha criado. Mantenha seu repositório privado para evitar spoilers.
5. Se você personalizou `public/config.js` ou `api/artwork.js` para outro projeto Supabase, preserve a sua configuração. Este pacote usa o projeto originalmente informado para VÉU. A Vercel continua com Root Directory `./`, Output Directory `public`, Framework Other, Build Command vazio. Não use `private/` como saída estática.
6. Faça commit; após o deploy, atualize as páginas com Ctrl+F5 e abra novamente os links de jogadores. Não é necessário reenviar convites existentes.

## Design e operação
- Navegação superior em todas as telas do mestre, com botões de bronze, vermelho e fundo escuro texturizado.
- Menu Combate com bestiário em cartões, seleção por clique, ficha resumida da entidade, lista visual de personagens e configuração. A Voz e O Observador só podem ser manifestações narrativas. O mestre escolhe o modo físico das demais conforme a cena.
- Após selecionar a entidade, o personagem vinculado e o modo, clique em Iniciar combate. O jogador recebe a imagem, e o som toca se os alertas tiverem sido habilitados no navegador. O mestre resolve ações e ataques; as barras refletem os dados da ficha sincronizada. O combate coletivo permanece separado abaixo.
- Portal do jogador responsivo, com arena visual, retrato, vida/sanidade, rodadas, seleção de arma, ações e registro de eventos. Usar item leva ao inventário, onde é possível confirmar a baixa de uma unidade. O mestre aplica os efeitos. Não há temporizador de cinco segundos, dificuldade adicional ou dano automático, pois não faziam parte das regras da V8.
- As quatro artes provisórias de entidades (ART-065 a ART-068) permanecem provisórias. O Observador utiliza ART-048; o Imitador utiliza ART-064. A referência visual não é fonte de lore: não foram incorporados os 16 inimigos fictícios nela desenhados.
- A munição ainda é controlada pelo mestre. Os áudios externos podem ser importados localmente conforme suas licenças; os 15 MP3 inclusos são os da V8.

## Testes
- Sintaxe de todos os JS verificada com Node.
- Chromium com dados simulados: painel do mestre inicializa, escolha de entidade, envio ao personagem correto, isolamento do segundo personagem, renderização do portal em 390 px e envio de pedido de ataque. Nenhum erro JS nesses testes. Prévia do mestre em 1600 px e do jogador em 390 px.
- A integração real com Supabase/Vercel, permissões, dois aparelhos, áudio e as migrações não foram executadas. Teste com dois personagens vinculados em uma mesa antes de jogar.
- Não foram geradas novas imagens; a textura de fundo foi criada por código.
