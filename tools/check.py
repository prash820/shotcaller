#!/usr/bin/env python3
"""Measures a finished film against the house specs and writes a contact sheet to read.

  python3 tools/check.py <film.mp4> [--target -14] [--max-hold 1.0] [--end-card 2.5]

Checks size (1080 x 1920), frame rate (30), loudness (target, within 1 LU), true peak (at or under -1 dBFS),
frozen stretches longer than --max-hold (ignoring the end card) and black frames. Writes <film>-sheet.jpg, one
frame a second. A pass here means the numbers are right. It does not mean the film is good: read the sheet,
and have a person watch and listen before it goes anywhere.
"""
import argparse, json, re, subprocess, sys
ap = argparse.ArgumentParser(); ap.add_argument("film"); ap.add_argument("--target", type=float, default=-14.0)
ap.add_argument("--max-hold", type=float, default=1.0); ap.add_argument("--end-card", type=float, default=2.5)
a = ap.parse_args()
def err(args): return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", *args], capture_output=True, text=True).stderr
info = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-print_format", "json", "-show_streams", "-show_format", a.film]))
v = next(s for s in info["streams"] if s["codec_type"] == "video"); au = [s for s in info["streams"] if s["codec_type"] == "audio"]
d = float(info["format"]["duration"]); num, den = v["r_frame_rate"].split("/"); fps = float(num) / float(den)
rows = [("Size", f'{v["width"]} x {v["height"]}', v["width"] == 1080 and v["height"] == 1920),
        ("Frame rate", f"{fps:g} fps", abs(fps - 30) < 0.01), ("Length", f"{d:.1f} s", True)]
if au:
    e = err(["-i", a.film, "-af", "ebur128=peak=true", "-f", "null", "-"]); tail = e[e.rfind("Summary:"):]
    i = float(re.search(r"I:\s+(-?[\d.]+) LUFS", tail).group(1)); pk = float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", tail).group(1))
    rows += [("Loudness", f"{i:.1f} LUFS", abs(i - a.target) <= 1.0), ("True peak", f"{pk:.1f} dBFS", pk <= -1.0)]
else: rows.append(("Sound", "no audio stream", False))
e = err(["-i", a.film, "-vf", f"freezedetect=n=0.001:d={a.max_hold},blackdetect=d=0.2:pix_th=0.05", "-an", "-f", "null", "-"])
fz = [(float(s), float(x)) for s, x in zip(re.findall(r"freeze_start: ([\d.]+)", e), re.findall(r"freeze_duration: ([\d.]+)", e))]
fz = [f for f in fz if f[0] < d - a.end_card]
rows.append(("Frozen picture", ", ".join(f"{s:.1f} s for {x:.1f} s" for s, x in fz) or "none", not fz))
bl = re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", e)
rows.append(("Black frames", ", ".join(f"{s} to {x} s" for s, x in bl) or "none", not bl))
sheet = re.sub(r"\.\w+$", "", a.film) + "-sheet.jpg"; cols = 8; n = int(d) + 1
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.film, "-vf", f"fps=1,scale=216:-1,tile={cols}x{-(-n // cols)}", "-frames:v", "1", sheet])
for k, val, ok in rows: print(f"{'ok  ' if ok else 'FAIL'}  {k:15} {val}")
print(f"Sheet: {sheet}\nNot checked here: how it looks in motion, how the voice sounds, whether names are said right.")
sys.exit(0 if all(r[2] for r in rows) else 1)
