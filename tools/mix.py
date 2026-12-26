#!/usr/bin/env python3
"""Builds the film's sound from one voice file per line, plus an optional music bed.

  python3 tools/mix.py <lines_dir> <out_dir> [--bed music.mp3] [--gaps 0.45,0.5,0.9] [--gap 0.5]
                       [--lead 0.15] [--tail 2.4] [--bed-start 0] [--bed-db -10] [--target -14]

Lines are read in name order (01.wav, 02.mp3, ...), from any voice tool. Each is trimmed of silence, levelled,
and placed after the one before with a gap. Writes vo.wav (voice alone, for transcription), mix.wav (voice over the
ducked bed, mastered) and timings.json (where each line starts, how long it runs, the film length).
Needs ffmpeg and ffprobe. Python standard library only.
"""
import argparse, json, os, re, subprocess, sys, tempfile

def run(cmd):
    p = subprocess.run(cmd, capture_output=True, text=True)
    if p.returncode: sys.exit("ffmpeg failed:\n" + " ".join(cmd) + "\n" + p.stderr[-1500:])
    return p.stderr

def dur(f):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).decode())

def loudness(f):
    err = run(["ffmpeg", "-hide_banner", "-nostats", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-"])
    tail = err[err.rfind("Summary:"):]
    i = float(re.search(r"I:\s+(-?[\d.]+) LUFS", tail).group(1)); pk = float(re.search(r"Peak:\s+(-?[\d.]+) dBFS", tail).group(1))
    return i, pk

ap = argparse.ArgumentParser()
ap.add_argument("lines"); ap.add_argument("out")
ap.add_argument("--bed"); ap.add_argument("--gaps"); ap.add_argument("--gap", type=float, default=0.5)
ap.add_argument("--lead", type=float, default=0.15); ap.add_argument("--tail", type=float, default=2.4)
ap.add_argument("--bed-start", type=float, default=0.0); ap.add_argument("--bed-db", type=float, default=-10.0)
ap.add_argument("--target", type=float, default=-14.0)
a = ap.parse_args()

files = sorted(f for f in os.listdir(a.lines) if f.lower().endswith((".wav", ".mp3", ".m4a", ".flac", ".ogg", ".aiff")))
if not files: sys.exit("No audio files in " + a.lines)
os.makedirs(a.out, exist_ok=True)
tmp = tempfile.mkdtemp()

# 1. Trim silence from both ends of each line, level it, make it 48 kHz mono.
TRIM = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse"
clean = []
for n, f in enumerate(files):
    o = os.path.join(tmp, f"l{n:02d}.wav")
    run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(a.lines, f), "-af", TRIM + ",loudnorm=I=-17:TP=-2:LRA=11", "-ar", "48000", "-ac", "1", o])
    clean.append(o)
durs = [dur(f) for f in clean]

# 2. Place the lines: lead-in, then each line after the last one plus its gap.
gaps = [float(x) for x in a.gaps.split(",")] if a.gaps else []
gaps += [a.gap] * (len(files) - 1 - len(gaps))
starts, t = [], a.lead
for n, d in enumerate(durs):
    starts.append(round(t, 3)); t += d + (gaps[n] if n < len(gaps) else 0)
total = round(starts[-1] + durs[-1] + a.tail, 2)

ins, parts = [], []
for n, f in enumerate(clean):
    ins += ["-i", f]; parts.append(f"[{n}:a]adelay={int(starts[n] * 1000)}:all=1[a{n}]")
graph = ";".join(parts) + ";" + "".join(f"[a{n}]" for n in range(len(clean))) + f"amix=inputs={len(clean)}:normalize=0,apad,atrim=0:{total}[v]"
vo = os.path.join(a.out, "vo.wav")
run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", graph, "-map", "[v]", "-ar", "48000", vo])

# 3. Put the bed under the voice (it ducks whenever the voice speaks), then master to the target loudness.
pre = os.path.join(tmp, "pre.wav")
if a.bed:
    g = (f"[1:a]atrim={a.bed_start}:{a.bed_start + total},asetpts=PTS-STARTPTS,aresample=48000,volume={a.bed_db}dB,"
         f"afade=t=in:d=0.4,afade=t=out:st={total - 1.6}:d=1.6[b];[0:a]asplit[v1][v2];"
         f"[b][v2]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[bd];[v1][bd]amix=inputs=2:normalize=0[m]")
    run(["ffmpeg", "-v", "error", "-y", "-i", vo, "-i", a.bed, "-filter_complex", g, "-map", "[m]", "-ar", "48000", "-ac", "2", pre])
else:
    run(["ffmpeg", "-v", "error", "-y", "-i", vo, "-ar", "48000", "-ac", "2", pre])

mix = os.path.join(a.out, "mix.wav"); gain = 0.0
for _ in range(3):   # gain, limit, measure; repeat because the limiter takes a little loudness back
    run(["ffmpeg", "-v", "error", "-y", "-i", pre, "-af", f"volume={gain + a.target - loudness(pre)[0]:.2f}dB,alimiter=limit=0.84:level=false,atrim=0:{total}", "-ar", "48000", mix])
    i, pk = loudness(mix)
    if abs(i - a.target) <= 0.3: break
    gain += a.target - i

json.dump({"starts": starts, "durs": [round(d, 3) for d in durs], "gaps": gaps, "total": total, "files": files},
          open(os.path.join(a.out, "timings.json"), "w"), indent=1)
print(f"{len(files)} lines, film length {total} s")
for f, s, d in zip(files, starts, durs): print(f"  {s:7.3f}  {d:6.3f} s  {f}")
print(f"mix.wav: {i:.1f} LUFS, peak {pk:.1f} dBFS (target {a.target} LUFS, peak under -1)")
