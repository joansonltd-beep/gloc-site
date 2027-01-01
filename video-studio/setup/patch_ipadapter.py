"""Makes the IP-Adapter node use the same number format as the picture model.
Without this it can stop with "mat1 and mat2 must have the same dtype" when ComfyUI stores the model in one
format and computes in another, as it may on GTX 16-series cards. Safe to run again."""
import sys
from pathlib import Path

path = Path(sys.argv[1]) / "CrossAttentionPatch.py"
text = path.read_text(encoding="utf-8")
fix = "    ip_k, ip_v = ip_k.to(dtype=q.dtype), ip_v.to(dtype=q.dtype)\n"
spot = "    if embeds_scaling == 'K+mean(V) w/ C penalty':\n"
if fix not in text:
    if text.count(spot) != 1:
        sys.exit("The IP-Adapter code is not the version this fix was written for.")
    path.write_text(text.replace(spot, fix + "\n" + spot), encoding="utf-8")
