/* 期末试卷鸭 · 安装用 service worker（无缓存，纯透传） */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
