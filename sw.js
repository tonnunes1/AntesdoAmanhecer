// Antes do Amanhecer — Service Worker (PWA)
// Cache-first para o jogo: tudo é um único HTML + manifest + ícones.
// IMPORTANTE: ao publicar mudanças no jogo, incremente o sufixo -vN abaixo
// para que o novo service worker limpe o cache antigo e baixe a nova versão.
const CACHE_NAME = 'antes-do-amanhecer-v3';
const ASSETS = [
  './',
  './index.html',
  './antes_do_amanhecer_prot_tipo_digital.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          // Cache cópias bem-sucedidas de navegação e assets locais
          if (res.ok && (req.mode === 'navigate' || new URL(req.url).origin === self.location.origin)) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => {
          // Offline: fallback para a página principal em navegações
          if (req.mode === 'navigate') {
            return caches.match('./antes_do_amanhecer_prot_tipo_digital.html');
          }
          return Response.error();
        });
    })
  );
});
