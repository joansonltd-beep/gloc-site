"""Settings. Defaults suit a Surface Book 3; changes are saved in config.json."""
import json
import os
import threading
from pathlib import Path

ROOT = Path(os.environ.get("STUDIO_HOME", Path(__file__).resolve().parent.parent))
CODE = Path(__file__).resolve().parent.parent
PROJECTS = ROOT / "projects"
LIBRARY = ROOT / "characters"
MODELS = ROOT / "models"

DEFAULTS = {
    "ollama_url": "http://127.0.0.1:11434",
    "ollama_model": "qwen3:4b",
    "pictures": "comfy",            # "comfy", or "test" for coloured test cards
    "comfy_url": "http://127.0.0.1:8188",
    "default_video": "motion",      # "motion" = camera move over a still, "wan" = Wan 2.2
    "video_url": "",                # blank = same computer; or the address of a cloud ComfyUI
    "whisper_model": "base.en",
    "musetalk_dir": "",             # folder of a working MuseTalk install
    "musetalk_python": "",          # python.exe inside MuseTalk's own environment
    "image": {
        "checkpoint": "sd_xl_base_1.0.safetensors",
        "lora": "sdxl_lightning_8step_lora.safetensors",
        "steps": 8, "face_weight": 0.6,
        "landscape": [1344, 768], "portrait": [768, 1344],
    },
    "wan": {
        "model": "wan2.2_ti2v_5B_fp16.safetensors",
        "text_encoder": "umt5_xxl_int8_convrot.safetensors",
        "vae": "wan2.2_vae.safetensors",
        "local": {"size": [832, 480], "max_frames": 49, "steps": 20},
        "cloud": {"size": [1280, 704], "max_frames": 121, "steps": 20},
    },
}
# What the dashboard may change. Everything else is edited in config.json by hand.
EDITABLE = {"ollama_model", "pictures", "default_video", "video_url", "musetalk_dir", "musetalk_python"}
_lock = threading.Lock()


def _merge(base, over):
    out = dict(base)
    for k, v in over.items():
        out[k] = _merge(base[k], v) if isinstance(v, dict) and isinstance(base.get(k), dict) else v
    return out


def _saved():
    path = ROOT / "config.json"
    return json.loads(path.read_text(encoding="utf-8-sig")) if path.exists() else {}


def load():
    return _merge(DEFAULTS, _saved())


def update(changes):
    bad = set(changes) - EDITABLE
    if bad:
        raise ValueError(f"These settings cannot be changed here: {', '.join(sorted(bad))}")
    if any(not isinstance(v, str) for v in changes.values()):
        raise ValueError("Settings must be text.")
    if changes.get("pictures", "comfy") not in ("comfy", "test"):
        raise ValueError("Picture source must be comfy or test.")
    if changes.get("default_video", "motion") not in ("motion", "wan"):
        raise ValueError("Video method must be motion or wan.")
    url = changes.get("video_url", "")
    if url and not url.startswith(("http://", "https://")):
        raise ValueError("The cloud GPU address must start with http:// or https://")
    with _lock:
        write_json(ROOT / "config.json", _merge(_saved(), changes))
    return load()


def write_json(path, data):
    """Write through a temporary file so a crash cannot leave half a file."""
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    tmp.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    os.replace(tmp, path)
