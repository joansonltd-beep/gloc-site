"""FFmpeg, Kokoro voices, Whisper timing and MuseTalk lip sync."""
import json
import math
import os
import re
import shutil
import subprocess
import tempfile
import wave
from pathlib import Path

from . import config

FPS = 25        # MuseTalk works best at 25, so everything uses it
LEAD = 0.25     # silence before a line
TAIL = 0.45     # silence after a line
NO_WINDOW = getattr(subprocess, "CREATE_NO_WINDOW", 0)


def run(args, cwd=None):
    p = subprocess.run([str(a) for a in args], cwd=cwd, capture_output=True, text=True, encoding="utf-8",
                       errors="replace", stdin=subprocess.DEVNULL, creationflags=NO_WINDOW)
    if p.returncode:
        raise RuntimeError(f"{Path(str(args[0])).name} failed: {(p.stderr or p.stdout).strip()[-600:]}")
    return p.stdout


def ffmpeg(*args, cwd=None):
    run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", *args], cwd)


def duration(path):
    return float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path]))


def frames_up(seconds):
    """Round up to a whole number of frames so sound and picture never drift apart."""
    return max(1, math.ceil(seconds * FPS - 1e-6))


# ---------- voices ----------
_kokoro = None


def speak(text, voice, out):
    global _kokoro
    if _kokoro is None:
        from kokoro_onnx import Kokoro
        model, voices = config.MODELS / "kokoro-v1.0.onnx", config.MODELS / "voices-v1.0.bin"
        if not model.exists() or not voices.exists():
            raise RuntimeError("The voice files are missing. Run the installer again.")
        _kokoro = Kokoro(str(model), str(voices))
    import soundfile
    audio, rate = _kokoro.create(text, voice=voice, speed=1.0, lang="en-gb" if voice[0] == "b" else "en-us")
    soundfile.write(str(out), audio, rate, subtype="PCM_16")


def pad_voice(voice, frames, out):
    """The shot's full soundtrack: the line with silence either side, or just silence."""
    length = frames / FPS
    if voice:
        ffmpeg("-i", voice, "-af", f"adelay={int(LEAD * 1000)}:all=1,apad", "-t", f"{length:.3f}",
               "-ar", 48000, "-ac", 2, "-c:a", "pcm_s16le", out)
    else:
        ffmpeg("-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo", "-t", f"{length:.3f}", "-c:a", "pcm_s16le", out)


# ---------- pictures ----------
def test_card(seed, w, h, out):
    ffmpeg("-f", "lavfi", "-i", f"testsrc2=s={w}x{h}", "-vf", f"hue=h={seed % 360}", "-frames:v", 1, out)


def camera_move(still, move, frames, w, h, out):
    """Move a virtual camera over a still. Enlarging first keeps slow moves from shaking."""
    t = f"on/{max(frames - 1, 1)}"
    cx, cy = "(iw-iw/zoom)/2", "(ih-ih/zoom)/2"
    z, x, y = {
        "push_in": (f"1+0.14*{t}", cx, cy), "pull_out": (f"1.14-0.14*{t}", cx, cy),
        "pan_left": ("1.14", f"(iw-iw/zoom)*(1-{t})", cy), "pan_right": ("1.14", f"(iw-iw/zoom)*{t}", cy),
        "tilt_up": ("1.14", cx, f"(ih-ih/zoom)*(1-{t})"), "tilt_down": ("1.14", cx, f"(ih-ih/zoom)*{t}"),
        "static": ("1", "0", "0"),
    }[move]
    ffmpeg("-i", still, "-vf",
           f"scale={w * 3}:{h * 3}:force_original_aspect_ratio=increase,crop={w * 3}:{h * 3},"
           f"zoompan=z='{z}':x='{x}':y='{y}':d={frames}:s={w}x{h}:fps={FPS},format=yuv420p",
           "-frames:v", frames, "-c:v", "libx264", "-crf", 16, "-preset", "veryfast", out)


def fit(clip, frames, w, h, out):
    """Make a clip exactly the right length: trim it, or slow it up to 1.6 times and then hold the last frame."""
    need, have = frames / FPS, duration(clip)
    slow = min(max(need / have, 1.0), 1.6)
    ffmpeg("-i", clip, "-an", "-vf",
           f"setpts={slow:.4f}*(PTS-STARTPTS),fps={FPS},scale={w}:{h}:force_original_aspect_ratio=increase,"
           f"crop={w}:{h},setsar=1,tpad=stop_mode=clone:stop_duration={need:.3f},format=yuv420p",
           "-frames:v", frames, "-c:v", "libx264", "-crf", 16, "-preset", "veryfast", out)


def mux(picture, sound, frames, out):
    ffmpeg("-i", picture, "-i", sound, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "pcm_s16le",
           "-t", f"{frames / FPS:.3f}", out)


# ---------- lip sync ----------
def lipsync(cfg, picture, sound, out):
    home, python = Path(cfg["musetalk_dir"] or "."), cfg["musetalk_python"]
    if not cfg["musetalk_dir"] or not (home / "scripts" / "inference.py").exists() or not Path(python).exists():
        raise RuntimeError("Lip sync is ticked, but MuseTalk is not set up. Untick it, or see the README.")
    work = Path(tempfile.mkdtemp(prefix="lips"))
    try:
        # MuseTalk builds shell commands without quotes, so a space in any path breaks it.
        if " " in str(work):
            raise RuntimeError(f"MuseTalk cannot use a folder with a space in its name: {work}. "
                               "Set the TEMP variable to a folder such as C:\\temp.")
        shutil.copy(picture, work / "face.mp4")
        shutil.copy(sound, work / "voice.wav")
        (work / "job.yaml").write_text(json.dumps({"task_0": {
            "video_path": str(work / "face.mp4"), "audio_path": str(work / "voice.wav"), "result_name": "done.mp4"}}))
        weights = home / "models" / "musetalkV15"
        said = run([python, "-m", "scripts.inference", "--inference_config", work / "job.yaml",
                    "--result_dir", work / "r" / "out", "--unet_model_path", weights / "unet.pth",
                    "--unet_config", weights / "musetalk.json", "--version", "v15",
                    "--use_float16", "--batch_size", 2], cwd=home)
        done = work / "r" / "out" / "v15" / "done.mp4"
        if not done.exists():   # MuseTalk reports success even when it fails
            raise RuntimeError("MuseTalk could not sync this shot. It needs a clear, front-facing face. "
                               f"Its last words: {said.strip()[-300:]}")
        shutil.move(done, out)
    finally:
        shutil.rmtree(work, ignore_errors=True)


# ---------- subtitles ----------
_whisper = None


def heard_words(audio, model):
    """Word start and end times from Whisper."""
    global _whisper
    if _whisper is None:
        from faster_whisper import WhisperModel
        _whisper = WhisperModel(model, device="cpu", compute_type="int8", download_root=str(config.MODELS / "whisper"))
    segments, _ = _whisper.transcribe(str(audio), language="en", word_timestamps=True)
    return [(w.start, w.end) for s in segments for w in s.words or []]


def split_line(text, limit):
    """Break a line into captions of even length, so no word is left on its own."""
    cues, sentence = [], []
    words = text.split()
    for n, word in enumerate(words, 1):
        sentence.append(word)
        if n < len(words) and not re.search(r"[.!?][\"']?$", word):
            continue
        parts = math.ceil(len(" ".join(sentence)) / limit)
        while True:
            goal, rows = len(" ".join(sentence)) / parts, [[]]
            for w in sentence:
                # Start a new caption once adding half of this word would pass the even share.
                if rows[-1] and len(rows) < parts and len(" ".join(rows[-1])) + len(w) / 2 > goal:
                    rows.append([])
                rows[-1].append(w)
            if all(len(" ".join(r)) <= limit or len(r) == 1 for r in rows) or parts >= len(sentence):
                break
            parts += 1
        # Very short sentences share a caption with the one before.
        if cues and len(rows) == 1 and len(" ".join(cues[-1] + rows[0])) <= limit:
            cues[-1] += rows[0]
        else:
            cues += rows
        sentence = []
    return cues


def captions(text, words, start, end, limit):
    """Words come from the script, so names are spelled right; the timing comes from Whisper."""
    cues = split_line(text, limit)
    total = sum(map(len, cues))

    def at(i):  # when script word i starts
        if words:
            return words[min(round(i * len(words) / total), len(words) - 1)][0]
        return start + (end - start) * i / total
    out, i = [], 0
    for cue in cues:
        a = max(at(i), out[-1][1] if out else start)
        i += len(cue)
        b = at(i) if i < total else end
        out.append((a, max(b, a + 0.3), " ".join(cue)))
    return out


def srt(cues):
    def clock(t):
        ms = round(t * 1000)
        return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"
    return "".join(f"{n}\n{clock(a)} --> {clock(b)}\n{text}\n\n" for n, (a, b, text) in enumerate(cues, 1))


# ---------- assembly ----------
def assemble(shots, srt_file, burn, portrait, music, out):
    """Join the shots, add captions and music, and level the sound."""
    folder = out.parent
    lst = folder / "shots.txt"
    lst.write_text("".join(f"file '{s.relative_to(folder).as_posix()}'\n" for s in shots), encoding="utf-8")
    args = ["-f", "concat", "-safe", 0, "-i", lst.name]
    picture = "null"
    if burn and srt_file.stat().st_size:
        style = f"FontName=Arial,Bold=1,FontSize={11 if portrait else 17},Outline=1.2,Shadow=0,MarginV={50 if portrait else 18}"
        # Run inside the folder: FFmpeg's caption filter cannot cope with C:\ paths.
        picture = f"subtitles={srt_file.name}:force_style='{style}'"
    graph = f"[0:v]{picture}[v];"
    if music:
        args += ["-stream_loop", -1, "-i", os.path.abspath(music)]
        graph += ("[0:a]asplit[say][key];[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.35[bed];"
                  "[bed][key]sidechaincompress=threshold=0.03:ratio=8:attack=20:release=400[low];"
                  "[say][low]amix=inputs=2:duration=first:normalize=0[mix];")
    else:
        graph += "[0:a]anull[mix];"
    graph += "[mix]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]"
    ffmpeg(*args, "-filter_complex", graph, "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-crf", 19,
           "-preset", "medium", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", out.name, cwd=folder)
    lst.unlink()


def wav_seconds(path):
    with wave.open(str(path)) as w:
        return w.getnframes() / w.getframerate()
