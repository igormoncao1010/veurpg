window.VEU_COMMON=(()=>{
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function client(role){if(!window.supabase)throw Error('Biblioteca Supabase indisponível. Verifique a internet.');return window.supabase.createClient(VEU_CONFIG.url,VEU_CONFIG.anonKey,{auth:{storageKey:'veu-online-'+role,persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});}
 function check(r){if(r.error)throw Error(r.error.message);return r.data;}
 async function photo(file){if(!file)return '';if(file.size>15*1024*1024)throw Error('Imagem de até 15 MB.');const im=await createImageBitmap(file),c=document.createElement('canvas'),ratio=Math.min(1,320/Math.max(im.width,im.height));c.width=Math.max(1,Math.round(im.width*ratio));c.height=Math.max(1,Math.round(im.height*ratio));c.getContext('2d').drawImage(im,0,0,c.width,c.height);im.close();let data=c.toDataURL('image/jpeg',.72);if(data.length>120000)throw Error('Imagem ainda muito grande. Escolha outra.');return data;}
 return {esc,client,check,photo};})();
