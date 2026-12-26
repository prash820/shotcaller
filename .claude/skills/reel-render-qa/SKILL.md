---
name: reel-render-qa
description: Capture, encode and check a reel, then hand it over with an honest report. Use when a film page is ready to render, when a render fails or tears, when loudness or frame checks are needed, or before telling anyone a video is done.
---

# Render and check

## Setup (once)

```
npm install                              # installs playwright-core
npx playwright-core install chromium     # downloads the browser it drives (ask before downloading)
```

Needs Node 18 or later, ffmpeg with ffprobe, and Python 3. If a browser is already installed elsewhere, set `CHROME_PATH` to it. If playwright-core lives elsewhere, set `PLAYWRIGHT_CORE` to its folder.

## 1. Stills before frames

A full render takes minutes. A still takes a second. Capture the moments that can go wrong and look at each one:

```
DUR=36.9 node tools/shoot.mjs films/x/index.html films/x/chk opaque 0,0.9,6.5,8.2,12.4,19.9,33.8
```

Always include second 0, each caption with a coloured number, each pop-in, each scoreboard at its final value, and the end card. Join them into one sheet to read at a glance:

```
ffmpeg -pattern_type glob -i 'films/x/chk/o_*.png' -vf "scale=360:-1,tile=7x1" films/x/chk/sheet.jpg
```

Look for: text over text, a caption over the subject, anything cut off, a number that differs from `FACTS.md`, an empty or unlit frame 0.

## 2. Full render

```
tools/render.sh films/x/index.html 36.9 films/x/audio/mix.wav films/x/out/x-draft1.mp4
```

It splits the frames across three browsers, checks the count, and encodes H.264 (CRF 15, yuv420p, AAC 256k, fast start). On a Mac it holds the machine awake. About 1,100 frames of a heavy scene take around eight minutes on an Apple-silicon laptop. Pass a fifth argument for more or fewer browsers.

Name drafts with a number and a word for what changed (`draft15-newvoice`). Never overwrite a draft someone has seen.

## 3. Measure

```
python3 tools/check.py films/x/out/x-draft1.mp4
```

| Check | Pass |
|---|---|
| Size | 1080 x 1920 |
| Frame rate | 30 fps |
| Loudness | -14 LUFS, within 1 |
| True peak | at or under -1 dBFS |
| Frozen picture | none over 1 s before the end card |
| Black frames | none |

It also writes a one-frame-a-second sheet beside the film. Read it top to bottom: does the story follow with no sound, and does brightness move one way?

Then transcribe the film's audio and compare with the script, to confirm no line was dropped or clipped.

## 4. The report

Say what was made, where it is, and what you checked. Then say what you did not. Use this every time:

> Checked by stills, a loudness reading, a freeze check and a transcript. I have not watched it in motion or listened to it.

List anything the person should look or listen for: a name the transcript garbled, a beat where a number may land off its word, placeholder music, a figure still to confirm. Problems go first, not last. If a check failed, give the reading.

## 5. After they watch

Their notes are usually short ("this is so fast", "don't like this format"). Fix the thing named, re-render, and record the note so the next film starts ahead: see `reel-index`, "Log the verdict".

## When a render goes wrong

- **Frames differ between runs, or tear at the range joins.** `setTime` is not pure. Find the state that carries over (a particle system stepping, a counter, `Math.random`).
- **Blank or half-drawn frames.** An asset had not loaded. Set `sceneReady` only after every texture and font resolves.
- **"renderer: SwiftShader" in the log.** The browser fell back to software rendering: slow and it may look different. Check GPU flags or use a full Chrome via `CHROME_PATH`.
- **A missing-file message for `assets/logo.png` in the example.** Expected: the example ships without the logo and draws the name in type.
- **Type looks different on another machine.** A system font was missing. Ship the font with the film.
