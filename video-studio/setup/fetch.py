"""Downloads one group of models (voices, pictures or wan). Safe to run again: finished files are skipped
and a broken download carries on where it stopped. Uses curl, which comes with Windows."""
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = Path(os.environ.get("STUDIO_HOME", HERE.parent))
rows = json.loads((HERE / "models.json").read_text())[sys.argv[1]]
todo = []
for name, size, url in rows:
    path = ROOT / name
    if path.exists() and path.stat().st_size == size:
        print("have", path.name)
    else:
        part = path.with_name(path.name + ".part")
        todo.append((path, part, size, url, size - (part.stat().st_size if part.exists() else 0)))
need = sum(t[4] for t in todo)
free = shutil.disk_usage(ROOT).free
if need + 3e9 > free:
    sys.exit(f"Not enough disk space: {need / 1e9:.0f} GB to download plus 3 GB to spare, but only {free / 1e9:.0f} GB is free.")
for path, part, size, url, _ in todo:
    path.parent.mkdir(parents=True, exist_ok=True)
    print(f"downloading {path.name} ({size / 1e9:.1f} GB)", flush=True)
    if not part.exists() or part.stat().st_size < size:
        code = subprocess.call(["curl", "-fL", "--retry", "5", "--retry-delay", "5", "-C", "-", "-o", str(part), url])
        if code:
            sys.exit(f"The download of {path.name} stopped (curl error {code}). Run the installer again to carry on.")
    if part.stat().st_size != size:
        got = part.stat().st_size
        part.unlink()
        sys.exit(f"{path.name} came down the wrong size ({got} instead of {size} bytes). It was removed. Run the installer again.")
    os.replace(part, path)
