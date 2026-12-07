# VÉU Online — Master System V3.0 (beta)

RPG de mesa **VÉU — O que habita do outro lado**. Aplicação web para mestre e jogadores, com Supabase Auth, PostgreSQL/RLS e sincronização por Realtime com consulta periódica de segurança.

## 1. Instalar o banco no Supabase (obrigatório)

1. Entre no projeto `afagwduybolbyvphxaxt` no painel do Supabase.
2. Abra **SQL Editor → New query**.
3. Abra o arquivo **sql/schema.sql**, copie seu conteúdo integral, cole no editor e clique em **Run**. Aguarde a confirmação. Não execute `schema.template.sql` (é apenas o molde para manutenção).
4. Abra **Authentication → Users → Add user → Create new user**. Crie sua conta do mestre com e-mail e senha forte e confirme o e-mail (a opção pode ser chamada Auto Confirm User). Copie o **User UID** dessa conta.
5. Volte ao SQL Editor, abra uma nova consulta e substitua `COLE-O-UID-AQUI` pelo UID copiado (sem alterar as aspas):

```sql
insert into public.veu_masters (user_id)
values ('COLE-O-UID-AQUI'::uuid)
on conflict (user_id) do nothing;
```

6. Em **Authentication → Settings / Sign In / Providers**, habilite **Allow anonymous sign-ins**. Os jogadores entram por convite sem precisar criar senha. Não conceda permissão de mestre aos jogadores. Para produção pública, configure CAPTCHA e limites de autenticação; esta beta pressupõe um pequeno grupo de confiança e não inclui CAPTCHA.
7. Confirme que a **Data API** está habilitada e expõe o schema `public`. O schema `veu_private` NÃO deve ser exposto na Data API. Se a configuração do seu projeto restringir tabelas individualmente, habilite as quatro tabelas `veu_*` da aplicação. O SQL já inclui GRANTs e RLS; não desabilite RLS para solucionar falhas.
8. O SQL habilita `veu_slots` na publicação `supabase_realtime` se existir. Se não estiver ativa, habilite a tabela na configuração de Realtime. Mesmo sem Realtime, os portais consultam o banco a cada 4–5 segundos.
9. Opcional: execute `sql/verify.sql` para conferir as tabelas, RLS, policies e publicação. Isso não substitui testes de autorização com dois usuários reais.

A URL e a chave **anon public** que você enviou já estão em `public/config.js`. Não coloque chaves `service_role`, senhas ou segredos de administrador no frontend. A chave anon pública não substitui RLS.

## 2. GitHub — repositório privado

Crie um repositório **PRIVATE**, por exemplo `veu-rpg`. Envie todo o conteúdo da pasta extraída, de modo que `vercel.json`, `public/`, `private/`, `sql/` e este README estejam na raiz. Não envie uma pasta duplicada acima desses arquivos. Você pode usar o GitHub Desktop ou os comandos abaixo, substituindo SUA-CONTA:

```bash
git init
git add .
git commit -m "VEU Online V3 beta"
git branch -M main
git remote add origin https://github.com/SUA-CONTA/veu-rpg.git
git push -u origin main
```

**Nunca torne este repositório público:** `private/master.js` e `sql/schema.sql` contêm o roteiro secreto integral do capítulo 1. A aplicação pública deve servir somente `public/`.

## 3. Vercel — publicação

1. Na Vercel, escolha **Add New → Project**, importe o repositório privado do GitHub e autorize o acesso.
2. Framework Preset: **Other**. Root Directory: **raiz do repositório** (não `public/`). Build Command: vazio/sem build. Output Directory: **public**. O `vercel.json` já configura estes campos e cabeçalhos de segurança. Não é necessário npm install.
3. Clique em **Deploy**. Use o domínio HTTPS de produção gerado pela Vercel. Em Authentication → URL Configuration no Supabase, defina Site URL para esse domínio.
4. Antes de compartilhar, verifique que `/private/master.js`, `/sql/schema.sql` e `/README.md` retornam 404. Se algum abrir, NÃO distribua o endereço; corrija Output Directory imediatamente. O painel secreto é carregado do banco após autenticação, não do diretório público.

## 4. Primeira sessão — fluxo completo

1. Abra `https://SEU-DOMINIO.vercel.app/` e faça login com a conta autorizada do mestre.
2. Clique em **Convites online → Criar próximo jogador**. O painel cria Jogador 1, Jogador 2 etc. Copie e envie o link por WhatsApp, individualmente.
3. Cada pessoa abre seu link no navegador do celular. O convite de uso único cria/vincula uma sessão anônima, e o formulário permite escolher livremente uma das 12 profissões, foto, nome, idade (personagens adultos), história, medo e motivação. O personagem tem 8 pontos predefinidos e quatro habilidades +2, com duas profissionais obrigatórias (Civil escolhe as quatro).
4. O jogador envia a ficha. No mestre, clique em **Aprovar e importar ficha**, ou devolva para correção. Não é necessário digitar a ficha manualmente.
5. Abra o **Diretor de campanha**, siga as cenas, role dados, entregue objetos e registre consequências. Em **Personagens**, administre vida, sanidade, exposição, experiência, atributos, inventário e equipamentos.
6. O jogador acompanha a ficha aprovada no celular. Os dados de jogo são somente leitura para ele. O perfil é atualizado quando o mestre salva, com Realtime e polling de contingência. A história original enviada pelo jogador permanece visível em sua ficha.
7. O perfil pode ser reaberto no mesmo navegador pelo link original ou pelo link `player.html#perfil=...` que aparece após o aceite. Salve nos favoritos. O identificador do perfil não dá acesso sem a sessão autenticada. Se trocar de aparelho, apagar dados do navegador ou sair, peça ao mestre **Novo convite / trocar aparelho**. A operação revoga o usuário anterior e mantém a ficha aprovada. Um jogador por navegador/perfil de navegador. Para testar vários jogadores no mesmo computador, use perfis separados ou janelas anônimas independentes.
8. Exporte um backup JSON pelo painel ao final de cada sessão. Para recuperar um backup da V2, use Restaurar backup; personagens antigos não são ligados automaticamente a convites, pois não possuem os mesmos IDs. A beta tem uma campanha por conta de mestre e não oferece migração automática desses vínculos.

## 5. Teste de autorização antes de convidar pessoas

- Abra o mestre em um navegador e duas sessões de jogadores independentes (perfis do Chrome diferentes). Crie duas vagas, aceite os convites e envie duas fichas com profissões diferentes.
- Aprove cada ficha; remova 5 de vida do primeiro personagem, acrescente 25 XP e entregue uma lanterna. Confirme que apenas o primeiro jogador vê as mudanças.
- Recarregue as páginas e confirme os dados. Tente abrir o link de perfil do outro jogador: o acesso não deve funcionar. Abra o painel do mestre sem autenticação: deve pedir login. Teste login com conta sem autorização.
- Teste um convite já utilizado em um navegador novo: deve ser recusado. Gere um novo convite e confirme que o aparelho antigo perde acesso.
- Em um ambiente de teste, confirme com as ferramentas de desenvolvimento que as chamadas diretas ao Data API de `veu_master_bundle`, `veu_states` e outras vagas retornam vazio/erro para o jogador. Não use chaves administrativas para este teste.
- Não permita que o jogador atualize `snapshot`, `submission` diretamente, estado da campanha ou privilégios. A submissão ocorre apenas por RPC validada; os demais dados são protegidos por RLS.
- Confira a persistência do retrato, os dados de combate e os backups. Abra duas abas do mestre, altere o estado em uma e depois na outra: a aba desatualizada deve avisar conflito, não sobrescrever. Exporte o backup antes de recarregar caso haja alterações não salvas.

## 6. Estrutura dos arquivos

```
public/                 # Única pasta servida pela Vercel
  index.html            # Login e estrutura do painel do mestre
  player.html           # Portal mobile do jogador
  style.css             # Tema escuro responsivo
  config.js             # URL + anon key pública já configuradas
  common.js             # Cliente Supabase e funções compartilhadas
  professions.js        # Regras públicas: 12 profissões e validação de ficha
  master-loader.js      # Auth, convites, sincronização e carregamento privado
  player.js             # Criação de personagem, perfil e atualização automática
private/
  master.js             # Código completo do mestre e lore (NÃO PUBLICAR)
sql/
  schema.sql            # SQL pronto para executar (inclui master.js)
  schema.template.sql   # Molde, não executar diretamente
  verify.sql            # Consultas de verificação de configuração
build_sql.py            # Gera o schema.sql após alterações no master.js
vercel.json             # Configuração do deploy estático
```

## 7. Como editar

- Modificações em `public/`: commit + push, novo deploy da Vercel.
- Modificações no `private/master.js`: rode `python build_sql.py` (Python 3, sem dependências), execute novamente `sql/schema.sql` no SQL Editor e recarregue o mestre. O SQL é reexecutável nesta mesma versão e preserva as tabelas e dados; faça backup antes de atualizar. O painel privado é armazenado no banco, não é disponibilizado a jogadores.
- Se adicionar profissões/treinamentos em `public/professions.js`, mantenha também o validador SQL `veu_private.submit` sincronizado, e atualize o catálogo `professions` no código privado. As distribuições são propostas de equilíbrio e não foram testadas em uma campanha real.

## 8. Limitações conhecidas desta beta

- O código JS foi validado com `node --check`, as 12 profissões foram verificadas (8 pontos cada) e foram testados em Chromium, com dados simulados e sem acesso ao servidor real, a aprovação/importação, redução de vida, diálogo de inventário, abertura do Diretor de Campanha, preenchimento de ficha e renderização do perfil mobile atualizado. Não foi possível validar a execução do SQL no PostgreSQL, a integração real com Supabase, o Realtime, o deploy na Vercel ou o upload de imagens end-to-end neste ambiente. Execute o roteiro de testes acima antes de usar em produção.
- O sistema conserva os sete atos e o catálogo de 35 itens da V2. Os ícones são emojis. Os capítulos 2–10 continuam como resumos, não roteiros completos. As habilidades especiais têm descrição e marcação de uso; seus efeitos são aplicados pelo mestre.
- As fotografias são miniaturas JPEG em base64 no JSON (não Supabase Storage). A solução é suficiente para poucos jogadores; migração para Storage privado é recomendada se crescer. Evite fotos ou informações reais desnecessárias.
- Um único mestre editando por vez. Há controle de revisão para evitar sobrescrita acidental, não colaboração simultânea. Não há operação offline na V3. Em caso de falha de rede, exporte o backup antes de fechar o painel; a fila de salvamento fica na memória da aba.
- A sessão de jogador é vinculada ao navegador, não a uma conta recuperável por e-mail. O mestre pode reemitir convite. Os convites não têm expiração automática nesta beta, mas são de uso único e revogáveis.
- O mestre tem autoridade sobre as regras e dados de seus personagens. A aplicação não é um serviço multi-tenant comercial testado; não publique para desconhecidos antes de revisão de segurança, CAPTCHA/rate limits e testes de RLS.

Documentação oficial: https://supabase.com/docs/guides/database/postgres/row-level-security | https://supabase.com/docs/guides/auth/auth-anonymous | https://supabase.com/docs/guides/realtime/postgres-changes | https://vercel.com/docs/builds/configure-a-build
