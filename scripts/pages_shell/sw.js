/* Decrypts ciphertext under app/ after the lock page hands over the AES key.
   The key lives in the page's sessionStorage. This file has no course material.
   A restarted worker has an empty memory, so it asks the open page for the key
   again before refusing a request. */
const STORAGE_KEY = "cs102.key";

let aesKey = null;
let keyPromise = null;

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

function importAes(value) {
  return crypto.subtle.importKey("raw", bytesFromBase64(value), "AES-GCM", false, ["decrypt"]);
}

function rememberKey(value) {
  if (!value) return Promise.resolve(false);
  return importAes(value)
    .then((key) => {
      aesKey = key;
      return true;
    })
    .catch(() => false);
}

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type !== "key" || typeof data.key !== "string") return;
  const port = event.ports && event.ports[0];
  rememberKey(data.key).then((ok) => {
    if (port) port.postMessage({ ok });
  });
});

function requestKeyFromClients() {
  return self.clients.matchAll({ includeUncontrolled: true, type: "window" }).then((clients) => {
    if (!clients.length) return false;
    return new Promise((resolve) => {
      const timeout = setTimeout(() => {
        self.removeEventListener("message", onMessage);
        resolve(Boolean(aesKey));
      }, 2000);
      function onMessage(event) {
        const data = event.data || {};
        if (data.type !== "key" || typeof data.key !== "string" || !data.key) return;
        rememberKey(data.key).then((ok) => {
          clearTimeout(timeout);
          self.removeEventListener("message", onMessage);
          resolve(ok);
        });
      }
      self.addEventListener("message", onMessage);
      for (const client of clients) client.postMessage({ type: "need-key" });
    });
  });
}

function ensureKey() {
  if (aesKey) return Promise.resolve(true);
  if (!keyPromise) {
    keyPromise = requestKeyFromClients().finally(() => {
      keyPromise = null;
    });
  }
  return keyPromise;
}

function contentType(path) {
  const dot = path.lastIndexOf(".");
  const query = path.indexOf("?");
  const clean = query >= 0 ? path.slice(0, query) : path;
  const ext = dot >= 0 ? clean.slice(clean.lastIndexOf(".")).toLowerCase() : "";
  const types = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript",
    ".mjs": "text/javascript",
    ".wasm": "application/wasm",
    ".tar": "application/octet-stream",
    ".pch": "application/octet-stream",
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
    ".sh": "text/plain; charset=utf-8",
    ".ico": "image/x-icon",
    ".map": "application/json",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  };
  return types[ext] || "application/octet-stream";
}

function sniffedType(path, body) {
  if (body.length >= 3 && body[0] === 0xff && body[1] === 0xd8 && body[2] === 0xff) return "image/jpeg";
  if (body.length >= 8 && body[0] === 0x89 && body[1] === 0x50 && body[2] === 0x4e && body[3] === 0x47) return "image/png";
  if (body.length >= 4 && body[0] === 0x25 && body[1] === 0x50 && body[2] === 0x44 && body[3] === 0x46) return "application/pdf";
  return contentType(path);
}

const KEY_BRIDGE = `<script data-cs102-key-bridge>
navigator.serviceWorker.addEventListener("message",function(event){
  if(!event.data||event.data.type!=="need-key")return;
  var key=sessionStorage.getItem(${JSON.stringify(STORAGE_KEY)});
  if(!key)return;
  var target=event.source||navigator.serviceWorker.controller;
  if(target)target.postMessage({type:"key",key:key});
});
</script>`;

function withKeyBridge(bytes) {
  const html = new TextDecoder().decode(bytes);
  if (html.includes("data-cs102-key-bridge")) return bytes;
  const next = html.includes("<head>") ? html.replace("<head>", `<head>${KEY_BRIDGE}`) : KEY_BRIDGE + html;
  return new TextEncoder().encode(next);
}

function bootDocument() {
  return `<!doctype html>
<meta charset="utf-8">
<title>Unlock</title>
<script>
const raw = sessionStorage.getItem(${JSON.stringify(STORAGE_KEY)});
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
    const restored = await ensureKey();
    if (!restored) {
      if (request.mode === "navigate") {
        return new Response(bootDocument(), {
          headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
        });
      }
      return new Response("locked", { status: 401, headers: { "Cache-Control": "no-store" } });
    }
  }
  const cipherUrl = new URL(rel.split("?")[0], self.registration.scope);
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
  let body = new Uint8Array(plain);
  if (rel.split("?")[0] === "app/index.html") body = withKeyBridge(body);
  const type = sniffedType(rel, body);
  const headers = new Headers();
  headers.set("Content-Type", type);
  headers.set("Cache-Control", "private, no-store");
  const range = request.headers.get("Range");
  if (type === "application/pdf" && range && range.startsWith("bytes=")) {
    const total = body.byteLength;
    const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!match) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${total}` } });
    let start = match[1] === "" ? 0 : Number(match[1]);
    let end = match[2] === "" ? total - 1 : Number(match[2]);
    if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start >= total || end < start) {
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${total}` } });
    }
    end = Math.min(end, total - 1);
    const slice = body.slice(start, end + 1);
    headers.set("Content-Range", `bytes ${start}-${end}/${total}`);
    headers.set("Accept-Ranges", "bytes");
    headers.set("Content-Length", String(slice.byteLength));
    return new Response(slice, { status: 206, headers });
  }
  headers.set("Accept-Ranges", "none");
  headers.set("Content-Length", String(body.byteLength));
  return new Response(body, { status: 200, headers });
}
