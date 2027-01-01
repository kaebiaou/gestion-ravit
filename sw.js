/* Hors ligne : changer VERSION à chaque mise à jour des fichiers. */
const VERSION='ravit-3';
const APP=['./','ocr.js','xlsx.js','icons.js','sync.js','manifest.webmanifest','icon-192.png','icon-512.png','fonts/archivo.woff2'];
const BIG=['ocr/tesseract.min.js','ocr/worker.min.js','ocr/tesseract-core-simd-lstm.wasm.js','ocr/fra.traineddata.gz'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(APP)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('ravit-')&&k!==VERSION)await caches.delete(k);await self.clients.claim();
  const c=await caches.open(VERSION);c.addAll(BIG).catch(()=>{})})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(VERSION);
    if(r.mode==='navigate'){try{const n=await fetch(r,{signal:AbortSignal.timeout(4000)});if(n.ok)c.put('./',n.clone());return n}catch{return(await c.match('./'))||Response.error()}}
    const h=await c.match(r,{ignoreSearch:true});if(h)return h;const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n})())});
