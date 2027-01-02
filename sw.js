/* 사단법인 디티에스행복들고나 · 경계선지능 통합 플랫폼 — Service Worker
 *
 * · 껍데기(HTML·manifest·아이콘·og 이미지): 네트워크 우선, 오프라인·느린 망에서는 캐시로 즉시 표시
 * · 그 밖의 같은 출처 정적 자원: 캐시를 먼저 쓰고 뒤에서 조용히 최신본으로 갱신(stale-while-revalidate)
 * · 외부 요청(뉴스룸·릴레이·공식 홈페이지)은 가로채지 않는다.
 * · 내용을 크게 바꿔 배포할 때는 아래 CACHE_NAME 버전 이름만 올리면 된다.
 */
var CACHE_NAME = 'dtshappy-platform-v1.5.0-2027-01-02';
var NETWORK_TIMEOUT = 2500;
var SHELL = [
  './',
  './index.html',
  './esg/index.html',
  './stories/index.html',
  './newsletter/2027-01/index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon-180.png',
  './favicon-192.png',
  './og-image.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(SHELL);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function withTimeout(promise, ms) {
  return new Promise(function (resolve, reject) {
    var timer = setTimeout(function () { reject(new Error('timeout')); }, ms);
    promise.then(function (v) { clearTimeout(timer); resolve(v); },
                 function (e) { clearTimeout(timer); reject(e); });
  });
}

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  var isNavigate = req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') !== -1;

  if (isNavigate) {
    event.respondWith(
      withTimeout(fetch(req), NETWORK_TIMEOUT).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          if (hit) return hit;
          var alt = null;
          if (/\/stories\/?$/.test(url.pathname)) alt = './stories/index.html';
          else if (/\/esg\/?$/.test(url.pathname)) alt = './esg/index.html';
          else if (/\/newsletter\/2027-01\/?$/.test(url.pathname)) alt = './newsletter/2027-01/index.html';
          return (alt ? caches.match(alt) : Promise.resolve(null)).then(function (h) {
            return h || caches.match('./index.html') || caches.match('./') || new Response('오프라인 상태입니다.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
          });
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
