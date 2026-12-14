/* Build prepends VERSION, FILES, and cache scope. No user data is cached. */
const scope = self.registration.scope;
const prefix = 'kidsplay-web:' + scope + ':';
const cacheName = prefix + VERSION;
const urls = FILES.map(file => new URL(file.path, scope).href);
const admitted = new Set(urls);
const home = new URL('index.html', scope).href;
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    try {
      // Bound concurrent requests on modest connections; never activate a partial release.
      for (let i = 0; i < urls.length; i += 12) {
        const batch = FILES.slice(i, i + 12);
        await cache.addAll(batch.map(file => new Request(new URL(file.path, scope), { cache: 'reload', credentials: 'omit', integrity: file.integrity })));
      }
    } catch (error) {
      await caches.delete(cacheName);
      throw error;
    }
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
async function cachedResponse(request, key) {
  const cache = await caches.open(cacheName);
  const response = await cache.match(key);
  if (!response) return fetch(request);
  const range = request.headers.get('range');
  if (!range) return response;
  // Media elements can request a byte range even while offline.
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!match || (!match[1] && !match[2])) return new Response(null, { status: 416 });
  const body = await response.arrayBuffer();
  const start = match[1] ? Number(match[1]) : Math.max(0, body.byteLength - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), body.byteLength - 1) : body.byteLength - 1;
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start > end || start >= body.byteLength) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + body.byteLength } });
  }
  return new Response(body.slice(start, end + 1), { status: 206, headers: {
    'Content-Type': response.headers.get('content-type') || 'application/octet-stream',
    'Content-Range': 'bytes ' + start + '-' + end + '/' + body.byteLength,
    'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes'
  } });
}
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  // No arbitrary network responses, query strings, cross-origin data or user content.
  if (url.search || url.origin !== self.location.origin) return;
  const key = url.href === scope ? home : url.href;
  if (admitted.has(key)) event.respondWith(cachedResponse(request, key));
});
