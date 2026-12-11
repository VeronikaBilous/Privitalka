// Привіталка: робота без інтернету й керовані оновлення.
// Застосунок завжди працює з установленої версії: її файли лежать у кеші pv-app-<номер>, а опис версії (version.json,
// який створює tools/release.js) — у кеші pv-meta під ключем 'current'. До мережі за файлами застосунку не звертаємося.
// Нову версію сторінка знаходить сама (вона читає version.json) і показує попап. Завантаження починається лише після
// «Оновити зараз» (повідомлення 'prepare'): незмінені файли копіюються з поточного кешу, решта завантажується й
// перевіряється за контрольною сумою. Нова версія вмикається, лише коли всі файли на місці; інакше працює попередня.
// Цей файл міняй якомога рідше й так, щоб він розумів уже встановлені версії: після зміни він чекає на «Оновити зараз».
// Картинки з assets/ зберігаються окремо (ART), коли їх уперше показали або відкрили тему (keepTheme в index.html).
const META='pv-meta',APP='pv-app-',ART='pryvitalka-art-1';
const SCOPE=new URL(self.registration.scope),U=p=>new URL(p,SCOPE).href;
const TYPES={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',json:'application/json',webmanifest:'application/manifest+json',woff2:'font/woff2',png:'image/png'};
let CUR;
async function cur(){if(CUR===undefined){const m=await (await caches.open(META)).match('current');CUR=m?await m.json():null}return CUR}
const hash=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,16);
async function manifest(){const r=await fetch(U('version.json')+'?t='+Date.now(),{cache:'no-store'});if(!r.ok)throw new Error('version.json '+r.status);return r.json()}
// Зібрати версію m. Старі кеші (попередня версія або кеш pryvitalka-v* до керованих оновлень) — джерело незмінених файлів.
async function build(m,prev){const name=APP+m.v,olds=(await caches.keys()).filter(k=>(k.startsWith(APP)&&k!==name)||/^pryvitalka-v\d/.test(k));
 await caches.delete(name);const c=await caches.open(name);
 try{for(const[p,f]of Object.entries(m.files)){let buf=null;
   for(const k of olds){const r=await (await caches.open(k)).match(U(p),{ignoreSearch:true});if(!r)continue;const b=await r.arrayBuffer();if(await hash(b)===f.h){buf=b;break}}
   if(!buf){const r=await fetch(U(p)+'?v='+f.h,{cache:'no-store'});if(!r.ok)throw new Error(p+' '+r.status);buf=await r.arrayBuffer();if(await hash(buf)!==f.h)throw new Error('checksum '+p)}
   await c.put(U(p),new Response(buf,{headers:{'Content-Type':TYPES[p.split('.').pop()]||'application/octet-stream'}}))}}
 catch(e){await caches.delete(name);throw e}
 // Усе завантажено: перемикаємо версію. Лише після цього видаляємо старе.
 await (await caches.open(META)).put('current',new Response(JSON.stringify(m),{headers:{'Content-Type':'application/json'}}));CUR=m;
 const art=await caches.open(ART);for(const a of m.art||[])if(a.v>(prev?prev.v:Infinity))for(const p of a.paths)await art.delete(U(p),{ignoreSearch:true});
 for(const k of olds)await caches.delete(k)}
// Перше встановлення й одноразовий перехід зі старого механізму: версія збирається одразу, без попапа.
// Якщо версія вже встановлена, новий sw.js нічого не завантажує й чекає, доки в попапі натиснуть «Оновити зараз».
self.addEventListener('install',e=>{e.waitUntil((async()=>{if(await cur())return;const m=await manifest();await build(m,null);await self.skipWaiting()})())});
// Новий sw.js міг чекати довго, а версію тим часом оновили: тому під час увімкнення вона читається наново (CUR=undefined).
// Якщо кешу встановленої версії немає (браузер його видалив), збираємо актуальну версію заново.
self.addEventListener('activate',e=>{e.waitUntil((async()=>{CUR=undefined;let c=await cur();
 if(c&&!(await caches.has(APP+c.v))){try{const m=await manifest();await build(m,null)}catch(err){}c=await cur()}
 if(c&&await caches.has(APP+c.v)){const keep=new Set([META,ART,APP+c.v]);for(const k of await caches.keys())if(!keep.has(k))await caches.delete(k)}await self.clients.claim()})())});
let prep=null;
self.addEventListener('message',e=>{const d=e.data||{},port=e.ports&&e.ports[0],reply=x=>port&&port.postMessage(x);
 if(d.t==='status')e.waitUntil(cur().then(async c=>{reply(c?{v:c.v,files:c.files,sw:c.sw}:{v:0});
  // Кеш версії зник (браузер звільняв місце): тихо зібрати актуальну версію, щоб застосунок знову працював без інтернету.
  if(c&&!prep&&!(await caches.has(APP+c.v)))try{prep=manifest().then(m=>build(m,null)).then(()=>CUR.v).finally(()=>{prep=null});await prep}catch(err){}}));
 else if(d.t==='prepare'){if(!prep)prep=(async()=>{const prev=await cur(),m=await manifest();if(!prev||m.v>prev.v)await build(m,prev);return(await cur()).v})().finally(()=>{prep=null});
  e.waitUntil(prep.then(async v=>{reply({ok:true,v});for(const w of await self.clients.matchAll({type:'window'}))if(!e.source||w.id!==e.source.id)w.postMessage({t:'updated',v})},err=>reply({ok:false,err:String(err)})))}
 else if(d.t==='skip')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin||!u.pathname.startsWith(SCOPE.pathname))return;
 const p=u.pathname.slice(SCOPE.pathname.length),nav=r.mode==='navigate';
 if(p==='version.json')return;
 // Сторінка-прев'ю en/ лише пересилає в застосунок; без інтернету — одразу в застосунок англійською.
 if(nav&&/^en\/(index\.html)?$/.test(p)){e.respondWith(fetch(r).catch(()=>Response.redirect(U('./?lang=en'),302)));return}
 // Картинки: спершу збережені; нові завантажуються й зберігаються.
 if(p.startsWith('assets/')){e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(ART).then(c=>c.put(r,cp))}return res})));return}
 const page=nav&&(p===''||p==='index.html')?'index.html':p;
 e.respondWith((async()=>{const c=await cur();if(c&&c.files[page]){const m=await caches.match(U(page),{cacheName:APP+c.v,ignoreSearch:true});if(m)return m}return fetch(r)})())});
