"""The production line. Finished pieces are kept, so a stopped or failed run picks up where it left off."""
import hashlib
import json
import os
import shutil
import threading
import time
import traceback
from collections import deque

from . import comfy, config, media, script, writer


class Cancelled(Exception):
    pass


def digest(data):
    return hashlib.sha256(json.dumps(data, sort_keys=True).encode()).hexdigest()[:20]


def make(out, inputs, build):
    """Build a file only if it is missing or what it was made from has changed. Returns its fingerprint."""
    key, mark = digest(inputs), out.with_name(out.name + ".key")
    if out.exists() and mark.exists() and mark.read_text() == key:
        return key
    out.parent.mkdir(parents=True, exist_ok=True)
    tmp = out.with_name("making_" + out.name)
    tmp.unlink(missing_ok=True)
    mark.unlink(missing_ok=True)
    try:
        build(tmp)
        os.replace(tmp, out)
    finally:
        tmp.unlink(missing_ok=True)
    mark.write_text(key)
    return key


def seed(*parts):
    return int(digest(parts)[:12], 16)


def _join(*parts):
    return ", ".join(p.strip(" .,") for p in parts if p and p.strip(" .,"))


class Production:
    def __init__(self, show, cfg, log, check, done=lambda *a: None):
        self.show, self.cfg, self.log, self.check, self.done = show, cfg, log, check, done
        self.script = show["script"]
        self.dir = script.folder(show["id"])
        self.cast = {c["id"]: c for c in self.script["characters"]}
        self.tall = show["shape"] == "portrait"
        self.size = (720, 1280) if self.tall else (1280, 720)

    def _recipe(self, face):
        """Everything besides the prompt and size that changes how a picture looks."""
        skip = {"landscape", "portrait"} | (set() if face else {"face_weight"})
        name = "sdxl_character.json" if face else "sdxl_image.json"
        return [{k: v for k, v in self.cfg["image"].items() if k not in skip},
                (config.CODE / "workflows" / name).read_text(encoding="utf-8")]

    def _still(self, prompt, size, sd, reference, out):
        if self.cfg["pictures"] == "test":
            return media.test_card(sd, *size, out)
        server, img = comfy.image_server(self.cfg), self.cfg["image"]
        values = {"checkpoint": img["checkpoint"], "lora": img["lora"], "steps": img["steps"], "prompt": prompt,
                  "width": size[0], "height": size[1], "seed": sd}
        name = "sdxl_image.json"
        if reference:
            name = "sdxl_character.json"
            values.update(reference=server.upload(reference), face_weight=img["face_weight"])
        server.run(comfy.fill(name, values), out, self.check)

    def portrait(self, cid):
        c, out = self.cast[cid], self.dir / "cast" / f"{cid}.png"
        if c.get("library"):
            src = config.LIBRARY / f"{c['library']}.png"
            if src.exists():
                return make(out, ["library", src.stat().st_mtime_ns, c["library"]], lambda t: shutil.copy(src, t))
        prompt = _join(c["look"], "waist-up portrait facing the camera, neutral expression, plain grey background",
                       self.script["style"])
        sd = seed(self.show["id"], cid, c["take"])
        return make(out, [prompt, sd, self.cfg["pictures"], self._recipe(False)],
                    lambda t: self._still(prompt, (1024, 1024), sd, None, t))

    def portraits(self):
        for cid, c in self.cast.items():
            self.check()
            self.log(f"Portrait: {c['name']}")
            self.portrait(cid)
            self.done("cast", cid)

    def shot(self, ep, s):
        """One shot from voice to finished clip. Returns (file, fingerprint, frames, voice file)."""
        cfg, where = self.cfg, self.dir / f"ep{ep['number']:02d}" / s["id"]
        label, (w, h) = f"Episode {ep['number']} {s['id']}", self.size
        step = lambda what: (self.check(), self.log(f"{label}: {what}"))

        voice, vkey = None, None
        if s["line"]:
            step("voice")
            name = self.cast[s["speaker"]]["voice"] if s["speaker"] in self.cast else self.script["narrator_voice"]
            voice = where / "voice.wav"
            vkey = make(voice, [s["line"], name], lambda t: media.speak(s["line"], name, t))
            frames = media.frames_up(media.LEAD + media.wav_seconds(voice) + media.TAIL)
        else:
            frames = media.frames_up(s["seconds"])
        sound = where / "sound.wav"
        skey = make(sound, [vkey, frames], lambda t: media.pad_voice(voice, frames, t))

        step("picture")
        who = s["on_screen"]
        pkey = self.portrait(who) if who else None
        look = self.cast[who]["look"] if who else "no people"
        prompt = _join(s["camera"], s["setting"], s["lighting"], look, s["action"], self.script["style"])
        size = cfg["image"]["portrait" if self.tall else "landscape"]
        sd = seed(self.show["id"], ep["number"], s["id"], s["take"])
        still = where / "still.png"
        ikey = make(still, [prompt, size, sd, pkey, cfg["pictures"], self._recipe(bool(who))], lambda t: self._still(
            prompt, size, sd, self.dir / "cast" / f"{who}.png" if who else None, t))

        method = s["video"] or cfg["default_video"]
        clip = where / "clip.mp4"
        if method == "motion" or cfg["pictures"] == "test":
            step("camera move")
            ckey = make(clip, ["motion", ikey, s["move"], frames, w, h],
                        lambda t: media.camera_move(still, s["move"], frames, w, h, t))
        else:
            step("Wan 2.2 video, the slow part")
            wan = cfg["wan"]
            prof = wan["cloud" if cfg["video_url"] else "local"]
            ww, wh = prof["size"][::-1] if self.tall else prof["size"]
            # Wan wants 4n+1 frames at 24 a second.
            n = min(int(frames / media.FPS * 24 / 4 + 1) * 4 + 1, prof["max_frames"])
            text = _join(s["action"], script.MOVES[s["move"]], s["setting"], s["lighting"], self.script["style"])
            base = {"model": wan["model"], "text_encoder": wan["text_encoder"], "vae": wan["vae"], "prompt": text,
                    "width": ww, "height": wh, "frames": n, "steps": prof["steps"], "seed": sd}

            def film(t):
                server = comfy.video_server(cfg)
                server.run(comfy.fill("wan22_image_to_video.json", {**base, "still": server.upload(still)}), t, self.check)
            ckey = make(clip, ["wan", ikey, base], film)

        fitted = where / "fitted.mp4"
        fkey = make(fitted, [ckey, frames, w, h], lambda t: media.fit(clip, frames, w, h, t))
        if s["lipsync"] and cfg["pictures"] != "test":
            step("lip sync")
            lips = where / "lips.mp4"

            def sync(t):
                comfy.image_server(cfg).free()      # hand the graphics card over to MuseTalk
                raw = t.with_name("making_raw.mp4")
                try:
                    media.lipsync(cfg, fitted, sound, raw)
                    media.fit(raw, frames, w, h, t)
                finally:
                    raw.unlink(missing_ok=True)
            fkey, fitted = make(lips, [fkey, skey], sync), lips
        final = where / "shot.mov"
        key = make(final, [fkey, skey], lambda t: media.mux(fitted, sound, frames, t))
        return final, key, frames, voice

    def episode(self, number):
        ep = self.script["episodes"][number - 1]
        where = self.dir / f"ep{number:02d}"
        files, keys, cues, clock = [], [], [], 0.0
        for i, s in enumerate(ep["shots"], 1):
            final, key, frames, voice = self.shot(ep, s)
            if voice:
                # Timings are kept beside the shot so later edits elsewhere do not redo them.
                times = where / s["id"] / "words.json"
                make(times, [key, self.cfg["whisper_model"]], lambda t: t.write_text(
                    json.dumps(media.heard_words(voice, self.cfg["whisper_model"]))))
                begin = clock + media.LEAD
                words = [(a + begin, b + begin) for a, b in json.loads(times.read_text())]
                cues += media.captions(s["line"], words, begin, begin + media.wav_seconds(voice), 28 if self.tall else 42)
            files.append(final)
            keys.append(key)
            clock += frames / media.FPS
            self.done(number, i)
        self.check()
        self.log(f"Episode {number}: putting it together")
        text = where / "episode.srt"
        text.write_text(media.srt(cues), encoding="utf-8")
        music = next((p for p in (self.dir / f"music{x}" for x in (".mp3", ".wav", ".m4a")) if p.exists()), None)
        out = where / "episode.mp4"
        make(out, [keys, cues, self.show["captions"], self.tall, str(music), music and music.stat().st_mtime_ns],
             lambda t: media.assemble(files, text, self.show["captions"], self.tall, music, t))
        self.log(f"Episode {number} is finished")
        return out


# ---------- the queue: one job at a time, because there is one graphics card ----------
class Queue:
    def __init__(self):
        self.jobs, self.waiting, self.cond = {}, deque(), threading.Condition()
        self.count = 0
        threading.Thread(target=self._loop, daemon=True).start()

    def add(self, show_id, steps):
        """steps is a list of ("write",), ("portraits",) or ("episode", n)."""
        with self.cond:
            if self.active(show_id):
                raise ValueError("This show is already being worked on. Wait for it, or stop it first.")
            self.count += 1
            job = {"id": self.count, "show": show_id, "steps": steps, "state": "waiting", "error": "", "log": [],
                   "progress": {}, "cancel": False}
            self.jobs[show_id] = job
            self.waiting.append(job)
            self.cond.notify()
        return self.view(show_id)

    def active(self, show_id):
        return self.jobs.get(show_id, {}).get("state") in ("waiting", "working")

    def cancel(self, show_id):
        with self.cond:
            if self.active(show_id):
                self.jobs[show_id]["cancel"] = True

    def view(self, show_id):
        j = self.jobs.get(show_id)
        if not j:
            return {"state": "idle", "error": "", "log": [], "progress": {}}
        return {"state": j["state"], "error": j["error"], "log": list(j["log"])[-60:], "progress": dict(j["progress"])}

    def _loop(self):
        while True:
            with self.cond:
                while not self.waiting:
                    self.cond.wait()
                job = self.waiting.popleft()
            self._run(job)

    def _run(self, job):
        def check():
            if job["cancel"]:
                raise Cancelled

        def log(text):
            job["log"].append(f"{time.strftime('%H:%M:%S')}  {text}")
        try:
            check()
            job["state"] = "working"
            for step in job["steps"]:
                show, cfg = script.load(job["show"]), config.load()
                if step[0] == "write":
                    text = writer.write(show, cfg, log, check)
                    with script.lock:
                        show = script.load(job["show"])
                        show["script"] = text
                        script.save(show)
                    log("The script is ready")
                    continue
                p = Production(show, cfg, log, check, lambda k, n: job["progress"].__setitem__(str(k), n))
                p.portraits() if step[0] == "portraits" else p.episode(step[1])
            job["state"] = "done"
        except Cancelled:
            job["state"] = "stopped"
            log("Stopped. Finished pieces are kept.")
        except Exception as e:
            traceback.print_exc()
            log(f"Problem: {e}")
            job["error"] = str(e)
            job["state"] = "failed"
