"""The dashboard and the web address n8n talks to. Only this computer can reach it."""
import json
import mimetypes
import re
import shutil
import time
import traceback
import urllib.parse
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from . import comfy, config, pipeline, script, writer

PORT = 8765
# host.docker.internal is how n8n in Docker Desktop reaches this computer.
HOSTS = {f"{h}:{PORT}" for h in ("127.0.0.1", "localhost", "host.docker.internal")}
queue = None


def doctor(cfg):
    """What is ready and what is missing."""
    rows = []

    def row(name, test, fix):
        try:
            rows.append({"name": name, "ok": True, "note": test() or ""})
        except Exception as e:
            rows.append({"name": name, "ok": False, "note": f"{fix} ({e})" if str(e) else fix})

    def tool(name):
        if not shutil.which(name):
            raise RuntimeError

    def ollama():
        with urllib.request.urlopen(cfg["ollama_url"] + "/api/tags", timeout=4) as r:
            names = [m["name"] for m in json.load(r)["models"]]
        want = cfg["ollama_model"]
        if want not in names and want + ":latest" not in names:
            raise RuntimeError(f"model {want} is not downloaded")
        return want

    def voices():
        import kokoro_onnx  # noqa: F401
        for f in ("kokoro-v1.0.onnx", "voices-v1.0.bin"):
            if not (config.MODELS / f).exists():
                raise RuntimeError(f"{f} is missing")

    def whisper():
        import faster_whisper  # noqa: F401

    def gpu(server):
        d = server.stats()["devices"][0]
        return f"{d['name']}, {d['vram_total'] / 1e9:.1f} GB"
    row("FFmpeg", lambda: tool("ffmpeg") or tool("ffprobe"), "Run the installer, then restart the studio.")
    row("Ollama (script writing)", ollama, "Start Ollama, or paste a script from Claude instead.")
    row("Kokoro (voices)", voices, "Run the installer again.")
    row("Whisper (caption timing)", whisper, "Run the installer again.")
    row("ComfyUI (pictures)", lambda: gpu(comfy.image_server(cfg)), "Start ComfyUI.")
    if cfg["video_url"]:
        row("Cloud GPU (video)", lambda: gpu(comfy.video_server(cfg)), "Check the cloud GPU is running and its address.")
    return rows


def public(show_id):
    show = script.load(show_id)
    base, files = script.folder(show_id), {}
    for p in sorted(base.rglob("*")):
        if p.name in ("still.png", "shot.mov", "clip.mp4", "fitted.mp4", "lips.mp4", "episode.mp4", "episode.srt") \
                or p.parent.name == "cast" and p.suffix == ".png":
            if not p.name.startswith("making_"):
                files[p.relative_to(base).as_posix()] = p.stat().st_mtime_ns // 1000000
    return {"show": show, "job": queue.view(show_id), "files": files, "folder": str(base)}


def start(show_id, steps):
    return {"job": queue.add(show_id, steps)}


def require_script(show_id, approved=True):
    show = script.load(show_id)
    if not show["script"]:
        raise ValueError("There is no script yet.")
    if approved and not show["approved"]:
        raise ValueError("Approve the script first.")
    return show


def edit(show_id, change):
    with script.lock:
        if queue.active(show_id):
            raise ValueError("This show is being worked on. Stop it before changing the script.")
        show = script.load(show_id)
        change(show)
        script.save(show)
    return public(show_id)


def set_script(raw):
    text, problems = script.clean(raw)
    if problems:
        raise ValueError(" ".join(problems))

    def change(show):
        # Keep library links even if the pasted script left them out.
        for c in text["characters"]:
            for k in show["cast"]:
                if k["id"] == c["id"]:
                    c["library"] = k["library"]
        show["script"], show["approved"] = text, False
    return change


def post(parts, body):
    if parts == ["shows"]:
        library = body.get("library") or []
        show = script.create(body.get("title"), body.get("storyline"), body.get("episodes"), body.get("shots"),
                             body.get("shape") or "portrait", body.get("captions", True), library,
                             time.strftime("%Y-%m-%d %H:%M:%S"))
        if body.get("writer") == "paste":
            return public(show["id"])
        steps = [("write",)]
        if body.get("auto") is True:    # n8n: no one is there to approve, so go straight through
            show["approved"] = True
            script.save(show)
            steps += [("portraits",)] + [("episode", n + 1) for n in range(show["want_episodes"])]
        queue.add(show["id"], steps)
        return public(show["id"])
    if parts == ["config"]:
        return config.update(body)
    if len(parts) != 3 or parts[0] != "shows":
        raise KeyError("Unknown address.")
    sid, act = parts[1], parts[2]
    show = script.load(sid)
    if act == "write":
        edit(sid, lambda s: s.update(approved=False))
        return start(sid, [("write",)])
    if act == "paste":
        return edit(sid, set_script(writer.parse_paste(str(body.get("text", "")))))
    if act == "script":
        return edit(sid, set_script(body.get("script")))
    if act == "approve":
        require_script(sid, approved=False)
        return edit(sid, lambda s: s.update(approved=True))
    if act == "portraits":
        require_script(sid)
        return start(sid, [("portraits",)])
    if act == "produce":
        total = len(require_script(sid)["script"]["episodes"])
        picks = body.get("episodes") or list(range(1, total + 1))
        if any(type(n) is not int or not 1 <= n <= total for n in picks):
            raise ValueError("That episode does not exist.")
        return start(sid, [("portraits",)] + [("episode", n) for n in picks])
    if act == "redo":       # a new version of one picture
        def change(s):
            if body.get("character"):
                item = next((c for c in s["script"]["characters"] if c["id"] == body["character"]), None)
                if item and item.get("library"):
                    raise ValueError("This portrait comes from your library, so it stays the same.")
            else:
                ep = next((e for e in s["script"]["episodes"] if e["number"] == body.get("episode")), {"shots": []})
                item = next((x for x in ep["shots"] if x["id"] == body.get("shot")), None)
            if not item:
                raise ValueError("That picture does not exist.")
            item["take"] += 1
        require_script(sid)
        edit(sid, change)
        return start(sid, [("portraits",)] if body.get("character") else [("episode", body["episode"])])
    if act == "cancel":
        queue.cancel(sid)
        return public(sid)
    if act == "library":
        return script.library_save(sid, str(body.get("character")))
    raise KeyError("Unknown address.")


def get(parts):
    if parts == ["shows"]:
        return [{**s, "state": queue.view(s["id"])["state"]} for s in script.listing()]
    if parts == ["config"]:
        return config.load()
    if parts == ["doctor"]:
        return doctor(config.load())
    if parts == ["library"]:
        return script.library_list()
    if parts == ["voices"]:
        return script.VOICES
    if len(parts) == 2 and parts[0] == "shows":
        return public(parts[1])
    if len(parts) == 3 and parts[0] == "shows" and parts[2] == "prompt":
        return {"prompt": writer.paste_prompt(script.load(parts[1]))}
    raise KeyError("Unknown address.")


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, *a):
        pass

    def _send(self, code, body, kind="application/json; charset=utf-8"):
        self.send_response(code)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(body)

    def _json(self, code, data):
        self._send(code, json.dumps(data).encode())

    def _trusted(self):
        """Stop other websites open in the browser from driving the studio."""
        host, origin = self.headers.get("Host", ""), self.headers.get("Origin")
        return host in HOSTS and (not origin or urllib.parse.urlsplit(origin).netloc == host)

    def _handle(self, work):
        try:
            if not self._trusted():
                self.close_connection = True
                return self._json(403, {"error": "Open the studio at http://127.0.0.1:8765"})
            work()
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            self.close_connection = True
        except KeyError as e:
            self._json(404, {"error": str(e.args[0]) if e.args else "Not found."})
        except ValueError as e:
            self._json(400, {"error": str(e)})
        except Exception as e:
            traceback.print_exc()
            self._json(500, {"error": str(e)})

    def _parts(self):
        return [urllib.parse.unquote(p) for p in urllib.parse.urlsplit(self.path).path.strip("/").split("/")]

    def do_GET(self):
        def work():
            parts = self._parts()
            if parts == [""]:
                page = (config.CODE / "studio" / "dashboard.html").read_bytes()
                return self._send(200, page, "text/html; charset=utf-8")
            if parts[0] == "api":
                return self._json(200, get(parts[1:]))
            if parts[0] == "files" and len(parts) > 2:
                return self._file(script.folder(parts[1]), parts[2:])
            raise KeyError("Not found.")
        self._handle(work)

    def do_POST(self):
        def work():
            size = int(self.headers.get("Content-Length") or 0)
            if size > 5_000_000:
                self.close_connection = True
                raise ValueError("That is too large.")
            raw = self.rfile.read(size)
            if not self.headers.get("Content-Type", "").startswith("application/json"):
                raise ValueError("Send JSON.")
            body = json.loads(raw or b"{}")
            if not isinstance(body, dict):
                raise ValueError("Send a JSON object.")
            parts = self._parts()
            if parts[0] != "api":
                raise KeyError("Not found.")
            self._json(200, post(parts[1:], body))
        self._handle(work)

    def _file(self, base, rest):
        path = base.joinpath(*rest).resolve()
        if not path.is_relative_to(base.resolve()) or path.suffix not in (".png", ".mp4", ".mov", ".srt") \
                or not path.is_file():
            raise KeyError("Not found.")
        size = path.stat().st_size
        first, last, code = 0, size - 1, 200
        m = re.match(r"bytes=(\d*)-(\d*)$", self.headers.get("Range", ""))
        if m and (m[1] or m[2]) and size:       # lets the video player jump around
            first = int(m[1]) if m[1] else max(size - int(m[2]), 0)
            last = min(int(m[2]), size - 1) if m[1] and m[2] else size - 1
            code = 206
            if first > last:
                self.send_response(416)
                self.send_header("Content-Range", f"bytes */{size}")
                self.send_header("Content-Length", "0")
                return self.end_headers()
        self.send_response(code)
        self.send_header("Content-Type", mimetypes.guess_type(path.name)[0] or "application/octet-stream")
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Length", str(last - first + 1))
        if code == 206:
            self.send_header("Content-Range", f"bytes {first}-{last}/{size}")
        self.end_headers()
        with path.open("rb") as f:
            f.seek(first)
            left = last - first + 1
            while left > 0 and (chunk := f.read(min(left, 262144))):
                self.wfile.write(chunk)
                left -= len(chunk)


class Server(ThreadingHTTPServer):
    daemon_threads = True
    # On Windows the default would let two copies share the port.
    allow_reuse_address = __import__("os").name != "nt"


def serve(open_browser=True):
    global queue
    queue = pipeline.Queue()
    for d in (config.PROJECTS, config.LIBRARY):
        d.mkdir(parents=True, exist_ok=True)
    httpd = Server(("127.0.0.1", PORT), Handler)
    print(f"Studio is running at http://127.0.0.1:{PORT}  (close this window to stop it)", flush=True)
    if open_browser:
        import webbrowser
        webbrowser.open(f"http://127.0.0.1:{PORT}")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
