#!/usr/bin/env python3
"""Scratch voice for timing only (macOS "say", free, offline). Never ship it: swap in your real voice tool.

  python3 tools/voice_say.py <script.txt> <lines_dir> [--voice Daniel] [--rate 175]

script.txt holds one spoken line per row; rows starting with # are notes. Writes 01.wav, 02.wav, ... which is
the same contract every voice tool must meet for tools/mix.py: one audio file per line, named in order.
"""
import argparse, os, subprocess, sys
ap = argparse.ArgumentParser(); ap.add_argument("script"); ap.add_argument("out"); ap.add_argument("--voice", default="Daniel"); ap.add_argument("--rate", default="175")
a = ap.parse_args(); os.makedirs(a.out, exist_ok=True)
lines = [l.strip() for l in open(a.script) if l.strip() and not l.startswith("#")]
for n, l in enumerate(lines, 1):
    aiff = os.path.join(a.out, f"{n:02d}.aiff"); wav = aiff[:-5] + ".wav"
    if subprocess.run(["say", "-v", a.voice, "-r", a.rate, "-o", aiff, l]).returncode: sys.exit("say failed (macOS only)")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", aiff, wav], check=True); os.remove(aiff)
print(f"{len(lines)} scratch lines -> {a.out}")
