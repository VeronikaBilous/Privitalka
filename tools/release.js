// Привіталка: підготовка релізу для керованих оновлень.
//
//   node tools/release.js          оновити version.json, якщо змінилися файли застосунку
//   node tools/release.js --check  лише перевірити, що version.json відповідає файлам (нічого не записує)
//
// Перед запуском допиши в tools/release-notes.json 1–3 рядки змін українською ("uk") й англійською ("en"),
// однакової кількості. Скрипт рахує контрольні суми й розміри файлів застосунку (так, як їх віддає GitHub Pages:
// з переносами рядків, як у репозиторії, текстові файли стиснуті), підвищує номер версії, переносить зміни в історію
// й очищає release-notes.json. Картинки з assets/ не входять у застосунок (вони кешуються окремо), але якщо
// картинку замінено під тією самою назвою, вона потрапить у перелік "art", і застосунок видалить її стару копію.
'use strict';
const fs=require('fs'),path=require('path'),zlib=require('zlib'),crypto=require('crypto'),vm=require('vm'),{execFileSync}=require('child_process');
const ROOT=path.resolve(__dirname,'..'),R=p=>path.join(ROOT,p);
const CHECK=process.argv.includes('--check');
const KEEP=20; // скільки версій історії змін зберігати

// Файли застосунку: усе, що потрібно для роботи без інтернету, крім картинок.
function shellFiles(){const list=['index.html','manifest.webmanifest','manifest-en.webmanifest','lang/uk.js','lang/en.js','fonts/fonts.css'];
 for(const d of['fonts','icons'])for(const f of fs.readdirSync(R(d)).sort())if(/\.(woff2|png)$/.test(f))list.push(d+'/'+f);return list}
const TEXT=/\.(html|js|css|json|webmanifest|txt|svg)$/;
// Вміст файлу так, як його збереже git (і віддасть GitHub Pages): з урахуванням перетворення переносів рядків.
function served(p){const id=execFileSync('git',['hash-object','-w','--path='+p,p],{cwd:ROOT,stdio:['ignore','pipe','ignore']}).toString().trim();return execFileSync('git',['cat-file','blob',id],{cwd:ROOT,maxBuffer:64<<20})}
const hash=b=>crypto.createHash('sha256').update(b).digest('hex').slice(0,16);
const info=p=>{const b=served(p);return{h:hash(b),s:TEXT.test(p)?zlib.gzipSync(b,{level:9}).length:b.length}};
const readJSON=(p,d)=>{try{return JSON.parse(fs.readFileSync(R(p),'utf8'))}catch(e){return d}};
const fail=m=>{console.error('ПОМИЛКА: '+m);process.exit(1)};

// Словники: однакові ключі інтерфейсу в обох мовах.
function checkLang(){const ctx={window:{}};vm.createContext(ctx);for(const f of['lang/uk.js','lang/en.js'])vm.runInContext(fs.readFileSync(R(f),'utf8').replace(/^window\.I18N=window\.I18N\|\|\{\};/m,'var I18N=window.I18N=window.I18N||{};'),ctx);
 const I=ctx.window.I18N,a=Object.keys(I.uk.ui),b=Object.keys(I.en.ui),miss=[...a.filter(k=>!b.includes(k)).map(k=>'en: '+k),...b.filter(k=>!a.includes(k)).map(k=>'uk: '+k)];
 if(miss.length)fail('у словниках бракує ключів: '+miss.join(', '))}

function artHashes(){const out={};const walk=d=>{for(const f of fs.readdirSync(R(d),{withFileTypes:true})){const p=d+'/'+f.name;if(f.isDirectory())walk(p);else out[p]=hash(fs.readFileSync(R(p)))}};walk('assets');return out}

checkLang();
const prev=readJSON('version.json',null);
const files={};for(const p of shellFiles())files[p]=info(p);
const sw=info('sw.js');
const changed=Object.keys(files).filter(p=>!prev||!prev.files[p]||prev.files[p].h!==files[p].h);
const removed=prev?Object.keys(prev.files).filter(p=>!files[p]):[];
const swChanged=!prev||!prev.sw||prev.sw.h!==sw.h;
const oldArt=readJSON('tools/art-hashes.json',{}),art=artHashes();
const replaced=Object.keys(art).filter(p=>oldArt[p]&&oldArt[p]!==art[p]);
const dirty=changed.length||removed.length||swChanged||replaced.length;

if(CHECK){if(dirty){console.error('version.json застарів. Змінено: '+[...changed,...removed,...(swChanged?['sw.js']:[]),...replaced].join(', ')+'\nЗапусти: node tools/release.js');process.exit(1)}console.log('version.json актуальний (версія '+prev.v+').');process.exit(0)}
if(!dirty){console.log('Файли застосунку не змінилися: version.json лишається версією '+(prev?prev.v:'—')+'.');process.exit(0)}

const notes=readJSON('tools/release-notes.json',{uk:[],en:[]}),uk=(notes.uk||[]).filter(Boolean),en=(notes.en||[]).filter(Boolean);
if(!uk.length||!en.length)fail('допиши зміни в tools/release-notes.json українською ("uk") й англійською ("en").');
if(uk.length!==en.length)fail('у tools/release-notes.json різна кількість рядків: uk '+uk.length+', en '+en.length+'.');

const v=(prev?prev.v:0)+1,date=new Date().toISOString().slice(0,10);
const out={v,date,files,sw,
 notes:[{v,date,uk,en},...(prev?prev.notes:[])].slice(0,KEEP),
 art:[...(replaced.length?[{v,paths:replaced}]:[]),...(prev&&prev.art?prev.art:[])].filter(a=>a.v>v-KEEP)};
fs.writeFileSync(R('version.json'),JSON.stringify(out,null,1)+'\n');
fs.writeFileSync(R('tools/art-hashes.json'),JSON.stringify(art,null,1)+'\n');
fs.writeFileSync(R('tools/release-notes.json'),JSON.stringify({uk:[],en:[]},null,1)+'\n');
const kb=n=>Math.round(n/102.4)/10+' КБ';
console.log('Версія '+v+' ('+date+').');
console.log('Змінені файли: '+([...changed,...(swChanged?['sw.js']:[])].join(', ')||'—'));
if(removed.length)console.log('Прибрані файли: '+removed.join(', '));
if(replaced.length)console.log('Замінені картинки: '+replaced.join(', '));
if(prev)console.log('Оновлення з версії '+prev.v+': ≈ '+kb(changed.reduce((a,p)=>a+files[p].s,0)+(swChanged?sw.s:0)));
