/**
 * LangRings Service Worker
 * 离线缓存策略：核心资源预缓存（cache-first），页面导航 network-first 回退缓存。
 * 修改资源后请更新 CACHE 版本号。
 */
var CACHE = 'langrings-v2';

var CORE = [
  'index.html', 'detail.html', 'network.html', 'search.html', 'compare.html', 'routes.html',
  'css/style.css', 'css/network.css', 'css/search.css', 'css/compare.css', 'css/routes.css',
  'languages/bundle.js',
  'js/data.js', 'js/main.js', 'js/timeline.js', 'js/detail.js', 'js/viz.js', 'js/highlight.js',
  'js/progress.js', 'js/today.js', 'js/theme.js', 'js/enhance.js', 'js/network.js', 'js/search.js',
  'js/compare.js', 'js/routes.js',
  'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      // 逐个添加，任一文件缺失不影响整体安装
      return Promise.all(CORE.map(function (url) {
        return c.add(new Request(url, { cache: 'reload' })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // 页面导航：network-first，离线回退缓存首页
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          return hit || caches.match('index.html');
        });
      })
    );
    return;
  }

  // 静态资源：cache-first，命中即返回，未命中则网络拉取并缓存
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    })
  );
});
