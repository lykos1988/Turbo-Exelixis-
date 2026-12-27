self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open('te1').then(function(c){return c.add('./index.html')}))});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).catch(function(){return caches.match(e.request).then(function(r){return r||caches.match('./index.html')})}))});
