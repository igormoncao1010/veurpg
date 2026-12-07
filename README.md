# VÉU V6 — Áreas de trabalho e personagens

Atualização sobre a V5 funcional. Preserva as regras, os dez capítulos, o diretor, as 63 artes instaladas e a conta do mestre. Não inclui artes novas sem conferência.

## Instalação (GitHub + Supabase + Vercel)
1. Exporte um backup JSON na V5 e, se possível, faça backup do banco. Feche todas as abas antigas do mestre e avise os jogadores para recarregarem depois da manutenção.
2. No SQL Editor do seu projeto Supabase, execute **somente** `sql/upgrade_workspaces_v6.sql`, inteiro, uma vez. Este script exige o esquema V3–V5 já instalado. A migração é transacional: se houver erro, não prossiga com o deploy. A tabela anterior `veu_states` é preservada como cópia administrativa (não será mais atualizada). Os dados e convites antigos são vinculados à mesa "Campanha original". O script pode ser repetido sem recopiá-los. Não execute SQL antigo depois da V6.
3. No GitHub, copie os arquivos do pacote para a raiz do repositório mantendo as pastas. A versão incremental contém somente arquivos alterados e o SQL; não apague as demais pastas e imagens do repositório. O pacote completo inclui a V5 consolidada com as 63 artes, já com as alterações V6.
4. Na Vercel mantenha Framework Other, Root Directory `./`, Output Directory `public`, Build Command vazio. O repositório deve continuar privado. Após o deploy, recarregue o site. Não coloque `private/` ou `sql/` em `public/`.
5. Confira a área "Campanha original" e crie duas mesas de teste antes de usar a campanha real. Os vínculos antigos permanecem; nenhum login precisa ser recriado.

## Fluxo do mestre
- Área de trabalho na barra lateral: escolha a mesa, crie uma nova ou renomeie. Cada mesa tem jogadores, inventários, progresso, diretor, pistas, ameaça, combate, diário e revelações independentes. Novas mesas começam no início da campanha. A troca aguarda o salvamento pendente e recarrega o painel.
- Personagens → Novo personagem: escolha "Mestre preenche a ficha" ou "Criar personagem para o convidado preencher". Na primeira modalidade, você cria a ficha completa; na segunda, reserva uma vaga e o jogador escolhe sua profissão e preenche a história.
- O botão **Convidar** aparece no cartão e, para fichas cadastradas, também na edição e no gerenciamento. Copie ou compartilhe o link individual (compartilhamento nativo quando disponível, senão cópia). O link é de uso único; o jogador deve guardá-lo com cuidado. Uma vez aceito, o perfil é acessível no navegador que aceitou o convite. Um novo convite revoga o acesso anterior.
- Excluir personagem: remove a ficha, seu inventário, sua posição na iniciativa e seu vínculo online; vagas pendentes também podem ser excluídas.
- Excluir todos os jogadores: digite EXCLUIR para confirmar. Remove fichas e convites somente da mesa ativa. A lore, as cenas concluídas e o histórico narrativo dessa mesa são mantidos. Para começar do zero, crie uma nova mesa.
- Jogadores podem aceitar convites para personagens distintos usando o mesmo navegador; o portal oferece um seletor quando houver mais de um perfil. A ficha já pronta é exibida imediatamente; uma ficha pendente é enviada para aprovação.

## Segurança e limitações
- A autorização de mesa usa RLS, `master_uid` e uma chave estrangeira composta. O salvamento e a exclusão são transacionais, por mesa, com revisão para detectar conflitos. A API de artes original permanece protegida e consulta os snapshots autorizados. A senha não foi incorporada ao código. O link é um segredo de uso único, não é uma confirmação da identidade civil de quem o recebeu: encaminhe somente ao destinatário.
- Excluir jogadores não apaga contas Auth, nem cópias de backups administrativos ou imagens que alguém já salvou. A tabela antiga contém o estado histórico pré-migração. Não há exclusão de áreas de trabalho nesta versão; apenas criação, troca e renomeação.
- Faça testes reais no Supabase/Vercel antes de jogar. Os testes locais verificaram a sintaxe JS e os fluxos principais da interface com backend simulado; a migração não foi executada no seu banco real. Os testes recomendados estão em `TESTES_V6.md`.

## Artes
O catálogo e os caminhos `private/artwork/ART-xxx.webp` continuam os mesmos. O pacote completo conserva as 63 artes anteriormente consolidadas; o incremental não contém imagens e não exige removê-las. Para adicionar novas artes, basta instalar os WebP nos IDs corretos e fazer novo deploy. Nunca execute um SQL antigo apenas para atualizar imagens.
