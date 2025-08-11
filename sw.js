
const CACHE='alex-trainer-v1';
const ASSETS=['./','./index.html','./styles.css','./app.js','./data.json','./manifest.json','./assets/icon-192.png','./assets/icon-512.png','./assets/beep.wav'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
