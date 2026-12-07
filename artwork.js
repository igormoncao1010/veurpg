window.VEU_ART=(()=>{
 let db=null, available=new Set(), cache=new Map(), observer=null;
 const valid=v=>typeof v==='string'&&/^art:ART-[0-9]{3}$/.test(v);
 async function token(){const {data,error}=await db.auth.getSession();if(error||!data.session)throw Error('Sessão indisponível');return data.session.access_token;}
 async function req(id){return fetch('/api/artwork?id='+encodeURIComponent(id),{headers:{Authorization:'Bearer '+await token()},cache:'no-store'});}
 async function load(id){if(!cache.has(id)){cache.set(id,(async()=>{const r=await req(id);if(!r.ok)throw Error('Arte indisponível ('+r.status+')');if(r.headers.get('content-type')?.split(';')[0]!=='image/webp')throw Error('Formato inválido');return URL.createObjectURL(await r.blob());})());}try{return await cache.get(id);}catch(e){cache.delete(id);throw e;}}
 function hydrate(){if(!db)return;document.querySelectorAll('img[data-veu-art]:not([data-art-loading])').forEach(async im=>{const id=im.dataset.veuArt;if(!/^ART-[0-9]{3}$/.test(id))return;im.dataset.artLoading='1';try{im.src=await load(id);im.classList.remove('art-unavailable');}catch(e){im.classList.add('art-unavailable');im.title=e.message;}});}
 async function init(client,master=false){db=client;if(!observer){observer=new MutationObserver(hydrate);observer.observe(document.body,{childList:true,subtree:true});}if(master){try{const r=await req('list');if(!r.ok)throw Error('HTTP '+r.status);const data=await r.json();available=new Set(data.ids.filter(x=>/^ART-[0-9]{3}$/.test(x)));}catch(e){console.warn('Catálogo de artes indisponível:',e.message);}}hydrate();}
 function img(src,title,cls='v4-art'){if(!valid(src))return '';const e=VEU_COMMON.esc;return `<img class="${e(cls)} veu-real-art" data-veu-art="${e(src.slice(4))}" alt="${e(title)}" loading="lazy" decoding="async">`;}
 window.addEventListener('pagehide',()=>{for(const p of cache.values())p.then(u=>URL.revokeObjectURL(u)).catch(()=>{});cache.clear();});
 return {init,valid,img,has:id=>available.has(id),count:()=>available.size,hydrate};
})();