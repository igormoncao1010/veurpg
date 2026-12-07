# Testes de aceitação

1. Faça backup e execute a migração. Confirme que o SQL retorna zero personagens sem mesa. Abra Campanha original: compare fichas, capítulo e inventários com o backup.
2. Crie Mesa A e Mesa B. Ambas devem começar no capítulo 1 sem jogadores. Em A crie um personagem e avance uma cena; em B confirme que não aparece nem o personagem nem a cena publicada. Volte a A e confirme persistência.
3. Em A, crie uma ficha completa no painel. Clique Convidar. Abra o link num navegador anônimo distinto do mestre. Confirme que abre a ficha correta. Reabra o link num terceiro navegador: deve rejeitar o convite consumido. No primeiro navegador, o endereço #perfil deve seguir funcional.
4. Crie uma vaga para o convidado preencher, abra o convite, escolha profissão, envie a ficha e aprove pelo cartão do personagem no mestre.
5. Crie um personagem em B e aceite o convite no mesmo navegador de jogador. O seletor deve mostrar ambos os perfis. Confira que a vida, inventários e imagens são independentes.
6. Exclua o personagem de A e confirme que o perfil perde acesso. Exclua todos os jogadores de A digitando EXCLUIR: B permanece intacta e a lore de A não volta ao início. Abra o Diretor de A para conferir.
7. Em outro painel de mestre (mesma mesa), provoque duas alterações concorrentes. O segundo salvamento deve receber VEU_CONFLICT, sem sobrescrever o primeiro. Mudanças em mesas diferentes não devem conflitar.
8. Teste o acesso indevido a outro perfil, a outro mestre e a imagens não reveladas. RLS deve restringir as linhas e a API deve recusar a imagem não autorizada.

Validação local realizada: sintaxe de todos os JS; teste Chromium com ponte simulada (novo personagem, vaga, convite, exclusão individual, ficha manual, exclusão total e ausência do menu separado); comparação exata do bundle SQL com private/master.js. Não substitui os testes reais acima.
