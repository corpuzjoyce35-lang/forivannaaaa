const CACHE_NAME = 'a-tiny-universe-v1';
const FILES_TO_CACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './ivanna-icon.jpeg',
  './cute_hug.gif',
  './ivanna-1.jpg',
  './ivanna-2.jpg',
  './ivanna-3.jpg',
  './ivanna-4.jpg',
  './ivanna-5.jpg',
  './ivanna-6.jpg'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE)));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
