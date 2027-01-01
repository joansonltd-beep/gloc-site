"""Step 1: turn a storyline into characters, dialogue and shots."""
import json
import urllib.error
import urllib.request

from . import script

RULES = f"""Rules for shots:
- One shot shows at most one character. "on_screen" is that character's id, or "" for scenery.
- "speaker" is a character's id, "narrator", or "" when nobody speaks. "line" holds only the spoken words, under 25 words.
- "action" says what we see happening. "setting" says the place. Neither may contain dialogue.
- "camera" is framing, such as "close-up, eye level" or "wide shot, low angle".
- "lighting" is the light and mood of the picture.
- "move" is one of: {", ".join(script.MOVES)}.
- Change the move from shot to shot. Use "static" at most once in an episode.
- "seconds" is how long a silent shot lasts, 2 to 6.
- People talk the way real people talk. Each episode has a beginning, a turn and an ending that makes sense.
Rules for characters:
- "id" is lower case letters. "look" is a fixed physical description: age, build, skin tone, hair, face, clothes. No personality. People fit where the story is set, and relatives look related."""

VOICE_RULE = f"""- "voice": ids starting af_ or bf_ are women, am_ or bm_ are men. a = American accent, b = British accent. Choose from: {", ".join(script.VOICES)}."""

S = {"type": "string"}
CHARACTERS = {"type": "array", "minItems": 1, "maxItems": 5, "items": {
    "type": "object", "required": ["id", "name", "person", "look"],
    "properties": {"id": S, "name": S, "person": {"type": "string", "enum": ["woman", "man"]}, "look": S}}}
# Small models mix up the voice names, so they only say "woman" or "man" and the studio picks the voice.
CASTING = {"woman": ["af_heart", "bf_emma", "af_bella", "bf_isabella", "af_nova"],
           "man": ["am_michael", "bm_fable", "am_fenrir", "bm_lewis", "am_puck"]}


def give_voices(new, cast):
    taken = {c["voice"] for c in cast}
    for c in new:
        pool = CASTING[c["person"]]
        c["voice"] = next((v for v in pool if v not in taken), pool[0])
        if c["person"] not in c["look"].lower().split():
            c["look"] = f"{c['person']}, {c['look']}"       # keeps the portrait and the voice in step
        taken.add(c["voice"])
    return new


def _shots(count, ids):
    props = {"on_screen": {"type": "string", "enum": ids + [""]}, "action": S, "setting": S, "camera": S,
             "lighting": S, "move": {"type": "string", "enum": list(script.MOVES)},
             "speaker": {"type": "string", "enum": ids + ["narrator", ""]}, "line": S,
             "seconds": {"type": "number"}}
    return {"type": "object", "required": ["shots"], "properties": {"shots": {
        "type": "array", "minItems": count, "maxItems": count,
        "items": {"type": "object", "required": list(props), "properties": props}}}}


def _cast_text(cast):
    keep = [{k: c[k] for k in ("id", "name", "look", "voice")} for c in cast]
    return f"Use these existing characters exactly as given: {json.dumps(keep)}\n" if keep else ""


def paste_prompt(show):
    """One prompt to copy into the Claude app; the reply is pasted back into the dashboard."""
    example = {"title": show["title"], "logline": "...", "style": "...", "narrator_voice": "bm_george",
               "characters": [{"id": "...", "name": "...", "look": "...", "voice": "af_heart"}],
               "episodes": [{"title": "...", "shots": [{
                   "on_screen": "...", "action": "...", "setting": "...", "camera": "...", "lighting": "...",
                   "move": "push_in", "speaker": "...", "line": "...", "seconds": 3}]}]}
    return (f"Write a video series called \"{show['title']}\" as JSON.\n\nStoryline:\n{show['storyline']}\n\n"
            f"Write {show['want_episodes']} episode(s) with about {show['want_shots']} shots each.\n"
            f"{_cast_text(show['cast'])}\"style\" is one visual style used in every picture, such as "
            f"\"realistic film still, natural colour\".\n\n{RULES}\n{VOICE_RULE}\n\n"
            f"Reply with only the JSON, in exactly this layout:\n{json.dumps(example, indent=1)}")


def parse_paste(text):
    """Accept JSON with or without the code fence or the sentence a chat app adds around it."""
    start, end = text.find("{"), text.rfind("}")
    if start < 0 or end < start:
        raise ValueError("No script found in the pasted text. Copy Claude's whole reply.")
    try:
        return json.loads(text[start:end + 1])
    except json.JSONDecodeError as e:
        raise ValueError(f"The pasted script is cut off or damaged near line {e.lineno}. Copy the whole reply again.")


def _ask(cfg, prompt, schema, last=False):
    body = {"model": cfg["ollama_model"], "stream": False, "think": False, "format": schema,
            "keep_alive": 0 if last else "10m", "options": {"num_ctx": 8192, "temperature": 0.7},
            "messages": [{"role": "system", "content": "You write short video series. Reply in JSON only."},
                         {"role": "user", "content": prompt}]}
    req = urllib.request.Request(cfg["ollama_url"].rstrip("/") + "/api/chat", json.dumps(body).encode(),
                                 {"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=1800) as r:
            reply = json.load(r)
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"Ollama refused the request: {e.read().decode(errors='replace')[:300]}")
    except (urllib.error.URLError, ConnectionError, TimeoutError) as e:
        raise RuntimeError(f"Ollama is not answering at {cfg['ollama_url']}. Start Ollama and try again. "
                           f"({getattr(e, 'reason', e)})")
    if reply.get("done_reason") == "length":
        raise ValueError("The writing model ran out of room. Ask for fewer shots.")
    return json.loads(reply["message"]["content"])


def _try(log, what, attempt):
    """Small local models slip now and then, so allow three tries."""
    for n in range(1, 4):
        try:
            return attempt()
        except (ValueError, KeyError) as e:
            log(f"{what}, try {n}: {e}")
            error = e
    raise RuntimeError(f"{what} failed three times. Last problem: {error}")


def write(show, cfg, log, check):
    brief = f"Series title: {show['title']}\nStoryline:\n{show['storyline']}\n\n"
    total = show["want_episodes"]
    plan_schema = {"type": "object", "required": ["logline", "style", "episodes"] + ([] if show["cast"] else ["characters"]),
                   "properties": {"logline": S, "style": S, "characters": CHARACTERS, "episodes": {
                       "type": "array", "minItems": total, "maxItems": total, "items": {
                           "type": "object", "required": ["title", "summary"],
                           "properties": {"title": S, "summary": S}}}}}

    def plan():
        p = _ask(cfg, f"{brief}{_cast_text(show['cast'])}Plan this series. Give a logline, one visual style for every "
                      f"picture (for example \"realistic film still, natural colour\"), the characters, and {total} "
                      f"episode(s), each with a title and a three sentence summary.\n\n{RULES}", plan_schema)
        known = {c["id"] for c in show["cast"]}
        p["characters"] = show["cast"] + give_voices(
            [c for c in p.get("characters", []) if script.slug(c["id"]) not in known], show["cast"])
        probe, problems = script.clean({**p, "title": show["title"], "episodes": [
            {"shots": [{"action": "x"}]} for _ in p["episodes"]]})
        if problems:
            raise ValueError("; ".join(problems))
        return {**probe, "episodes": p["episodes"]}

    log("Planning characters and episodes")
    p = _try(log, "Planning", plan)
    ids = [c["id"] for c in p["characters"]]
    cast = json.dumps([{"id": c["id"], "name": c["name"]} for c in p["characters"]])
    outline = "\n".join(f"Episode {i}: {e['title']}. {e['summary']}" for i, e in enumerate(p["episodes"], 1))
    episodes = []
    for i, e in enumerate(p["episodes"], 1):
        check()
        log(f"Writing episode {i} of {total}")

        def one():
            r = _ask(cfg, f"{brief}Characters: {cast}\n\nAll episodes:\n{outline}\n\nWrite episode {i}, "
                          f"\"{e['title']}\", as exactly {show['want_shots']} shots in order. Most shots have a spoken "
                          f"line.\n\n{RULES}", _shots(show["want_shots"], ids), last=i == total)
            ep = {"title": e["title"], "shots": r["shots"]}
            _, problems = script.clean({**p, "episodes": [ep]})
            if problems:
                raise ValueError("; ".join(problems))
            return ep
        episodes.append(_try(log, f"Episode {i}", one))
    final, _ = script.clean({**p, "episodes": episodes})
    return final
