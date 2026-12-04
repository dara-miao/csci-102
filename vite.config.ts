import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(__dirname);
const source = path.join(root, "source");

function isElf(file: string) {
  try {
    const fd = fs.openSync(file, "r");
    const buf = Buffer.alloc(4);
    fs.readSync(fd, buf, 0, 4, 0);
    fs.closeSync(fd);
    return buf.toString("latin1").startsWith("\u007fELF");
  } catch {
    return false;
  }
}

function skipRel(rel: string) {
  if (rel.endsWith(".tar.gz")) return true;
  if (rel.includes("/.codio") || rel.endsWith(".codio")) return true;
  if (rel.includes("/.settings/")) return true;
  if (rel.includes("/.guides/secure")) return true;
  return false;
}

function contentTypes(file: string) {
  const ext = path.extname(file).toLowerCase();
  const types: Record<string, string> = {
    ".pdf": "application/pdf",
    ".md": "text/markdown; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".cpp": "text/plain; charset=utf-8",
    ".h": "text/plain; charset=utf-8",
    ".csv": "text/csv; charset=utf-8",
    ".png": "image/png",
    ".json": "application/json",
    ".txt": "text/plain; charset=utf-8",
  };
  return types[ext] || "application/octet-stream";
}

function copyContent(dest: string) {
  fs.mkdirSync(dest, { recursive: true });
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const abs = path.join(dir, entry.name);
      const rel = path.relative(source, abs);
      if (skipRel(rel)) continue;
      if (entry.isDirectory()) {
        walk(abs);
        continue;
      }
      if (isElf(abs)) continue;
      const target = path.join(dest, rel);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.copyFileSync(abs, target);
    }
  };
  walk(source);
}

const HOWTO = `CSCI 102 final desk
Personal study site. Do not publish it. The PDFs and homework are course materials.

Open it
1. From the folder that contains index.html, run:  npx serve -l 43123 .
2. Open http://127.0.0.1:43123

file:// will not load the slide viewer. PDF.js needs that local server.
`;

const SERVE = `#!/usr/bin/env python3
import http.server
import os
import socketserver

os.chdir(os.path.dirname(os.path.abspath(__file__)))
PORT = 4721
socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(("127.0.0.1", PORT), http.server.SimpleHTTPRequestHandler) as httpd:
    print(f"Open http://127.0.0.1:{PORT}")
    httpd.serve_forever()
`;

function contentPlugin(): Plugin {
  return {
    name: "cs102-content",
    configureServer(server) {
      server.middlewares.use("/content", (req, res, next) => {
        try {
          const raw = decodeURIComponent((req.url || "/").split("?")[0]);
          const rel = path.normalize(raw).replace(/^(\.\.(\/|\\|$))+/, "").replace(/^[/\\]/, "");
          if (skipRel(rel)) return next();
          const file = path.resolve(source, rel);
          if (!file.startsWith(source + path.sep) && file !== source) return next();
          if (!fs.existsSync(file) || !fs.statSync(file).isFile() || isElf(file)) return next();
          res.setHeader("Content-Type", contentTypes(file));
          fs.createReadStream(file).pipe(res);
        } catch {
          next();
        }
      });
    },
    closeBundle() {
      const dist = path.join(root, "dist");
      copyContent(path.join(dist, "content"));
      fs.writeFileSync(path.join(dist, "serve.py"), SERVE);
      fs.writeFileSync(path.join(dist, "HOW-TO-OPEN.txt"), HOWTO);
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), contentPlugin()],
  build: {
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 4000,
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          const sourceName = assetInfo.originalFileNames?.[0] || assetInfo.names?.[0] || assetInfo.name || "";
          if (/\.(wasm|tar|pch)$/i.test(sourceName)) {
            const base = sourceName.split("/").pop() || sourceName;
            return `assets/${base}`;
          }
          return "assets/[name]-[hash][extname]";
        },
      },
    },
  },
  server: { host: "127.0.0.1", port: 4721, strictPort: true },
  preview: { host: "127.0.0.1", port: 4721, strictPort: true },
});
