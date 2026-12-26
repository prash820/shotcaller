#!/usr/bin/env python3
"""Measures a folder of reference videos so a brand can copy their grammar, not their content.

  python3 teardown.py <videos_dir> <out_dir> [--no-transcript]

Per video: specs, every cut (shot list with durations), 1 fps contact sheets with timestamps,
loudness, the narrator's median pitch, and a word-timed transcript (mlx-whisper in ~/.venvs/whisper).
Writes <out_dir>/<video>/sheet_N.jpg and <out_dir>/<video>/transcript.json, plus summary.json and
summary.md across all videos. Needs ffmpeg and Pillow. Reads the videos; never changes them.
"""
import json, os, re, subprocess, sys, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont

WHISPER = os.path.expanduser("~/.venvs/whisper/bin/python")
FONT = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"


def run(*cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def probe(f):
    p = json.loads(run("ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", f).stdout)
    v = next(s for s in p["streams"] if s["codec_type"] == "video")
    n, d = map(int, v["avg_frame_rate"].split("/"))
    return {"seconds": round(float(p["format"]["duration"]), 2), "size": f'{v["width"]}x{v["height"]}', "fps": round(n / d, 2) if d else 0}


def cuts(f, threshold=0.3):
    err = run("ffmpeg", "-hide_banner", "-i", f, "-vf", f"select='gt(scene,{threshold})',showinfo", "-an", "-f", "null", "-").stderr
    return [round(float(t), 2) for t in re.findall(r"pts_time:([\d.]+)", err)]


def loudness(f):
    err = run("ffmpeg", "-nostats", "-hide_banner", "-i", f, "-af", "ebur128=peak=true", "-f", "null", "-").stderr
    tail = err[err.rfind("Summary"):]
    i, pk = re.search(r"I:\s+(-?[\d.]+)", tail), re.search(r"Peak:\s+(-?[\d.]+)", tail)
    return {"lufs": float(i.group(1)) if i else None, "peak_db": float(pk.group(1)) if pk else None}


def audio(f, path, rate=16000):
    run("ffmpeg", "-v", "error", "-y", "-i", f, "-vn", "-ac", "1", "-ar", str(rate), path)
    return path if os.path.exists(path) else None


def pitch(path):
    # Autocorrelation F0 over the loud frames; enough to tell two narrators apart, not to name one.
    w = wave.open(path)
    x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float)
    sr, n, hop, f0 = w.getframerate(), int(0.04 * w.getframerate()), int(0.01 * w.getframerate()), []
    floor = np.sqrt(np.mean(x ** 2)) * 0.8
    for i in range(0, len(x) - n, hop):
        fr = x[i:i + n] * np.hanning(n)
        if np.sqrt(np.mean(fr ** 2)) < floor:
            continue
        ac = np.correlate(fr, fr, "full")[n - 1:]
        lo, hi = sr // 320, sr // 65
        k = lo + int(np.argmax(ac[lo:hi]))
        if ac[k] > 0.45 * ac[0]:
            f0.append(sr / k)
    return round(float(np.median(f0)), 1) if f0 else None


def transcript(path, out):
    if not os.path.exists(WHISPER):
        return None
    code = ("import sys, json, mlx_whisper; r = mlx_whisper.transcribe(sys.argv[1], path_or_hf_repo='mlx-community/whisper-large-v3-turbo',"
            " word_timestamps=True); json.dump(r, open(sys.argv[2], 'w'))")
    run(WHISPER, "-I", "-c", code, path, out)
    return json.load(open(out)) if os.path.exists(out) else None


def sheets(f, out):
    frames = os.path.join(out, "frames")
    os.makedirs(frames, exist_ok=True)
    run("ffmpeg", "-v", "error", "-y", "-ss", "0.5", "-i", f, "-vf", "fps=1,scale=360:-2", os.path.join(frames, "%03d.jpg"))
    names = sorted(os.listdir(frames))
    font = ImageFont.truetype(FONT, 26) if os.path.exists(FONT) else ImageFont.load_default()
    made = []
    for part in range(0, len(names), 20):
        chunk = [Image.open(os.path.join(frames, n)) for n in names[part:part + 20]]
        w, h, cols = chunk[0].width, chunk[0].height, 5
        sheet = Image.new("RGB", (w * cols, h * ((len(chunk) + cols - 1) // cols)), (255, 0, 255))
        d = ImageDraw.Draw(sheet)
        for k, im in enumerate(chunk):
            x, y = (k % cols) * w, (k // cols) * h
            sheet.paste(im, (x, y))
            d.rectangle([x, y, x + 86, y + 34], fill=(255, 0, 255))
            d.text((x + 6, y + 3), f"{part + k + 0.5:.1f}s", fill="white", font=font)
        path = os.path.join(out, f"sheet_{part // 20 + 1}.jpg")
        sheet.save(path, quality=82)
        made.append(path)
    for n in names:
        os.remove(os.path.join(frames, n))
    os.rmdir(frames)
    return made


def shot_sheet(f, out, bounds):
    # One frame from the middle of every shot, labelled start and length: the 1 fps sheets miss sub-second shots.
    font = ImageFont.truetype(FONT, 24) if os.path.exists(FONT) else ImageFont.load_default()
    tiles = []
    for a, b in list(zip(bounds, bounds[1:]))[:40]:
        raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{(a + b) / 2:.3f}", "-i", f, "-frames:v", "1", "-vf", "scale=270:-2", "-f", "image2pipe", "-vcodec", "png", "-"], capture_output=True).stdout
        if raw:
            from io import BytesIO
            tiles.append((Image.open(BytesIO(raw)).convert("RGB"), a, b - a))
    if not tiles:
        return None
    w, h, cols = tiles[0][0].width, tiles[0][0].height, 8
    sheet = Image.new("RGB", (w * cols, h * ((len(tiles) + cols - 1) // cols)), (255, 0, 255))
    d = ImageDraw.Draw(sheet)
    for k, (im, a, n) in enumerate(tiles):
        x, y = (k % cols) * w, (k // cols) * h
        sheet.paste(im, (x, y))
        d.rectangle([x, y, x + 150, y + 30], fill=(255, 0, 255))
        d.text((x + 5, y + 2), f"{a:.2f}s +{n:.2f}", fill="white", font=font)
    path = os.path.join(out, "shots.jpg")
    sheet.save(path, quality=82)
    return path


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 2:
        sys.exit(__doc__)
    src, dest = args
    os.makedirs(dest, exist_ok=True)
    rows = []
    for name in sorted(f for f in os.listdir(src) if f.lower().endswith((".mp4", ".mov", ".webm"))):
        f, out = os.path.join(src, name), os.path.join(dest, os.path.splitext(name)[0])
        os.makedirs(out, exist_ok=True)
        r = {"video": name, **probe(f)}
        c = cuts(f)
        shots = np.diff([0.0, *c, r["seconds"]])
        r.update(cuts=len(c), cut_times=c, cuts_per_min=round(len(c) / r["seconds"] * 60, 1), median_shot_s=round(float(np.median(shots)), 2), **loudness(f))
        wav = audio(f, os.path.join(out, "audio.wav"))
        r["narrator_f0_hz"] = pitch(wav) if wav else None
        t = None if "--no-transcript" in sys.argv or not wav else transcript(wav, os.path.join(out, "transcript.json"))
        if t:
            words = [w for s in t["segments"] for w in s.get("words", [])]
            r["words"], r["wpm"] = len(words), round(len(words) / r["seconds"] * 60)
            r["text"] = t["text"].strip()
        # Under 60 words a minute is music, not a narrator: Whisper invents lines over music and the pitch is the melody's.
        if t and r.get("wpm", 0) < 60:
            r.update(music_only=True, narrator_f0_hz=None, text="", words=0, wpm=0)
        if wav:
            os.remove(wav)
        r["shots_sheet"] = shot_sheet(f, out, [0.0, *c, r["seconds"]])
        r["sheets"] = sheets(f, out)
        rows.append(r)
        voice = "music only" if r.get("music_only") else f'narrator F0 {r["narrator_f0_hz"]} Hz, {r.get("wpm", "?")} wpm'
        print(f'{name}: {r["seconds"]} s, {r["cuts"]} cuts ({r["cuts_per_min"]}/min, median shot {r["median_shot_s"]} s), {r["lufs"]} LUFS, {voice}')
    json.dump(rows, open(os.path.join(dest, "summary.json"), "w"), indent=1)
    with open(os.path.join(dest, "summary.md"), "w") as md:
        md.write("| Video | Length | Cuts/min | Median shot | LUFS | Narrator F0 | Words/min |\n|---|---|---|---|---|---|---|\n")
        for r in rows:
            md.write(f'| {r["video"]} | {r["seconds"]} s | {r["cuts_per_min"]} | {r["median_shot_s"]} s | {r["lufs"]} | {r["narrator_f0_hz"]} | {r.get("wpm", "")} |\n')
    print(f"\nWrote {dest}/summary.md and a folder of contact sheets per video.")


if __name__ == "__main__":
    main()
