// Saves the game so it runs with no internet. Change the version after editing any file.
const CACHE='sand-drifter-v36';
const LOCAL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const THREE_URL='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{
 await c.addAll(LOCAL);await c.put(THREE_URL,await fetch(THREE_URL,{mode:'no-cors'}));self.skipWaiting()})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
