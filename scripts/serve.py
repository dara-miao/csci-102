#!/usr/bin/env python3
"""Serve the built site. PDF.js does not work from a file:// URL."""

import http.server
import os
import socketserver
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "dist"
if not (ROOT / "index.html").exists():
    raise SystemExit("Build first: npm run build")

os.chdir(ROOT)
PORT = 4721
socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(("127.0.0.1", PORT), http.server.SimpleHTTPRequestHandler) as httpd:
    print(f"Open http://127.0.0.1:{PORT}")
    httpd.serve_forever()
