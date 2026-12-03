#!/usr/bin/env python3
"""Build a password-locked static folder from a plaintext site directory.

The password is read from SITE_PASSWORD or --password-file and is never
printed. Every file from the input tree is stored under app/ as
IV || AES-GCM ciphertext. The only readable files are the lock page, the
service worker, and params.json (salt, iteration count, and a verifier).
"""

from __future__ import annotations

import argparse
import base64
import json
import os
import shutil
import sys
from pathlib import Path

from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes

ITERATIONS = 600_000
HERE = Path(__file__).resolve().parent
SHELL = HERE / "pages_shell"
LEAKS = (
    b"%PDF-",
    b"CSCI 102 final desk",
    b"Char arrays are fixed length",
    b"Anita-PKS451",
    b'"course": "CSCI 102"',
)


def normalize_password(raw: bytes) -> bytes:
    if raw.endswith(b"\r\n"):
        raw = raw[:-2]
    elif raw.endswith((b"\n", b"\r")):
        raw = raw[:-1]
    if not raw:
        raise SystemExit("password is empty")
    return raw


def load_password(password_file: str | None) -> bytes:
    if password_file:
        return normalize_password(Path(password_file).read_bytes())
    value = os.environ.get("SITE_PASSWORD")
    if not value:
        raise SystemExit("SITE_PASSWORD is not set")
    return normalize_password(value.encode("utf-8"))


def derive_key(password: bytes, salt: bytes) -> bytes:
    kdf = PBKDF2HMAC(
        algorithm=hashes.SHA256(),
        length=32,
        salt=salt,
        iterations=ITERATIONS,
    )
    return kdf.derive(password)


def encrypt(aes: AESGCM, payload: bytes) -> bytes:
    iv = os.urandom(12)
    return iv + aes.encrypt(iv, payload, None)


def main() -> None:
    parser = argparse.ArgumentParser(description="Encrypt a static site for GitHub Pages")
    parser.add_argument("--dist", required=True, type=Path)
    parser.add_argument("--out", required=True, type=Path)
    parser.add_argument("--password-file", type=str)
    args = parser.parse_args()

    dist = args.dist.resolve()
    out = args.out.resolve()
    if not dist.is_dir():
        raise SystemExit(f"missing input directory {dist}")
    if not (SHELL / "index.html").is_file() or not (SHELL / "sw.js").is_file():
        raise SystemExit("pages shell is missing")
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)

    password = load_password(args.password_file)
    salt = os.urandom(16)
    aes = AESGCM(derive_key(password, salt))
    # Drop the password bytes as soon as the key exists.
    del password

    count = 0
    for path in sorted(dist.rglob("*")):
        if not path.is_file():
            continue
        rel = path.relative_to(dist).as_posix()
        target = out / "app" / rel
        target.parent.mkdir(parents=True, exist_ok=True)
        blob = encrypt(aes, path.read_bytes())
        target.write_bytes(blob)
        count += 1
        for needle in LEAKS:
            if needle in blob:
                raise SystemExit(f"plaintext marker survived encryption in {rel}")

    shutil.copyfile(SHELL / "index.html", out / "index.html")
    shutil.copyfile(SHELL / "sw.js", out / "sw.js")
    params = {
        "v": 1,
        "kdf": "PBKDF2",
        "hash": "SHA-256",
        "iterations": ITERATIONS,
        "salt": base64.b64encode(salt).decode("ascii"),
        "verify": base64.b64encode(encrypt(aes, b"ok")).decode("ascii"),
    }
    (out / "params.json").write_text(json.dumps(params), encoding="utf-8")

    readable = {"index.html", "sw.js", "params.json"}
    for path in out.rglob("*"):
        if not path.is_file():
            continue
        rel = path.relative_to(out).as_posix()
        if rel in readable:
            continue
        if not rel.startswith("app/"):
            raise SystemExit(f"unexpected plaintext path {rel}")
        head = path.read_bytes()[:5]
        if head.startswith(b"%PDF") or head.startswith(b"<!") or head.startswith(b"{") and rel.endswith("catalog.json"):
            raise SystemExit(f"output still looks like plaintext: {rel}")

    print(f"encrypted {count} files into {out}")


if __name__ == "__main__":
    try:
        main()
    except BrokenPipeError:
        sys.exit(0)
