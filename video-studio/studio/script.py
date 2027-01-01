"""The shape of a show, checking it, and storing it on disk."""
import copy
import json
import re
import threading

from . import config

VOICES = ("af_heart af_alloy af_aoede af_bella af_jessica af_kore af_nicole af_nova af_river af_sarah af_sky "
          "am_adam am_echo am_eric am_fenrir am_liam am_michael am_onyx am_puck "
          "bf_alice bf_emma bf_isabella bf_lily bm_daniel bm_fable bm_george bm_lewis").split()
MOVES = {
    "push_in": "the camera slowly pushes in",
    "pull_out": "the camera slowly pulls back",
    "pan_left": "the camera pans left",
    "pan_right": "the camera pans right",
    "tilt_up": "the camera tilts up",
    "tilt_down": "the camera tilts down",
    "static": "the camera holds still",
}
ID = re.compile(r"^[a-z0-9][a-z0-9_-]{0,47}$")
lock = threading.RLock()


def slug(text, fallback="item"):
    s = re.sub(r"[^a-z0-9]+", "-", str(text).lower()).strip("-")[:40].strip("-")
    return s or fallback


def _text(value, limit=600):
    return re.sub(r"\s+", " ", str(value or "")).strip()[:limit]


def clean(raw):
    """Return (script, problems). Tidies harmless slips; reports anything that changes the story."""
    problems = []
    if not isinstance(raw, dict):
        return None, ["The script must be a JSON object."]
    out = {"title": _text(raw.get("title"), 120), "logline": _text(raw.get("logline")),
           "style": _text(raw.get("style"), 300), "characters": [], "episodes": []}
    if not out["title"]:
        problems.append("The show needs a title.")
    ids = {}
    for c in raw.get("characters") or []:
        if not isinstance(c, dict) or not _text(c.get("name")):
            problems.append("Every character needs a name.")
            continue
        name = _text(c["name"], 60)
        cid = slug(c.get("id") or name)
        if cid in ("narrator", "none"):
            continue
        if cid in {x["id"] for x in out["characters"]}:
            problems.append(f"Two characters share the id '{cid}'.")
            continue
        voice = c.get("voice")
        if voice not in VOICES:
            used = {x["voice"] for x in out["characters"]}
            voice = next((v for v in VOICES if v not in used), VOICES[0])
        if not _text(c.get("look")):
            problems.append(f"{name} needs a description of how they look.")
        char = {"id": cid, "name": name, "look": _text(c.get("look"), 400), "voice": voice,
                "take": _int(c.get("take"), 0, 0, 9999)}
        if c.get("library"):
            char["library"] = slug(c["library"])
        out["characters"].append(char)
        ids[cid] = ids[name.lower()] = ids[slug(name)] = cid

    narrator = raw.get("narrator_voice")
    out["narrator_voice"] = narrator if narrator in VOICES else "bm_george"

    def who(value, where):
        v = _text(value, 60)
        if v.lower() in ("", "none", "null", "n/a"):
            return ""
        if v.lower() == "narrator":
            return "narrator"
        found = ids.get(v.lower()) or ids.get(slug(v))
        if not found:
            problems.append(f"{where} uses '{v}', who is not in the character list.")
        return found or ""

    for n, e in enumerate(raw.get("episodes") or [], 1):
        if not isinstance(e, dict):
            problems.append(f"Episode {n} is not valid.")
            continue
        ep = {"number": n, "title": _text(e.get("title"), 120) or f"Episode {n}", "shots": []}
        for m, s in enumerate(e.get("shots") or [], 1):
            where = f"Episode {n}, shot {m}"
            if not isinstance(s, dict):
                problems.append(f"{where} is not valid.")
                continue
            seen = who(s.get("on_screen"), where)
            shot = {
                "id": f"s{m:02d}",
                "on_screen": "" if seen == "narrator" else seen,
                "action": _text(s.get("action")), "setting": _text(s.get("setting")),
                "camera": _text(s.get("camera"), 200), "lighting": _text(s.get("lighting"), 200),
                "move": s.get("move") if s.get("move") in MOVES else "push_in",
                "speaker": who(s.get("speaker"), where),
                "line": _text(s.get("line"), 500),
                "seconds": _num(s.get("seconds"), 3.0, 1.0, 20.0),
                "video": s.get("video") if s.get("video") in ("motion", "wan") else "",
                "lipsync": s.get("lipsync") is True,
                "take": _int(s.get("take"), 0, 0, 9999),
            }
            if not shot["action"] and not shot["setting"]:
                problems.append(f"{where} does not say what we see.")
            if shot["line"] and not shot["speaker"]:
                shot["speaker"] = "narrator"
            if shot["lipsync"] and (not shot["line"] or shot["speaker"] != shot["on_screen"]):
                problems.append(f"{where}: lip sync needs the speaking character to be on screen.")
            ep["shots"].append(shot)
        if not ep["shots"]:
            problems.append(f"Episode {n} has no shots.")
        out["episodes"].append(ep)
    if not out["episodes"]:
        problems.append("The show has no episodes.")
    return out, problems


def _num(v, default, low, high):
    try:
        return min(max(float(v), low), high)
    except (TypeError, ValueError):
        return default


def _int(v, default, low, high):
    return int(_num(v, default, low, high))


# ---------- storage ----------
def folder(show_id):
    if not ID.match(show_id or ""):
        raise KeyError("No such show.")
    return config.PROJECTS / show_id


def load(show_id):
    path = folder(show_id) / "show.json"
    with lock:
        if not path.exists():
            raise KeyError("No such show.")
        return json.loads(path.read_text(encoding="utf-8"))


def save(show):
    with lock:
        config.write_json(folder(show["id"]) / "show.json", show)


def listing():
    shows = []
    for p in config.PROJECTS.glob("*/show.json"):
        with lock:
            s = json.loads(p.read_text(encoding="utf-8"))
        shows.append({k: s[k] for k in ("id", "title", "created", "approved")})
    return sorted(shows, key=lambda s: s["created"], reverse=True)


def create(title, storyline, episodes, shots, shape, captions, library, created):
    title, storyline = _text(title, 120), str(storyline or "").strip()[:8000]
    if not title or not storyline:
        raise ValueError("Enter a title and a storyline.")
    if shape not in ("landscape", "portrait"):
        raise ValueError("Shape must be landscape or portrait.")
    cast = []
    for cid in library:
        cast.append(library_get(cid))
    with lock:
        base = slug(title, "show")
        sid, n = base, 2
        while (config.PROJECTS / sid).exists():
            sid, n = f"{base}-{n}", n + 1
        show = {"id": sid, "title": title, "storyline": storyline, "created": created, "approved": False,
                "shape": shape, "captions": bool(captions), "want_episodes": _int(episodes, 1, 1, 12),
                "want_shots": _int(shots, 8, 3, 20), "cast": cast, "script": None}
        save(show)
    return show


# ---------- reusable characters ----------
def library_list():
    return [json.loads(p.read_text(encoding="utf-8")) for p in sorted(config.LIBRARY.glob("*.json"))]


def library_get(cid):
    path = config.LIBRARY / f"{cid}.json"
    if not ID.match(str(cid)) or not path.exists():
        raise ValueError(f"'{cid}' is not in the character library.")
    return json.loads(path.read_text(encoding="utf-8"))


def library_save(show_id, cid):
    show = load(show_id)
    char = next((c for c in (show["script"] or {}).get("characters", []) if c["id"] == cid), None)
    picture = folder(show_id) / "cast" / f"{cid}.png"
    if not char or not picture.exists():
        raise ValueError("Make this character's portrait first.")
    config.LIBRARY.mkdir(parents=True, exist_ok=True)
    # A different character with the same name gets its own entry.
    lib, n = cid, 2
    while (config.LIBRARY / f"{lib}.json").exists() and char.get("library") != lib:
        lib, n = f"{cid}-{n}", n + 1
    (config.LIBRARY / f"{lib}.png").write_bytes(picture.read_bytes())
    entry = copy.deepcopy(char)
    entry.update(id=lib, library=lib)
    config.write_json(config.LIBRARY / f"{lib}.json", entry)
    return entry
