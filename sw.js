/* FORJA · service worker (uso offline e atualização).
   IMPORTANTE: sempre que publicar mudanças no app, aumente o número de VERSAO abaixo. */
const VERSAO = 'forja-v1.27.0';
const IMG_CACHE = 'forja-img';
// Imagens redesenhadas: saem do cache para o celular baixar a versão nova.
const TROCADAS = ['polichinelo','agachsalto','skater','pularcorda','tuckjump'];

const BASE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/app.css',
  'js/imagens.js',
  'js/storage.js',
  'js/app.js',
  'js/pwa.js',
  'fonts/sora-latin-wght-normal.woff2',
  'fonts/sora-latin-ext-wght-normal.woff2',
  'fonts/manrope-latin-wght-normal.woff2',
  'fonts/manrope-latin-ext-wght-normal.woff2',
  'img/icons/icon-192.png',
  'img/icons/favicon-48.png',
  'img/brand/logo.webp',
  'img/brand/mapa.png',
  'img/brand/capa.webp',
  'img/brand/ban_treino.webp',
  'img/brand/ban_personal.webp',
  'img/brand/ban_cardio.webp',
  'img/brand/ban_alim.webp',
  'img/brand/sp_abdomen.webp',
  'img/brand/sp_antebraco.webp',
  'img/brand/sp_basicos.webp',
  'img/brand/sp_bracos.webp',
  'img/brand/sp_costas.webp',
  'img/brand/sp_ombros.webp',
  'img/brand/sp_panturrilha.webp',
  'img/brand/sp_peito.webp',
  'img/brand/sp_pernas.webp',
  'img/brand/sp_posterior.webp',
  'img/brand/sp_trapezio.webp',
  'img/brand/sp_vshape.webp'
];

// A versão nova assume na hora, sem esperar o usuário tocar em "Atualizar".
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(BASE.map(u => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSAO && k !== IMG_CACHE) await caches.delete(k);
    try { const ic = await caches.open(IMG_CACHE); for (const req of await ic.keys()) if (TROCADAS.some(id => req.url.includes('/img/ex/' + id + '-'))) await ic.delete(req); } catch (err) {}
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => { if (e.data === 'atualizar') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // Imagens dos exercícios: do cache primeiro; baixa e guarda na primeira vez.
  if (url.pathname.includes('/img/ex/')) {
    e.respondWith((async () => {
      const c = await caches.open(IMG_CACHE);
      const hit = await c.match(req, { ignoreSearch: true });
      if (hit) return hit;
      const r = await fetch(req);
      if (r.ok) c.put(req, r.clone());
      return r;
    })());
    return;
  }

  // Página: tenta a internet primeiro (pega a versão nova); sem sinal, usa a guardada.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('index.html')));
    return;
  }

  // Demais arquivos: versão guardada; se não estiver lá, internet.
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req)));
});
