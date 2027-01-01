# Video Studio

Type a storyline, approve the script, and get a finished video with voices and captions. It runs on your own computer. Set up for a Surface Book 3 with an NVIDIA card.

| Step | Tool | What happens |
|---|---|---|
| Script | Ollama (qwen3:4b), or Claude by copy and paste | Characters, dialogue, framing, lighting and a prompt for each shot |
| Pictures | ComfyUI with Stable Diffusion XL | A portrait of each character, then a picture for each shot |
| Same face each time | IP-Adapter | Each shot with a character uses that character's portrait |
| Movement | FFmpeg camera move, or Wan 2.2 | Chosen for the whole studio or shot by shot |
| Voices | Kokoro | One voice for each character |
| Lip sync (optional) | MuseTalk | Ticked shot by shot |
| Captions | Whisper | Words come from the script, timing from Whisper |
| Final video | FFmpeg | Joins shots, lowers music under speech, levels the sound |

## Install on the Surface

1. Attach the screen to the keyboard base. The NVIDIA card is in the base.
2. Put this folder somewhere simple, such as `C:\VideoStudio`. Keep it out of OneDrive.
3. Have about 30 GB free.
4. Double-click `INSTALL.bat`. If it stops, run it again and it carries on.
5. Double-click `START.bat`. The studio opens at http://127.0.0.1:8765. The ComfyUI window takes a minute or so to be ready.
6. Open **Setup** and check each line says Ready.

`INSTALL.bat` adds Git, FFmpeg, Ollama and uv through winget. Everything else stays in this folder.

## Make a show

1. **New show**: enter a title, a storyline, the number of episodes and the shape.
2. Read the script. Change anything, then **Approve script**.
3. **Make portraits only** first. Press **New portrait** until each character looks right.
4. **Produce all episodes**.
5. Press **New picture** on any weak shot. Only that shot and the final join are redone.

**Save to library** keeps a character for other shows.

To add music, put `music.mp3`, `music.wav` or `music.m4a` in the show's folder and produce again.

To try the studio without the graphics card, choose **Test cards** in Setup.

## Claude in place of Ollama

Claude writes better scripts than a small local model. Choose "Claude, by copy and paste" when you make a show. Copy the instructions into the Claude app, then paste its reply back.

## Wan 2.2

**On the Surface.** Run `INSTALL-WAN.bat` (17 GB more). Then set a shot's video method to Wan 2.2. It makes 832 x 480 clips of up to 2 seconds, which are slowed or held to fit longer lines. Expect it to be very slow. It may run out of memory. Try one shot first.

**On a cloud GPU.** Rent a machine that has ComfyUI and the three Wan files listed in `setup/models.json`, in the same model folders. Put its address in Setup as the cloud GPU address. Only Wan shots use it. Clips are 1280 x 704 and up to 5 seconds. If the host needs an access token, set a Windows variable called `STUDIO_VIDEO_TOKEN` and restart. Anyone who has the address of an open ComfyUI can use it, so turn on your host's access control, and shut the machine down when you finish because it bills by the hour.

## Lip sync (optional)

MuseTalk needs its own older Python setup, so it is a separate install. Follow https://github.com/TMElyralab/MuseTalk. Then enter two things in Setup: the MuseTalk folder, and the `python.exe` in its environment. Tick **Lip sync** on shots where the speaker faces the camera. Neither path may contain a space.

## n8n (optional)

The dashboard already runs everything. Use n8n if you want a form that goes from storyline to finished video without stopping for approval, or if you want to add steps such as an email when it is done.

1. Install Node.js 24, then run `npx n8n`.
2. Import `n8n/ai-video-studio.json`.
3. Start the studio, then run the workflow.

If n8n runs in Docker, change `127.0.0.1` to `host.docker.internal` in the two HTTP steps.

## Final editing in Kdenlive

Each show's folder has `ep01/s01/shot.mov` and so on, without captions, plus `ep01/episode.srt`. Drag them into Kdenlive.

## Licences, if you plan to earn from the videos

Checked January 2027. Read them yourself before you publish for money.

- Kokoro, Wan 2.2 and IP-Adapter: Apache 2.0.
- SDXL and SDXL Lightning: CreativeML Open RAIL++-M. Commercial use is allowed, with a list of banned uses.
- MuseTalk: MIT. Its authors say commercial use of the weights should be confirmed with the HDTF dataset's owners, and it uses other models with their own terms.
- Many platforms ask you to label realistic AI video.

## Settings

Extra settings go in `config.json`. The names and defaults are in `studio/config.py`. Programs and models are pinned to versions tested together, so update them on purpose, not by habit.

Tests: `.venv\Scripts\python -m unittest discover -s tests`
