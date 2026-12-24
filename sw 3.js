const C='shotrun-v4';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add(new Request('shotrun.html',{cache:'reload'})).then(()=>c.add('fun.html').catch(()=>{}))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!=location.origin||e.request.method!='GET')return;
const key=u.pathname.split('/').pop();if(key!='shotrun.html'&&key!='fun.html')return;
e.respondWith(caches.open(C).then(c=>c.match(key).then(hit=>{const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(key,r.clone());return r});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net})))});
