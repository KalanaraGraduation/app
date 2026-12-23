const C='kalanara-v5';
const A=['./','index.html','invoice.html','manifest.webmanifest','html2canvas.min.js','jspdf.umd.min.js','plus-jakarta-sans.woff2','cormorant-garamond-500.woff2','cormorant-garamond-600.woff2','jost-400.woff2','jost-500.woff2','montserrat.woff2','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='kln-ics').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>{
  const n=fetch(e.request).then(res=>{if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res}).catch(()=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()));
  return r||n}))});
