const C='kalanara-v6';
const A=['./','index.html','invoice.html','manifest.webmanifest','html2canvas.min.js','jspdf.umd.min.js','plus-jakarta-sans.woff2','cormorant-garamond-500.woff2','cormorant-garamond-600.woff2','jost-400.woff2','jost-500.woff2','montserrat.woff2','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>r.ok&&c.put(u,r)).catch(()=>{}))))); self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='kln-ics').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 const u=new URL(q.url);if(u.origin!==location.origin)return;
 if(u.pathname.indexOf('/ics/')>-1){e.respondWith(caches.match(q).then(r=>r||fetch(q)));return}
 e.respondWith(Promise.race([fetch(q,{cache:'no-cache'}),new Promise((_,no)=>setTimeout(no,4000))]).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(q,cp))}return res}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==='navigate'?caches.match('index.html'):Response.error()))))});
