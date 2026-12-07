// Привіталка: робота без інтернету. Зміни VER, коли змінюєш шрифти, іконки чи картинки, і додай нові файли до FILES.
const VER='pryvitalka-v3';
const FILES=['./','index.html','manifest.webmanifest','fonts/fonts.css',
 'fonts/Unbounded-cyrillic.woff2','fonts/Unbounded-cyrillic-ext.woff2','fonts/Unbounded-latin.woff2',
 'fonts/Manrope-cyrillic.woff2','fonts/Manrope-cyrillic-ext.woff2','fonts/Manrope-latin.woff2',
 'fonts/PlayfairDisplay-cyrillic.woff2','fonts/PlayfairDisplay-latin.woff2',
 'fonts/Caveat-cyrillic.woff2','fonts/Caveat-cyrillic-ext.woff2','fonts/Caveat-latin.woff2',
 'icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','icons/favicon-48.png','icons/icon-maskable-512.png',
 'assets/el/ukr/didukh-z-bantom.webp','assets/el/ukr/didukh.webp','assets/el/ukr/divchynka-u-vyshyvantsi.webp','assets/el/ukr/divchynka-z-kosoiu.webp','assets/el/ukr/khlopchyk-z-bubnom.webp','assets/el/ukr/koliadnyk-iz-zirkoiu.webp','assets/el/ukr/koliadnyk-z-torboiu.webp','assets/el/ukr/kozlyk-u-vbranni.webp','assets/el/ukr/kozlyk-z-bantom.webp','assets/el/ukr/shchedrivnytsia.webp','assets/el/ukr/solomiana-lialka.webp','assets/el/ukr/tserkva-v-snihu.webp','assets/el/ukr/yanhol-iz-zirkoiu.webp','assets/el/ukr/yanholiatko-z-likhtarykom.webp','assets/el/zyma/hnom-vitaietsia.webp','assets/el/zyma/hnom-z-likhtarem.webp','assets/el/zyma/hnom-z-podarunkom.webp','assets/el/zyma/hnom-z-vohnykom.webp','assets/el/zyma/hnom-z-yalynkoiu.webp','assets/el/zyma/kit-z-podarunkom.webp','assets/el/zyma/koshenia-z-dzvinochkom.webp','assets/el/zyma/yolskyi-kit.webp','assets/bg/den-narodzhennia-sq.webp','assets/bg/den-narodzhennia-story.webp','assets/bg/kokhannia-sq.webp','assets/bg/kokhannia-story.webp','assets/bg/ranok-sq.webp','assets/bg/ranok-story.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VER).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VER).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 // Сторінка: спершу мережа, щоб оновлення приходили одразу; без інтернету береться збережена копія.
 if(r.mode==='navigate'||r.url.endsWith('/index.html')){e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(VER).then(c=>c.put('./',cp))}return res}).catch(()=>caches.match('./',{ignoreSearch:true})));return}
 // Шрифти й іконки: спершу збережені.
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)))});
