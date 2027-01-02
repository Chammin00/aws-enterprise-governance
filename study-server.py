#!/usr/bin/env python3
"""AWS Cert Study Suite LAN Server with live Deep Dive Queue JSON sync."""
import json
import os
import sys
import tempfile
import threading
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
WWW_DIR = os.path.join(BASE_DIR, "android-app", "www")
QUEUE_PATH = os.path.join(BASE_DIR, "deep-dive-queue.json")
QUEUE_LOCK = threading.Lock()


def utc_now():
    return datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")


def load_queue():
    if not os.path.exists(QUEUE_PATH):
        return {"version": 1, "updatedAt": utc_now(), "lastReviewedAt": None, "items": {}}
    try:
        with open(QUEUE_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
        if not isinstance(data, dict) or not isinstance(data.get("items"), dict):
            raise ValueError("Invalid queue structure")
        return data
    except Exception:
        return {"version": 1, "updatedAt": utc_now(), "lastReviewedAt": None, "items": {}}


def save_queue(data):
    data["version"] = 1
    data["updatedAt"] = utc_now()
    fd, tmp_path = tempfile.mkstemp(prefix="ddq_", suffix=".tmp", dir=BASE_DIR)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
        os.replace(tmp_path, QUEUE_PATH)
    except Exception:
        if os.path.exists(tmp_path):
            try:
                os.remove(tmp_path)
            except OSError:
                pass
        raise


class StudySuiteHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=WWW_DIR, **kwargs)

    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        path = urlparse(self.path).path.lower()
        if path.endswith((".html", ".js", ".css")) or path.startswith("/api/"):
            self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def _send_json(self, code, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/deep-dive":
            with QUEUE_LOCK:
                data = load_queue()
            self._send_json(200, data)
            return
        if parsed.path == "/api/health":
            with QUEUE_LOCK:
                data = load_queue()
            self._send_json(200, {"ok": True, "deepDiveCount": len(data.get("items", {}))})
            return
        super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path != "/api/deep-dive":
            self._send_json(404, {"error": "Not found"})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(min(length, 2_000_000))
            payload = json.loads(raw.decode("utf-8"))
        except Exception as exc:
            self._send_json(400, {"error": f"Invalid JSON: {exc}"})
            return

        with QUEUE_LOCK:
            data = load_queue()
            items = data.setdefault("items", {})
            action = payload.get("action")

            if action == "upsert" and isinstance(payload.get("item"), dict):
                item = payload["item"]
                item_id = str(item.get("id") or "").strip()
                if item_id:
                    existing = items.get(item_id, {})
                    merged = {**existing, **item, "id": item_id, "updatedAt": utc_now()}
                    merged.setdefault("addedAt", utc_now())
                    items[item_id] = merged
            elif action == "remove":
                item_id = str(payload.get("id") or "").strip()
                items.pop(item_id, None)
            elif action == "clear":
                items.clear()
            elif action == "replace" and isinstance(payload.get("items"), dict):
                data["items"] = payload["items"]
            elif isinstance(payload.get("items"), dict):
                for k, v in payload["items"].items():
                    if isinstance(v, dict):
                        items[k] = v

            save_queue(data)
            self._send_json(200, data)

    def log_message(self, fmt, *args):
        sys.stderr.write(f"[study-server] {self.address_string()} - {fmt % args}\n")


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8842
    with QUEUE_LOCK:
        if not os.path.exists(QUEUE_PATH):
            save_queue(load_queue())
    server = ThreadingHTTPServer(("0.0.0.0", port), StudySuiteHandler)
    print(f"AWS Study Suite server listening on http://0.0.0.0:{port} (www={WWW_DIR}, queue={QUEUE_PATH})", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
