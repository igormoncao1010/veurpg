# VÉU V7 — inventário ativo, fotos e áudio

Atualização incremental sobre o VÉU V6. Não substitui a base completa; mantenha todos os outros arquivos e as 134 artes instaladas. Não envie fotos familiares ao GitHub. Não altere as chaves ou contas.

## Instalação
1. Exporte o backup de cada mesa e, se possível, faça também backup do banco. Feche o painel do mestre e as abas dos jogadores antes de migrar.
2. Supabase > SQL Editor > New query: execute integralmente `sql/upgrade_v7.sql` **uma vez** (também fornecido separadamente). Ele conserva as mesas, fichas, convites, regras e lore e atualiza `veu_master_bundle`, que é o código privado efetivamente carregado pelo mestre. Não execute o SQL V6 novamente depois. O SQL V7 revoga o salvamento V6 para evitar que abas antigas sobrescrevam o inventário.
3. GitHub: copie os arquivos do ZIP para os caminhos correspondentes na raiz, mantendo as pastas `public`, `private`, `sql` e o `vercel.json`. Substitua arquivos homônimos. Preserve `private/artwork/` inteiro, `api/artwork.js`, `public/config.js`, `common.js`, `professions.js` e `artwork.js`. O ZIP não contém essas dependências porque elas já fazem parte da V6.
4. Aguarde a publicação automática da Vercel e abra o mestre e os jogadores novamente. A versão usa parâmetros de cache `v=7`.
5. No painel Atlas e galeria, clique em “Sincronizar artes dos inventários” para republicar referências das artes recém-instaladas, se necessário.

## Inventário
- Na ficha aprovada, o jogador clica em “Usar 1 unidade” e confirma. A baixa é realizada no servidor para o personagem autenticado; com quantidade zero, a pilha some. A carga é recalculada. O histórico do mestre recebe o nome do item e do personagem. O mestre pode continuar adicionando/removendo itens.
- Todos os itens têm a ação de consumo, conforme solicitado, inclusive equipamentos e pistas. Use-a apenas quando o objeto realmente deve sair do inventário. Para usos que não gastam o objeto, declare a ação ao mestre. Os efeitos narrativos, HP, SAN, munição associada e demais regras não são automatizados.
- A RPC bloqueia a mesa durante a operação; o identificador da solicitação evita duplicar uma mesma tentativa confirmada no banco. O salvamento do mestre incorpora os eventos posteriores à versão local do inventário. Duas abas de mestre concorrentes continuam protegidas pela revisão V6; em conflito, exporte backup e recarregue. A atualização do mestre consulta os eventos a cada 2,5 segundos quando conectado.
- Restaurar um backup pelo painel é uma ação explícita de substituição dos dados, inclusive quantidades; o marcador de eventos da mesa atual é preservado para não reaplicar toda a história a uma restauração.

## Fotos
- Personagens > “Adicionar foto” / “Alterar foto”, também em Gerenciar. Disponível para fichas aprovadas. Selecione JPG, PNG ou WebP de até 15 MB. A imagem é reduzida a até 360 px e enviada com a ficha. O botão “Remover retrato” fica em Gerenciar. O jogador recebe o retrato na sua próxima atualização automática.
- A foto é armazenada em dados privados da mesa e no snapshot do jogador, não em um arquivo público do GitHub. A V6 já tinha um controle de retrato; a V7 o destaca com nomes explícitos e ajusta a abertura do seletor de arquivos.

## Áudio
- “Biblioteca de áudio” no menu do mestre. Inclui 14 MP3 originais sintetizados para o jogo, seis ambientes de 24 s em repetição e oito efeitos de 4–6 s. Não são gravações de campo. Os seis ambientes continuam ligados às cenas e disponíveis aos jogadores pelo botão “Ouvir ambiente”.
- Controle de volume e reprodução manual. Um som por vez; não há mixer simultâneo. O mestre pode importar um áudio de até 40 MB por categoria, ou restaurar o original. Os arquivos importados ficam no IndexedDB do navegador/dispositivo, não são enviados aos jogadores ou ao GitHub. Se um navegador bloquear a reprodução, tente novamente com um clique. Limpar os dados do site apaga as substituições locais.
- As fontes externas foram pesquisadas para complementar os originais. Não há arquivos de terceiros no ZIP. Veja `FONTES_AUDIO.md`; respeite licenças, inclusive atribuições e limitações de redistribuição. Uso familiar sem cobrança não equivale automaticamente a autorização de publicação na web.

## Testes recomendados após instalar
Crie duas mesas e duas fichas, conceda 2 unidades de água a uma, use duas vezes pelo celular, confira baixa, carga e diário do mestre. Abra outra ficha e tente acesso indevido a um item: não deve ser permitido. Teste consumo simultâneo com edição do mestre e reinicie o navegador; não deve reaparecer item. Teste trocar e remover foto e conferir no celular. Abra Biblioteca de áudio, reproduza sino e chuva; importe um arquivo e recarregue. Confira o botão de cena também no celular. Verifique a preservação dos dados das duas mesas.

## Limites desta entrega
Não foi executada a migração em seu Supabase real nem feito deploy em sua Vercel. O Chromium deste ambiente bloqueou navegação de teste por política administrativa. Foram feitas validações de sintaxe JS, testes unitários do tratamento dos eventos e verificações dos MP3 e do pacote. As funções SQL precisam ser testadas no banco após a instalação; não foi possível rodar PostgreSQL local neste ambiente. Nenhuma imagem foi gerada ou alterada.
