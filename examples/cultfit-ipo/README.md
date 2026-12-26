# Example: Cult.fit IPO reel

A 36.9 second news reel made with this kit, kept as a worked example. It is a draft that was reviewed in stills and measurements; treat it as a reference for how the parts fit, not as a published piece.

| File | What it is |
|---|---|
| `script.txt` | The seven spoken lines |
| `index.html` | The film page: styles, the edit layer (title, `CAPS`, `POPS`) and the end card |
| `scene.js` | The gym-floor world: loaded barbell, plate stacks, dumbbell grid, hanging scoreboards, keyed camera, particles, bloom and depth of field |
| `sprites/` | The pop-up objects it uses |
| `audio/lines/` | One voice file per line |
| `audio/bed.mp3` | The music bed |
| `audio/vo.wav`, `mix.wav`, `timings.json` | Written by `tools/mix.py` |
| `audio/words.json` | Word-timed transcript of the voice |
| `out/cultfit-ipo.mp4` | The render |

## Rebuild it

```
python3 tools/mix.py examples/cultfit-ipo/audio/lines examples/cultfit-ipo/audio \
    --bed examples/cultfit-ipo/audio/bed.mp3 --bed-start 8 --gaps 0.45,0.5,0.9,0.7,0.6,0.5
tools/render.sh examples/cultfit-ipo/index.html 36.9 examples/cultfit-ipo/audio/mix.wav examples/cultfit-ipo/out/cultfit-ipo.mp4
python3 tools/check.py examples/cultfit-ipo/out/cultfit-ipo.mp4
```

## How each number became a thing

| Line | In the world |
|---|---|
| Raise up to ₹950 crore | A barbell loaded plate by plate, each marked ₹100 Cr, under a board that counts to ₹950 Cr |
| Revenue ₹1,721 crore, up 42% | Three plate stacks for three years (9, 12 and 17 plates), tagged FY24 to FY26 |
| Losses down to ₹252 crore from ₹481 crore | A stack being unloaded |
| 708 centres, 77 cities | A rack filling with 708 dumbbells |
| ₹277 crore builds more | New ones sliding into the empty slots |
| Price band? Date? Not yet | A listing board reading 00:00 |

## Things to know

- **Sources.** Cult.fit's draft prospectus, as reported by Indian Startup News, INDmoney and NiftyTrader, October 2026. Check every figure against the filing before reusing any of it.
- **No logo.** `scene.js` looks for `assets/logo.png` and, finding none, sets the name in plain type. The capture log shows one missing-file line for it; that is expected.
- **Retimed, not re-keyed.** The scene was animated against an earlier, faster voice and mapped onto this one with `W_OLD` and `W_NEW` at the top of `scene.js`. A scoreboard may land slightly before or after its word.
- **The name.** A transcriber hears the first words as "Cultford". Listen to line 1 before trusting it.
- **Audio.** The voice lines and music bed are not in this repo. Make your own with `tools/voice_say.py` or any voice tool and put them in `audio/`; `words.json` and `timings.json` show the timing the scene expects.
- **Review history** is in `index/usage.jsonl`: what was rejected on the way here and why.
