# VÉU V10 — atualização consolidada para V9/V9.1

1. Exporte backups de cada mesa no painel atual. Feche todas as abas do mestre e dos jogadores.
2. No Supabase, SQL Editor, execute `sql/upgrade_v10.sql` completo uma vez. Não execute scripts antigos para uma mesa V9.
3. No GitHub, extraia o ZIP e substitua os arquivos na raiz, mantendo `public/`, `api/`, `private/` e `sql/`. Todas as 199 artes ficam em `private/artwork/`, não diretamente em `private/`. Mantenha `vercel.json`.
4. Após o deploy, recarregue as páginas (Ctrl+F5 no PC; recarregue no celular). Abra o mestre para republicar snapshots de personagens.
5. Teste em mesa de teste: envio de encontro, encerramento, derrota, incapacitação, reconexão, cura, munição, itens protegidos, mapa e final. Não use em campanha principal antes de validar.

## Alterações
- Combate: arena ativa apenas durante status active. Histórico permanece no diário do mestre.
- Inventário: itens do catálogo classificados; consumíveis permitidos por whitelist no servidor; curativo 1D4, kit 1D8, limitados ao máximo de vida, sem reviver personagens incapacitados. Itens personalizados sem classificação ficam protegidos. Munição genérica: uma unidade de conjunto por ataque individual com arma de fogo, inclusive erro; regra simplificada, calibre não modelado. Combate coletivo antigo continua manual.
- Mapas: mapas ilustrados reservados ao mestre por conter possíveis spoilers. Projeção progressiva em esquemas narrativos, sem escala, não é um sistema de fog-of-war pixel a pixel.
- Finais: envio manual somente entre resultados registrados do capítulo 10.
- Evidências: parte das imagens foi substituída por cartões digitais com o texto canônico para eliminar contradições. A planilha/manifesto distinguem Pronta, Adaptada e Revisar.
- 10 capítulos, 43 cenas, 92 testes e 45 pistas presentes. Verificação estrutural não equivale a revisão literária completa.

## Limitações
Nenhuma migração executada no servidor real. Validação local não comprova simultaneidade real de sessões nem a segurança completa de todas as políticas legadas. Não substitua backups. Imagens assinaladas Revisar ainda precisam de conferência visual; mapas combinados foram recortados e são referências do mestre. A capa institucional está instalada, e logo e abertura foram aplicados no acesso.
