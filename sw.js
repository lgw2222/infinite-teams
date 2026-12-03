const C='team-hub-v1',IMG='team-hub-img-v1';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('team-hub')&&k!==C&&k!==IMG).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(/\.mp4($|\?)/i.test(u.pathname)||r.headers.has('range'))return;
 if(/\.(png|jpe?g|svg|webp|gif)$/i.test(u.pathname)||u.hostname.endsWith('espncdn.com')||u.hostname.includes('bsky.app')&&u.pathname.includes('/img/')){
  e.respondWith(caches.open(IMG).then(async c=>{const hit=await c.match(r);if(hit)return hit;try{const res=await fetch(r);if(res.ok||res.type==='opaque')c.put(r,res.clone());return res;}catch(err){return Response.error();}}));return;}
 e.respondWith(fetch(r).then(res=>{if(res.ok){const cl=res.clone();caches.open(C).then(c=>c.put(r,cl));}return res;})
  .catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('./index.html'):Response.error()))));});
