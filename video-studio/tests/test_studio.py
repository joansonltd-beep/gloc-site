"""Run with: python -m unittest discover -s tests   (needs FFmpeg; no models, no graphics card)"""
import json
import os
import sys
import tempfile
import threading
import time
import unittest
import urllib.error
import urllib.request
import wave
from pathlib import Path
from unittest import mock

os.environ["STUDIO_HOME"] = tempfile.mkdtemp(prefix="studio test ")     # a space, as in many Windows paths
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from studio import comfy, config, media, pipeline, script, server, writer  # noqa: E402

GOOD = {"title": "Market Day", "style": "film still", "characters": [
    {"id": "Ada", "name": "Ada", "look": "woman of 60", "voice": "af_bella"}],
    "episodes": [{"title": "One", "shots": [
        {"on_screen": "ada", "action": "sorts fruit", "setting": "market", "move": "pan_left", "speaker": "Ada",
         "line": "Morning. These mangoes will not sell themselves, you know."},
        {"on_screen": "", "action": "", "setting": "empty street", "move": "push_in", "speaker": "", "line": "", "seconds": 1}]}]}


def fake_speak(text, voice, out):
    with wave.open(str(out), "wb") as w:
        w.setparams((1, 2, 24000, 0, "NONE", ""))
        w.writeframes(b"\x10\x02" * int(24000 * 0.07 * len(text.split()) * 4))


def call(path, body=None, headers=None):
    req = urllib.request.Request(f"http://127.0.0.1:{server.PORT}{path}", None if body is None else json.dumps(body).encode(),
                                 {"Content-Type": "application/json", **(headers or {})})
    try:
        with urllib.request.urlopen(req) as r:
            return r.status, r.read(), r.headers
    except urllib.error.HTTPError as e:
        return e.code, e.read(), e.headers


class Script(unittest.TestCase):
    def test_tidies_and_reports(self):
        s, bad = script.clean(GOOD)
        self.assertEqual(bad, [])
        self.assertEqual(s["episodes"][0]["shots"][0]["speaker"], "ada")
        wrong = json.loads(json.dumps(GOOD))
        wrong["episodes"][0]["shots"][0]["speaker"] = "Bob"
        self.assertIn("Bob", " ".join(script.clean(wrong)[1]))

    def test_lipsync_needs_speaker_on_screen(self):
        wrong = json.loads(json.dumps(GOOD))
        wrong["episodes"][0]["shots"][0].update(lipsync=True, on_screen="")
        self.assertIn("lip sync", " ".join(script.clean(wrong)[1]))

    def test_paste_with_chat_around_it(self):
        self.assertEqual(writer.parse_paste("Here you go:\n```json\n" + json.dumps(GOOD) + "\n```\nEnjoy"), GOOD)
        with self.assertRaises(ValueError):
            writer.parse_paste('{"title": "cut off", "episodes": [}')


    def test_voices_match_and_do_not_repeat(self):
        new = writer.give_voices([{"person": "woman", "look": "tall"}, {"person": "woman", "look": "a woman of 30"},
                                  {"person": "man", "look": "short"}], [{"voice": "af_heart"}])
        self.assertEqual([c["voice"] for c in new], ["bf_emma", "af_bella", "am_michael"])
        self.assertEqual([c["look"] for c in new], ["woman, tall", "a woman of 30", "man, short"])
        self.assertIn("bf_ are women", writer.paste_prompt({"title": "x", "storyline": "y", "want_episodes": 1, "want_shots": 3, "cast": []}))


class Captions(unittest.TestCase):
    def test_in_order_and_complete(self):
        text = "Morning. These mangoes will not sell themselves, you know."
        words = [(i * 0.3 + 5, i * 0.3 + 5.2) for i in range(8)]     # Whisper heard one word fewer
        cues = media.captions(text, words, 5, 8, 24)
        self.assertEqual(" ".join(c[2] for c in cues), text)
        for a, b in zip(cues, cues[1:]):
            self.assertLessEqual(a[1], b[0] + 1e-9)
        self.assertEqual(" ".join(c[2] for c in media.captions(text, [], 0, 3, 24)), text)


class Workflows(unittest.TestCase):
    def test_every_blank_is_filled_and_links_exist(self):
        values = dict.fromkeys(("checkpoint lora prompt width height seed steps reference face_weight model text_encoder "
                                "vae still frames").split(), 1)
        for f in (config.CODE / "workflows").glob("*.json"):
            g = comfy.fill(f.name, values)
            self.assertNotIn('"%', json.dumps(g))
            for node in g.values():
                for v in node["inputs"].values():
                    if isinstance(v, list):
                        self.assertIn(v[0], g)


@mock.patch.object(media, "speak", fake_speak)
@mock.patch.object(media, "heard_words", lambda a, m: [])
class WholeRun(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        threading.Thread(target=server.serve, args=(False,), daemon=True).start()
        for _ in range(50):
            try:
                urllib.request.urlopen(f"http://127.0.0.1:{server.PORT}/api/shows").read()
                break
            except OSError:
                time.sleep(0.1)
        config.update({"pictures": "test"})

    def wait(self, sid):
        for _ in range(600):
            j = json.loads(call(f"/api/shows/{sid}")[1])["job"]
            if j["state"] not in ("waiting", "working"):
                return j
            time.sleep(0.1)
        self.fail("took too long")

    def make_show(self, shape="portrait"):
        d = json.loads(call("/api/shows", {"title": "Market Day", "storyline": "x", "writer": "paste", "shape": shape})[1])
        sid = d["show"]["id"]
        self.assertEqual(call(f"/api/shows/{sid}/paste", {"text": json.dumps(GOOD)})[0], 200)
        return sid

    def test_from_script_to_video(self):
        for shape, size in (("portrait", "720,1280"), ("landscape", "1280,720")):
            sid = self.make_show(shape)
            self.assertEqual(call(f"/api/shows/{sid}/produce", {})[0], 400)      # not approved yet
            call(f"/api/shows/{sid}/approve", {})
            call(f"/api/shows/{sid}/produce", {})
            job = self.wait(sid)
            self.assertEqual(job["state"], "done", job)
            where = script.folder(sid) / "ep01"
            film = where / "episode.mp4"
            self.assertEqual(media.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries",
                                        "stream=width,height", "-of", "csv=p=0", film]).strip(), size)
            want = sum(media.wav_seconds(where / s / "sound.wav") for s in ("s01", "s02"))
            self.assertAlmostEqual(media.duration(film), want, delta=0.06)
            self.assertIn("mangoes", (where / "episode.srt").read_text())

        # A second run keeps everything; a new picture redoes that shot and the episode only.
        before = {p: p.stat().st_mtime_ns for p in where.rglob("*.m*") if not p.name.endswith(".key")}
        call(f"/api/shows/{sid}/produce", {})
        self.assertEqual(self.wait(sid)["state"], "done")
        self.assertEqual(before, {p: p.stat().st_mtime_ns for p in before})
        call(f"/api/shows/{sid}/redo", {"episode": 1, "shot": "s02"})
        self.assertEqual(self.wait(sid)["state"], "done")
        changed = {p.relative_to(where).as_posix() for p in before if p.stat().st_mtime_ns != before[p]}
        self.assertEqual(changed, {"s02/clip.mp4", "s02/fitted.mp4", "s02/shot.mov", "episode.mp4"})

        # Music keeps the same length, and a saved character can star in the next show.
        media.ffmpeg("-f", "lavfi", "-i", "sine=f=220:d=1", script.folder(sid) / "music.wav")
        call(f"/api/shows/{sid}/produce", {})
        self.assertEqual(self.wait(sid)["state"], "done")
        self.assertAlmostEqual(media.duration(film), want, delta=0.06)
        entry = json.loads(call(f"/api/shows/{sid}/library", {"character": "ada"})[1])
        d = json.loads(call("/api/shows", {"title": "Next", "storyline": "x", "writer": "paste", "library": [entry["id"]]})[1])
        self.assertEqual(d["show"]["cast"][0]["name"], "Ada")

        # The player can jump around, and nothing outside the show can be read.
        code, body, head = call(f"/files/{sid}/ep01/episode.mp4", headers={"Range": "bytes=10-19"})
        self.assertEqual((code, len(body)), (206, 10))
        self.assertEqual(call(f"/files/{sid}/..%2f..%2fconfig.json")[0], 404)
        self.assertEqual(call(f"/files/{sid}/show.json")[0], 404)

    def test_other_websites_are_refused(self):
        self.assertEqual(call("/api/shows", {"title": "x"}, {"Origin": "https://example.com"})[0], 403)
        self.assertEqual(call("/api/shows", headers={"Host": "evil.example"})[0], 403)
        self.assertEqual(call("/api/shows", {"title": "x"}, {"Content-Type": "text/plain"})[0], 400)
        self.assertEqual(call("/api/config", {"comfy_url": "http://x"})[0], 400)

    def test_failure_is_reported_and_stop_works(self):
        sid = self.make_show()
        call(f"/api/shows/{sid}/approve", {})
        with mock.patch.object(media, "test_card", side_effect=RuntimeError("the card broke")):
            call(f"/api/shows/{sid}/produce", {})
            job = self.wait(sid)
        self.assertEqual((job["state"], job["error"]), ("failed", "the card broke"))
        call(f"/api/shows/{sid}/produce", {})
        call(f"/api/shows/{sid}/cancel", {})
        self.assertEqual(self.wait(sid)["state"], "stopped")


if __name__ == "__main__":
    unittest.main()
