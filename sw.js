"use strict";
/* The Holy Shelf service worker.
   Bump CACHE when app.js?v= or style.css?v= changes in index.html,
   so old shells are dropped on activate. */
const CACHE = "holy-shelf-v212";
const SHELL = [
  "./",
  "index.html",
  "app.js?v=212",
  "style.css?v=12",
  "manifest.webmanifest",
  "icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // fonts/CDN/model: network only

  const path = url.pathname;
  const isData = path.includes("/data/");
  const isShell = req.mode === "navigate" ||
    /\/(index\.html|app\.js|style\.css|manifest\.webmanifest|icon\.svg)$/.test(path) ||
    path.endsWith("/holy-shelf/");

  if (isData) {
    // Books + meaning fragments: cache-first, saved after first read so
    // they work offline. Nothing is pre-downloaded.
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }))
    );
  } else if (isShell) {
    // App shell: network-first so updates land immediately,
    // cache fallback keeps the app opening offline.
    event.respondWith(
      fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true })
        .then((hit) => hit || caches.match("./")))
    );
  }
  // everything else: default network handling
});
