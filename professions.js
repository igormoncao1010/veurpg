/* VÉU: regras públicas de criação. Ordem FOR, AGI, CON, INT, PRE, VON. */
window.VEU_RULES = (()=>{
const attributes=['FOR','AGI','CON','INT','PRE','VON'];
const skills=['Investigação','Pontaria','Medicina','Percepção','Sobrevivência','Reparos','Improvisação','Persuasão','Empatia','Pesquisa','Ocultismo','Atletismo','Tecnologia','Luta','Furtividade','Intimidação'];
// Cada profissão recebe 8 pontos predefinidos, com dois atributos profissionais destacados; não são pontos adicionais.
const rows=[
['Policial',[1,3,1,2,0,1],['Investigação','Pontaria'],'Instinto de perigo','Antes de um teste de percepção para detectar ameaça imediata, obtenha vantagem.'],
['Médico',[0,1,2,3,1,1],['Medicina','Percepção'],'Tratamento emergencial','Obtenha vantagem em um teste de medicina para estabilizar alguém.'],
['Militar',[2,3,2,0,0,1],['Pontaria','Sobrevivência'],'Disciplina de combate','Obtenha vantagem em um teste de ataque ou de iniciativa.'],
['Mecânico',[2,1,1,3,0,1],['Reparos','Improvisação'],'Solução improvisada','Obtenha vantagem em um teste de reparo com ferramentas improvisadas.'],
['Jornalista',[0,1,1,2,3,1],['Investigação','Persuasão'],'Obter informações','Obtenha vantagem em um teste de persuasão para obter informação.'],
['Psicólogo',[0,0,1,2,3,2],['Empatia','Persuasão'],'Acalmar companheiro','Com uma conversa segura, restaure 1D4 de sanidade de um aliado.'],
['Historiador',[0,1,1,3,1,2],['Pesquisa','Ocultismo'],'Interpretar registros','Obtenha vantagem em um teste de pesquisa de registros antigos.'],
['Bombeiro',[3,1,2,1,0,1],['Atletismo','Medicina'],'Resgate emergencial','Obtenha vantagem em um teste físico para resgatar alguém.'],
['Programador',[0,2,1,3,1,1],['Tecnologia','Pesquisa'],'Recuperar dados','Obtenha vantagem em um teste de tecnologia para recuperar informação.'],
['Ocultista',[0,1,1,2,1,3],['Ocultismo','Percepção'],'Identificar manifestação','Obtenha vantagem em um teste de ocultismo para identificar sinais.'],
['Professor',[0,1,1,3,2,1],['Pesquisa','Persuasão'],'Compartilhar conhecimento','Conceda vantagem ao teste de inteligência de um aliado que você orientou.'],
['Civil',[1,1,1,1,2,2],[],'Adaptabilidade','Obtenha vantagem em um teste de habilidade não treinada.']];
const professions=Object.fromEntries(rows.map(([name,attrs,trained,special,description])=>[name,{attrs,trained,special,description}]));
const clean=(v,n=2000)=>String(v??'').trim().slice(0,n);
function validateProfile(raw){if(!raw||typeof raw!=='object')throw Error('Ficha inválida.');const p=professions[raw.profession];if(!Object.hasOwn(professions,raw.profession)||!p)throw Error('Profissão inválida.');const name=clean(raw.name,100),player=clean(raw.player,100),age=Number(raw.age);if(!name||!player||!Number.isInteger(age)||age<18||age>120)throw Error('Informe nome, jogador e idade entre 18 e 120.');const chosen=Array.isArray(raw.skills)?[...new Set(raw.skills)]:[];if(chosen.length!==4||chosen.some(s=>!skills.includes(s))||p.trained.some(s=>!chosen.includes(s)))throw Error('Selecione quatro habilidades válidas, incluindo as da profissão.');const result={name,player,age:String(age),profession:raw.profession,skills:chosen};for(const k of ['fear','secret','bond','motivation','personality','object'])result[k]=clean(raw[k]);if(!result.fear||!result.motivation)throw Error('Informe medo e motivação.');result.photo=typeof raw.photo==='string'&&raw.photo.length<=120000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(raw.photo)?raw.photo:'';return result;}
return {attributes,skills,professions,validateProfile};})();
