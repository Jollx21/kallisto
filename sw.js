// Seite: erst Netz, damit Updates sofort kommen, ohne Netz der letzte Stand. Schriften und Icons aus dem Speicher
const N='kallisto-80ffcce3e6',SF='kallisto-schrift';
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==N&&n!==SF).map(n=>caches.delete(n)))).then(()=>self.clients.claim()).then(()=>self.clients.matchAll()).then(l=>l.forEach(c=>c.postMessage({v:'80ffcce3e6'})))));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith(Promise.race([fetch(r.url,{cache:'no-cache'}).then(a=>{if(a.ok){const k=a.clone();caches.open(N).then(c=>c.put('./',k));}return a;}),new Promise((_,f)=>setTimeout(f,6000))]).catch(()=>caches.match('./').then(a=>a||fetch(r))));return;}
 if(u.host.endsWith('gstatic.com')||u.host==='fonts.googleapis.com'){e.respondWith(caches.open(SF).then(c=>c.match(r).then(a=>a||fetch(r).then(b=>{if(b.ok)c.put(r,b.clone());return b;}))));return;}
 if(u.origin===location.origin)e.respondWith(caches.match(r).then(a=>a||fetch(r)));});