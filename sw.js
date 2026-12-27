// Keeps the app opening without internet. Always takes the newest version when online.
const C='mehdis-18',FILES=['./','video.html','manifest.webmanifest','icon-512.png','bg-tall.jpg','bg-wide.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mehdis-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const key=r.mode==='navigate'?r.url.split(/[?#]/)[0]:r;
  e.respondWith((r.mode==='navigate'?fetch(r.url,{cache:'no-cache'}):fetch(r)).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,y)))}return x}).catch(()=>caches.match(key).then(x=>x||Response.error())));
});
