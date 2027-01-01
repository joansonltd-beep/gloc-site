"""Talks to ComfyUI, on this computer or on a rented GPU."""
import json
import os
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid

from . import config


def fill(name, values):
    """Load a saved ComfyUI workflow and put values where it says %name%."""
    graph = json.loads((config.CODE / "workflows" / name).read_text(encoding="utf-8"))

    def walk(x):
        if isinstance(x, dict):
            return {k: walk(v) for k, v in x.items()}
        if isinstance(x, list):
            return [walk(v) for v in x]
        if isinstance(x, str) and len(x) > 2 and x[0] == x[-1] == "%":
            return values[x[1:-1]]
        return x
    return walk(graph)


class Comfy:
    def __init__(self, url, token=""):
        self.url = url.rstrip("/") + "/api"
        self.headers = {"User-Agent": "video-studio"}
        if token:
            self.headers["Authorization"] = f"Bearer {token}"

    def _call(self, path, data=None, headers=None, timeout=60, tries=4):
        req = urllib.request.Request(self.url + path, data, {**self.headers, **(headers or {})})
        for attempt in range(tries):
            try:
                with urllib.request.urlopen(req, timeout=timeout) as r:
                    return r.read()
            except urllib.error.HTTPError as e:
                detail = e.read().decode(errors="replace")
                # A cloud proxy can hiccup; only reads are safe to repeat.
                if data is None and e.code in (502, 503, 504) and attempt < tries - 1:
                    time.sleep(3)
                    continue
                raise RuntimeError(self._explain(e.code, detail))
            except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
                if data is None and attempt < tries - 1:
                    time.sleep(3)
                    continue
                raise RuntimeError(f"ComfyUI is not answering at {self.url[:-4]}. Start it and try again. "
                                   f"({getattr(e, 'reason', e)})")

    @staticmethod
    def _explain(code, detail):
        try:
            d = json.loads(detail)
            notes = [f"{n['class_type']}: {x['message']} ({x['details']})"
                     for n in d.get("node_errors", {}).values() for x in n["errors"]]
            return "ComfyUI rejected the workflow. " + ("; ".join(notes) or str(d.get("error")))
        except (ValueError, KeyError, TypeError, AttributeError):
            return f"ComfyUI returned error {code}: {detail[:200]}"

    def _post(self, path, obj):
        raw = self._call(path, json.dumps(obj).encode(), {"Content-Type": "application/json"})
        return json.loads(raw) if raw else {}

    def stats(self):
        return json.loads(self._call("/system_stats", timeout=5, tries=1))

    def upload(self, path):
        name, edge = f"studio_{uuid.uuid4().hex}{path.suffix}", uuid.uuid4().hex
        body = (f'--{edge}\r\nContent-Disposition: form-data; name="image"; filename="{name}"\r\n'
                f"Content-Type: application/octet-stream\r\n\r\n").encode() + path.read_bytes() + \
            f"\r\n--{edge}--\r\n".encode()
        return json.loads(self._call("/upload/image", body, {"Content-Type": f"multipart/form-data; boundary={edge}"},
                                     timeout=300))["name"]

    def free(self):
        self._post("/free", {"unload_models": True, "free_memory": True})

    def run(self, graph, out, check):
        pid = self._post("/prompt", {"prompt": graph})["prompt_id"]
        try:
            while True:
                check()
                record = json.loads(self._call(f"/history/{pid}")).get(pid)
                if record:
                    break
                time.sleep(1.5)
        except BaseException:
            try:    # take it off the queue if waiting, stop it if running
                self._post("/queue", {"delete": [pid]})
                self._post("/interrupt", {"prompt_id": pid})
            except RuntimeError:
                pass
            raise
        for kind, info in record["status"].get("messages", []):
            if kind == "execution_error":
                text = info["exception_message"].strip()
                if "memory" in text.lower():
                    text += " The graphics card ran out of memory. Use the 'motion' method for this shot, or a cloud GPU."
                raise RuntimeError(f"ComfyUI failed in {info['node_type']}: {text}")
        files = [f for node in record["outputs"].values() for v in node.values() if isinstance(v, list)
                 for f in v if isinstance(f, dict) and f.get("type") == "output"]
        if not files:
            raise RuntimeError("ComfyUI finished without saving a file.")
        q = urllib.parse.urlencode({k: files[0].get(k, "") for k in ("filename", "subfolder", "type")})
        out.write_bytes(self._call("/view?" + q, timeout=600))


def image_server(cfg):
    return Comfy(cfg["comfy_url"])


def video_server(cfg):
    """The token, if the cloud host needs one, comes from the STUDIO_VIDEO_TOKEN variable and is never saved."""
    if cfg["video_url"]:
        return Comfy(cfg["video_url"], os.environ.get("STUDIO_VIDEO_TOKEN", ""))
    return image_server(cfg)
