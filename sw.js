// Привіталка: робота без інтернету.
// Словники мов (lang/) беруться спершу з мережі, як і сторінка, тож оновлення перекладів приходять одразу.
// VER: сторінка, шрифти й іконки, зберігаються одразу. Зміни VER, коли змінюєш шрифти чи іконки, і додай нові файли до FILES.
// ART: картинки з assets/, зберігаються, коли їх уперше показали або коли відкрили тему (keepTheme в index.html).
// Зміни ART, якщо замінюєш картинку під тією самою назвою файлу.
const VER='pryvitalka-v8',ART='pryvitalka-art-1';
const FILES=['./','index.html','manifest.webmanifest','manifest-en.webmanifest','lang/uk.js','lang/en.js','fonts/fonts.css',
 'fonts/Unbounded-cyrillic.woff2','fonts/Unbounded-cyrillic-ext.woff2','fonts/Unbounded-latin.woff2',
 'fonts/Manrope-cyrillic.woff2','fonts/Manrope-cyrillic-ext.woff2','fonts/Manrope-latin.woff2',
 'fonts/PlayfairDisplay-cyrillic.woff2','fonts/PlayfairDisplay-latin.woff2',
 'fonts/Caveat-cyrillic.woff2','fonts/Caveat-cyrillic-ext.woff2','fonts/Caveat-latin.woff2',
 'fonts/GreatVibes-cyrillic.woff2','fonts/GreatVibes-cyrillic-ext.woff2','fonts/GreatVibes-latin.woff2','fonts/FixelDisplay-Bold.woff2',
 'icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','icons/favicon-48.png','icons/icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VER).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VER&&k!==ART).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 // Сторінка: спершу мережа, щоб оновлення приходили одразу; без інтернету береться збережена копія.
 if(new URL(r.url).pathname.includes('/lang/')){e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(VER).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})));return}
 // Сторінка-прев'ю en/ лише пересилає в застосунок: її не можна зберігати замість самої сторінки.
 if(r.mode==='navigate'&&/\/en\/(index\.html)?$/.test(new URL(r.url).pathname)){e.respondWith(fetch(r).catch(()=>Response.redirect(new URL('../?lang=en',r.url).href,302)));return}
 if(r.mode==='navigate'||r.url.endsWith('/index.html')){e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(VER).then(c=>c.put('./',cp))}return res}).catch(()=>caches.match('./',{ignoreSearch:true})));return}
 // Картинки: спершу збережені; нові завантажуються й зберігаються.
 if(new URL(r.url).pathname.includes('/assets/')){e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(ART).then(c=>c.put(r,cp))}return res})));return}
 // Шрифти й іконки: спершу збережені.
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)))});
