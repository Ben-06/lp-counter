'use strict';

const cachePrefix = 'lp-counter-shell:';
const cacheName = `${cachePrefix}${self.registration.scope}:v5`;
const shell = ['./', './index.html', './manifest.webmanifest', './icon.svg',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
const shellURLs = new Set(shell.map(path => new URL(path, self.registration.scope).href));
const htmlURL = new URL('./index.html', self.registration.scope).href;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll([...shellURLs].map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const versions = await caches.keys();
    const scopePrefix = `${cachePrefix}${self.registration.scope}:`;
    await Promise.all(versions.filter(key => key.startsWith(scopePrefix) && key !== cacheName)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  if (!shellURLs.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    if (event.request.mode === 'navigate' && (url.href === self.registration.scope || url.href === htmlURL)) {
      let response;
      try {
        response = await fetch(event.request, { cache: 'no-cache' });
      } catch {}
      if (response?.ok) {
        await cache.put(htmlURL, response.clone()).catch(() => {});
        return response;
      }
      return (await cache.match(htmlURL)) || response || Response.error();
    }
    return (await cache.match(url.href)) || fetch(event.request);
  })());
});
