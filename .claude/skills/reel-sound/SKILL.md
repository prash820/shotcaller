---
name: reel-sound
description: Build a reel's soundtrack from per-line voice files and a music bed, ducked and mastered to -14 LUFS. Use after the voice lines exist, when the mix is too loud or quiet, when music drowns the voice, or when gaps between lines need changing.
---

# Sound

```
python3 tools/mix.py films/<name>/audio/lines films/<name>/audio \
    --bed films/<name>/audio/bed.mp3 --bed-start 8 --gaps 0.45,0.5,0.9,0.7,0.6,0.5
```

It trims silence from each line, levels them, places them with the gaps you give, lays the bed underneath so it dips whenever the voice speaks, and masters the result. It writes:

- `vo.wav`: the voice alone on the film's clock. Transcribe this for word times.
- `mix.wav`: the finished sound. This goes into the film.
- `timings.json`: where each line starts, how long it runs, and `total`, the film's length. Copy `total` into `FILM.end`.

## Settings that matter

| Flag | Default | Use |
|---|---|---|
| `--gaps` | 0.5 each | One number per gap between lines. Longer after a big number (0.7 to 0.9). |
| `--lead` | 0.15 | Silence before the first word. Keep it short: the hook starts at once. |
| `--tail` | 2.4 | Time after the last word, for the end card. |
| `--bed-start` | 0 | Where in the track to begin. Skip a slow intro. |
| `--bed-db` | -10 | Bed level before ducking. Lower it if the voice is hard to follow. |
| `--target` | -14 | Loudness in LUFS. Leave it: this is what the platforms play back at. |

The script prints the loudness and peak it reached. Aim: within 0.5 of -14 LUFS, peak at or under -1 dBFS.

## Music

Any source works: a licensed library track, a generated track, or one made for the page. Before it goes in:

- **Know the licence.** Write where the track came from and what it allows in `FACTS.md`. A track with no clear licence is a placeholder, and the hand-over says so.
- Instrumental only under a voice. Steady energy, no big drops.
- It should end, not stop. Pick `--bed-start` so the fade-out lands on a phrase end if you can.

A film with no voice (text only) still gets mastered to -14: run `mix.py` on a folder holding a single silent file, or master the track on its own with the same target.

## When something sounds wrong

You cannot hear it; the person can. Ask them what they hear, then: voice buried → `--bed-db -13`; pumping music → the bed is too loud going in, lower `--bed-db`; a line clipped at its start → the tool trimmed a soft consonant, add 0.05 s of silence to that file and rerun.
