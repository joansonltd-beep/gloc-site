import sys

from . import config

if len(sys.argv) > 1 and sys.argv[1] == "doctor":
    from .server import doctor
    rows = doctor(config.load())
    for r in rows:
        print(("ready    " if r["ok"] else "MISSING  ") + r["name"] + (f": {r['note']}" if r["note"] else ""))
    sys.exit(any(not r["ok"] for r in rows))
else:
    from .server import serve
    serve(open_browser="--no-browser" not in sys.argv)
