// Service worker de GAME TCAE 0.6.0: guarda la página y los modelos para abrir el juego sin conexión.
const CACHE = 'game-tcae-0.6.0-08158b49f9';
const ARCHIVOS = ["./","index.html","manifest.webmanifest","assets/personajes/animaciones.glb","assets/personajes/cuerpo_hombre.glb","assets/personajes/cuerpo_mujer.glb","assets/personajes/pelo_beard.glb","assets/personajes/pelo_bob.glb","assets/personajes/pelo_buns.glb","assets/personajes/pelo_buzzed.glb","assets/personajes/pelo_dreads.glb","assets/personajes/pelo_long.glb","assets/personajes/pelo_moustache.glb","assets/personajes/pelo_ponytail.glb","assets/personajes/pelo_simpleparted.glb","assets/personajes/pelo_slickback.glb","assets/academia/corazon.glb","assets/academia/esqueleto.glb","icons/apple-touch-icon.png","icons/favicon.ico","icons/icono-16.png","icons/icono-192.png","icons/icono-32.png","icons/icono-48.png","icons/icono-512.png","icons/icono-maskable-512.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const esPagina = e.request.mode === 'navigate';
  // la página: primero la red (para recibir versiones nuevas), y si no hay conexión, la copia guardada
  if (esPagina) { e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put('index.html', c)); return r; }).catch(() => caches.match('index.html'))); return; }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
