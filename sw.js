const CACHE_NAME = 'sar-trivial-v1';
const assets = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './questions.js',
  './manifest.json',
  './logo.jpg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(assets)));
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});