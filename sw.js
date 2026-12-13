// Guarda o site no celular para abrir rápido, mesmo com internet fraca.
// Sempre busca a versão nova na internet primeiro; o que está guardado só é usado sem internet.
const CACHE = 'bulkinkexpress-v16';
const FILES = ['./', './index.html', './manifest.webmanifest', './logo.svg', './icone.svg', './icon-192.png', './icon-512.png', './icon-180.png', './fotos/l1250.webp', './fotos/l3150.webp', './fotos/l3250.webp', './fotos/cabeca-impressao.webp'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => fetch(f, {cache: 'reload'}).then(r => r.ok && c.put(f, r)).catch(() => {})))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('bulkinkexpress') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const fresh = req.mode === 'navigate' ? new Request(req.url, {cache: 'no-store'}) : new Request(req, {cache: 'no-cache'});
  e.respondWith(fetch(fresh).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; })
    .catch(() => caches.match(req).then(m => m || caches.match('./index.html'))));
});
