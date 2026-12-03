// LL Library preview: streams Drive video with the sign-in header the <video> tag can't send.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {
  var u = new URL(e.request.url);
  if (u.origin !== self.location.origin || !/\/stream$/.test(u.pathname)) return;
  var id = u.searchParams.get("id"), t = u.searchParams.get("t");
  var h = { Authorization: "Bearer " + t };
  var range = e.request.headers.get("range");
  if (range) h.Range = range;
  e.respondWith(fetch("https://www.googleapis.com/drive/v3/files/" + encodeURIComponent(id) + "?alt=media&supportsAllDrives=true", { headers: h }).then(function (r) {
    var out = new Headers();
    ["content-type", "content-length", "content-range", "accept-ranges"].forEach(function (k) { var v = r.headers.get(k); if (v) out.set(k, v); });
    if (!out.get("accept-ranges")) out.set("accept-ranges", "bytes");
    return new Response(r.body, { status: r.status, statusText: r.statusText, headers: out });
  }));
});
