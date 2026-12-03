/* Decrypts ciphertext under app/ after the lock page hands over the AES key.
   The key lives in the page's sessionStorage. This file has no course material. */
const STORAGE_WAIT = "cs102.key";

let aesKey = null;

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

function bytesFromBase64(value) {
  const binary = atob(value);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) out[i] = binary.charCodeAt(i);
  return out;
}

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type !== "key" || typeof data.key !== "string") return;
  const port = event.ports && event.ports[0];
  crypto.subtle
    .importKey("raw", bytesFromBase64(data.key), "AES-GCM", false, ["decrypt"])
    .then((key) => {
      aesKey = key;
      if (port) port.postMessage({ ok: true });
    })
    .catch(() => {
      aesKey = null;
      if (port) port.postMessage({ ok: false });
    });
});

function contentType(path) {
  const dot = path.lastIndexOf(".");
  const ext = dot >= 0 ? path.slice(dot).toLowerCase() : "";
  const types = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".pdf": "application/pdf",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".txt": "text/plain; charset=utf-8",
    ".md": "text/markdown; charset=utf-8",
    ".cpp": "text/plain; charset=utf-8",
    ".h": "text/plain; charset=utf-8",
    ".hpp": "text/plain; charset=utf-8",
    ".c": "text/plain; charset=utf-8",
    ".csv": "text/csv; charset=utf-8",
    ".py": "text/plain; charset=utf-8",
    ".ico": "image/x-icon",
    ".map": "application/json",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
  };
  return types[ext] || "application/octet-stream";
}

function bootDocument() {
  return `<!doctype html>
<meta charset="utf-8">
<title>Unlock</title>
<script>
const raw = sessionStorage.getItem(${JSON.stringify(STORAGE_WAIT)});
if (!raw) {
  location.replace(new URL("../", location.href).href);
} else {
  navigator.serviceWorker.ready.then((reg) => {
    const worker = navigator.serviceWorker.controller || reg.active;
    if (!worker) {
      location.replace(new URL("../", location.href).href);
      return;
    }
    const channel = new MessageChannel();
    channel.port1.onmessage = (event) => {
      if (event.data && event.data.ok) location.reload();
      else location.replace(new URL("../", location.href).href);
    };
    worker.postMessage({ type: "key", key: raw }, [channel.port2]);
  });
}
</script>`;
}

function scopePath() {
  return new URL(self.registration.scope).pathname;
}

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  const root = scopePath();
  if (!url.pathname.startsWith(root)) return;
  let rel = decodeURIComponent(url.pathname.slice(root.length));
  if (rel.startsWith("/")) rel = rel.slice(1);
  if (rel !== "app" && !rel.startsWith("app/")) return;
  event.respondWith(serve(event.request, rel));
});

async function serve(request, rel) {
  if (rel === "app" || rel === "app/") rel = "app/index.html";
  if (!aesKey) {
    if (request.mode === "navigate") {
      return new Response(bootDocument(), {
        headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
      });
    }
    return new Response("locked", { status: 401, headers: { "Cache-Control": "no-store" } });
  }
  const cipherUrl = new URL(rel, self.registration.scope);
  const raw = await fetch(cipherUrl, { cache: "no-store" });
  if (!raw.ok) return new Response("missing", { status: raw.status, headers: { "Cache-Control": "no-store" } });
  const buf = new Uint8Array(await raw.arrayBuffer());
  if (buf.byteLength < 28) return new Response("bad", { status: 500 });
  let plain;
  try {
    plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: buf.slice(0, 12) }, aesKey, buf.slice(12));
  } catch {
    return new Response("locked", { status: 403, headers: { "Cache-Control": "no-store" } });
  }
  const headers = new Headers();
  headers.set("Content-Type", contentType(rel));
  headers.set("Cache-Control", "private, no-store");
  headers.set("X-Content-Type-Options", "nosniff");
  const total = plain.byteLength;
  const range = request.headers.get("Range");
  if (range && range.startsWith("bytes=")) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!match) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${total}` } });
    let start = match[1] === "" ? 0 : Number(match[1]);
    let end = match[2] === "" ? total - 1 : Number(match[2]);
    if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start >= total || end < start) {
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${total}` } });
    }
    end = Math.min(end, total - 1);
    const slice = plain.slice(start, end + 1);
    headers.set("Content-Range", `bytes ${start}-${end}/${total}`);
    headers.set("Accept-Ranges", "bytes");
    headers.set("Content-Length", String(slice.byteLength));
    return new Response(slice, { status: 206, headers });
  }
  headers.set("Accept-Ranges", "bytes");
  headers.set("Content-Length", String(total));
  return new Response(plain, { status: 200, headers });
}
