'use strict';
const cacheName = 'lo-fi-fish-shell-v2';
const shell = [
  './', './style.css?v=install', './reef.js?v=garden-details', './fish.svg',
  './bgm-tracks.js?v=install', './sound.js?v=install', './app.js?v=mobile-audio',
  './ambience.js?v=mobile-audio', './install.js', './manifest.webmanifest',
  './icon-192.png', './icon-512.png',
  ...['river', 'marsh', 'pond', 'goldfish', 'medaka', 'koiGarden', 'giverny']
    .map(name => './scenery/' + name + '.png?v=garden-details'),
  './scenery/garden-bridge.png', './scenery/giverny-leaves.png'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(shell)));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('lo-fi-fish-shell-') && key !== cacheName)
      .map(key => caches.delete(key))
  )));
});
const shellUrls = new Set(shell.map(path => new URL(path, self.location.href).href));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() =>
      caches.open(cacheName).then(cache => cache.match(new URL('./', self.location.href).href))
    ));
  } else if (shellUrls.has(request.url)) {
    event.respondWith(fetch(request).catch(() => caches.open(cacheName).then(cache => cache.match(request))));
  }
});
