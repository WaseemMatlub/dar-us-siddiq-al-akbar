const COVERS="t_tahawiyya t_ridwi t_umm t_nur t_ajurrum t_arbain t_jawhara t_fiqhakbar t_quduri t_maraqi t_shashi t_qatr t_riyad t_muslim t_burda t_majalla t_kanz t_jalalayn t_hidaya t_mughni t_iqtisad t_bukhari t_shamail t_fusul t_jazariyya t_nuryaqin t_tamhid t_ibnhisham t_nahwmir t_azhari t_miatamil t_hidayatnahw t_hikam t_adhkar t_tibyan t_munqidh t_ikhtiyar t_tuhfa t_shatibiyya t_usul_sarakhsi t_mizan_usul t_nasafi t_tabyin t_badai t_radd t_mabsut t_ayyuha t_nawawi_seerah t_nihaya_fitan t_fitan t_nuzha t_bayquniyya t_tajrid t_qisas t_tarikh_khulafa t_bidaya t_taarruf t_kashf t_qut t_ghunya t_alfiyya t_risala t_kafiya t_maqamat t_mukhtar t_maqayis t_manar t_shifa t_tadhkira t_baydawi t_mukhtasar t_milal t_ihya t_tawdih t_muwatta t_abudawud t_tirmidhi t_nasai t_ibnmajah t_talkhis t_lubb t_isaghuji t_tarifat t_mishkat t_husn_maqsid t_sharhmaani signs w_verbs1 w_quran juz_amma irab".split(" ").map(i=>"data/covers/s/"+i+".webp");
const V="ihsan-a42e2ea86c", D="ihsan-data", F="ihsan-fonts";
const CORE=["./","index.html","manifest.json","icon-192.png","icon-512.png","icon-maskable-192.png","icon-maskable-512.png","apple-touch-icon.png","favicon.png","logo-256.png","data/meta.json"];
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(x){d={title:"Dār-uṣ-Ṣiddīq al-Akbar",body:e.data?e.data.text():""}} e.waitUntil(self.registration.showNotification(d.title||"Dār aṣ-Ṣiddīq",{body:d.body||"",icon:"icon-192.png",badge:"icon-192.png",tag:"streak"}))});
self.addEventListener("notificationclick",e=>{e.notification.close(); e.waitUntil(clients.matchAll({type:"window"}).then(ws=>{for(const w of ws){if("focus" in w) return w.focus()} return clients.openWindow("./")}))});
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>caches.open(D)).then(c=>c.addAll(["data/learn.json?v=9a30bab7","data/guides.json","data/salawat.json","data/duas.json","data/stories.json","data/games.json","data/games2.json","data/answers.json","data/dalail.json","data/terms.json","data/qasaid.json","data/quotes.json","data/decks/fard_aqeedah.json","data/decks/fard_tahara.json","data/decks/fard_salah.json","data/decks/fard_sawm.json","data/decks/fard_zakat.json"]).catch(()=>{}).then(()=>Promise.all(COVERS.map(u=>c.match(u).then(h=>h||c.add(u)).catch(()=>{}))))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("ihsan-")&&![V,D,F].includes(k)).map(k=>caches.delete(k))))
  .then(()=>caches.open(D)).then(c=>c.keys().then(rs=>Promise.all(rs.filter(q=>/learn\.json\?v=/.test(q.url)&&!q.url.includes("v=9a30bab7")).map(q=>c.delete(q))))).then(()=>self.clients.claim()))});
/* Three stores: V = the app itself (replaced on each update), D = lessons, books and audio (kept across updates, refreshed in the background),
   F = fonts. So anything learnt or saved for offline stays available without internet. */
// a file already checked since the app opened is not asked for again
const SEEN=new Set();
// iPhones ask for sound in pieces: keep the whole file and hand over the piece asked for, so it also plays without internet
async function sound(r,u){ const key=u.origin+u.pathname,c=await caches.open(D); let h=await c.match(key); if(!h){ const n=await fetch(key); if(!n.ok) return n; if(n.status===200) await c.put(key,n.clone()).catch(()=>{}); h=n; }
  const g=/bytes=(\d+)-(\d*)/.exec(r.headers.get("range")||""); if(!g) return h; const b=await h.arrayBuffer(),s=+g[1],e=g[2]?Math.min(+g[2],b.byteLength-1):b.byteLength-1;
  return new Response(b.slice(s,e+1),{status:206,headers:{"Content-Type":h.headers.get("Content-Type")||"audio/mpeg","Content-Range":`bytes ${s}-${e}/${b.byteLength}`,"Accept-Ranges":"bytes","Content-Length":String(e-s+1)}}); }
// lessons and books are kept zipped; if a saved copy is ever damaged it is thrown away and fetched again
async function keep(c,key,res){ try{ if(typeof CompressionStream==="undefined"||!/\.json/.test(key)) return await c.put(key,res); const b=await new Response(res.body.pipeThrough(new CompressionStream("gzip"))).arrayBuffer(); await c.put(key,new Response(b,{headers:{"Content-Type":"application/json","x-z":"1"}})); }catch(e){} }
async function saved(c,key){ const h=await c.match(key).catch(()=>null); if(!h) return null; if(!h.headers.get("x-z")) return h; try{ const b=await new Response(h.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(); return new Response(b,{headers:{"Content-Type":"application/json"}}); }catch(e){ await c.delete(key).catch(()=>{}); return null; } }
async function data(r,u){ const v=/[?&]v=/.test(u.search)?u.search:"",key=u.origin+u.pathname+v; let c; try{ c=await caches.open(D); }catch(e){ return fetch(r); }
  const hit=await saved(c,key)||(v?await saved(c,u.origin+u.pathname):null), net=()=>fetch(r).then(res=>{ if(res.ok&&res.status===200) keep(c,key,res.clone()); return res; });
  if(hit){ if(!SEEN.has(key)){ SEEN.add(key); net().catch(()=>{}); } return hit; } return net(); }
self.addEventListener("fetch",e=>{const r=e.request; if(r.method!=="GET") return; const u=new URL(r.url);
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){ e.respondWith(caches.open(F).then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==="opaque")c.put(r,res.clone());return res})))); return; }
  if(u.origin!==location.origin||u.searchParams.has("dl")) return;
  if(u.pathname.endsWith("config.json")) return;
  if(r.mode==="navigate"||r.destination==="document"){ const net=fetch(r.url,{cache:"no-cache",credentials:"same-origin"}).then(res=>{if(res.ok)caches.open(V).then(c=>c.put("index.html",res.clone()));return res});
    e.respondWith(Promise.race([net.catch(()=>null),new Promise(ok=>setTimeout(()=>ok(null),1500))]).then(res=>res||caches.match("index.html").then(hit=>hit||net))); return; }
  if(u.pathname.endsWith("fixes.json")){ e.respondWith(fetch(r).then(res=>{caches.open(D).then(c=>c.put(u.pathname,res.clone()));return res}).catch(()=>caches.match(u.pathname))); return; }
  if(/\/audio\//.test(u.pathname)){ e.respondWith(sound(r,u)); return; }
  if(/\/data\//.test(u.pathname)){ e.respondWith(data(r,u)); return; }
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok)caches.open(V).then(c=>c.put(r,res.clone()));return res})))});
