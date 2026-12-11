// Baut die App aus src/ in den Repository-Root (wird von GitHub Pages ausgeliefert).
// Aufruf: node src/build.js
const fs = require('fs');
const path = require('path');
const SRC = __dirname, OUT = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(SRC, f));
const b64 = (f) => 'data:image/jpeg;base64,' + read('assets/' + f).toString('base64');
const js = read('jspdf.umd.min.js').toString('utf8').replace(/<\/script/gi, '<\\/script');

const html = read('app.html').toString('utf8')
  .replace('/*JSPDF*/', () => js)
  .replace('%%KOPF%%', b64('kopf.jpg'))
  .replace('%%TUEV%%', b64('tuev.jpg'))
  .replace('<!--PWA-->', '<link rel="manifest" href="manifest.json">\n<link rel="icon" href="icon-192.png">\n<link rel="apple-touch-icon" href="icon-192.png">');
fs.writeFileSync(path.join(OUT, 'index.html'), html);

fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify({
  name: 'Fricke Leihwagen', short_name: 'Leihwagen', start_url: './', scope: './', display: 'standalone',
  background_color: '#f3f5f8', theme_color: '#003366',
  icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' }],
}, null, 2) + '\n');

// Cache-Version aus dem Inhalt: ändert sich nur, wenn sich die App ändert
const ver = require('crypto').createHash('sha256').update(html).digest('hex').slice(0, 12);
fs.writeFileSync(path.join(OUT, 'sw.js'), `// Offline-Betrieb: erst Netz (für Updates), sonst Cache
const C = 'leihwagen-${ver}';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then((r) => { const cp = r.clone(); caches.open(C).then((c) => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('./index.html'))));
});
`);
for (const n of [192, 512]) fs.copyFileSync(path.join(SRC, `assets/icon-${n}.png`), path.join(OUT, `icon-${n}.png`));
console.log('Build fertig: index.html, manifest.json, sw.js, Icons');
