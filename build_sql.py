from pathlib import Path
root=Path(__file__).resolve().parent
source=(root/'private/master.js').read_text(encoding='utf-8')
assert '$VEU_MASTER_BUNDLE$' not in source
template=(root/'sql/schema.template.sql').read_text(encoding='utf-8')
(root/'sql/schema.sql').write_text(template.replace('__MASTER_SOURCE__',source),encoding='utf-8')
print('sql/schema.sql atualizado. Execute-o no SQL Editor para atualizar o painel privado.')
