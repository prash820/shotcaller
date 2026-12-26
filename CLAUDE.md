# Shotcaller (the edit style index, with the reel kit)

Everything needed to make a short vertical film from code: a 3D scene, an edit layer of titles, captions and pop-up objects, a voice, music, and the checks before hand-over. This file is the index. Read it first, then start with the `reel-director` skill.

The kit names no voice, image or music service. Use the tools you already have. Each one plugs in through a small contract described below.

## How a film is made

A film is a web page that can draw any second on demand (`window.setTime(t)`). A headless browser photographs it 30 times a second and ffmpeg joins the frames to the sound. Nothing is filmed or hand-edited, so every change is a number in a file and every draft can be rebuilt exactly.

The voice sets the clock, so the order is: brief, script, voice, sound, picture, edit layer, stills, render, checks, hand-over.

## Folder map

| Folder | What is in it |
|---|---|
| `.claude/skills/` | Fifteen skills, loaded automatically when Claude Code opens this folder. Listed below. |
| `index/` | The index: video types, looks, grammars, tools, checks, rules. `INDEX.md` to read, `sources/` to edit, `build.py` to rebuild, `server.py` to query from any chat, `usage.jsonl` for verdicts. |
| `tools/` | Capture, render, sound mix, caption draft, checks, sprite capture, scratch voice. |
| `templates/starter-3d/` | A working film to copy. Change `beats.js` first, then rebuild `scene.js` around your subject. |
| `templates/chart/` | An 8 second chart whose axis moves. |
| `templates/line-stage/` | A narration-led film on a dark line-art stage, with the speaker below it or popping in. No 3D. |
| `templates/sprite-maker/` | The page that renders the pop-up objects. |
| `library/sprites/` | Ten ready pop-up objects. |
| `examples/cultfit-ipo/` | A finished 36.9 second film made this way, with its sound, sources and render. |
| `vendor/` | Three.js r182 and its add-ons (MIT), loaded by import map: no build step, no network. `vendor/fonts/` holds the line stage's two typefaces (OFL). |
| `films/` | Yours. Create it; one folder per film. |

## Skills

| Skill | Use it to |
|---|---|
| `reel-director` | Run the whole path. Start here. |
| `reel-index` | Get the recipe and rules for a video type; log a verdict; add an entry. |
| `reel-brief-script` | Write the four-line brief, the facts sheet and the script. |
| `reel-voice` | Audition and generate the voice with any tool; get word timings. |
| `reel-sound` | Place the lines, add the bed, master to -14 LUFS. |
| `reel-3d-scene` | Build the Three.js world and time it to the voice. |
| `reel-edit-overlay` | Add the title card, captions, pop-ups and end card. |
| `reel-sprites` | Make or source pop-up objects. |
| `reel-chart` | Build a moving-axis chart beat. |
| `reel-line-stage` | Build a narration-led film on the line stage: speaker below the stage, or popping in. |
| `reel-render-qa` | Capture stills, render, measure, and write the hand-over report. |
| `reel-teardown` | Study a reference video and write its grammar as rules. |
| `code-to-video-cpp` | Pick one of 630 C++ 3D looks and render it at any size on the CPU, no Blender. MIT. |
| `shader-art-coding` | Write GLSL shader art for backgrounds and textures, with a checker and viewer. MIT. |
| `find-broll` | Source b-roll for each beat; the person picks the final clip. MIT. |

## Tools

| Command | Does |
|---|---|
| `DUR=<s> node tools/shoot.mjs <page.html> <dir> [opaque\|alpha] [t1,t2,...]` | Captures every frame, or just the listed seconds as stills |
| `tools/render.sh <page.html> <seconds> <mix.wav> <out.mp4>` | Full render across three browsers, then encode |
| `python3 tools/mix.py <lines_dir> <out_dir> --bed <music> --gaps a,b,c` | Voice lines plus bed to `vo.wav`, `mix.wav`, `timings.json` |
| `python3 tools/words.py <transcript.json>` | First draft of the caption list from word times |
| `python3 tools/check.py <film.mp4>` | Size, frame rate, loudness, peak, freezes, black frames, contact sheet |
| `node tools/grab.mjs <sprites.html> <dir>` | Saves sprites as transparent PNGs |
| `python3 tools/voice_say.py <script.txt> <lines_dir>` | Free scratch voice on macOS, for timing drafts only |
| `python3 index/build.py` | Rebuilds the index and checks it |

Setup once: Node 18 or later, Python 3, ffmpeg. Then `npm install` and `npx playwright-core install chromium` (a download: ask first).

## Bring your own tools

| Slot | Contract | Notes |
|---|---|---|
| Voice | One audio file per script line in `films/<name>/audio/lines/`, named `01`, `02`, ... | Any text-to-speech tool or a recorded person. The person picks the voice by ear. |
| Word timings | JSON shaped `{"segments": [{"words": [{"word", "start", "end"}]}]}` from `vo.wav` | Whisper writes this directly. |
| Music | One instrumental file, passed to `mix.py --bed` | Record where it came from and what its licence allows. |
| Images | Square transparent PNG, one object, in `library/sprites/` | Or render them free with the sprite maker. |
| Speaker | `films/<name>/speaker.webm`: 9:16, VP9, plain dark background, the film's length, lips matching `vo.wav` | Line stage only. Their own recording, or their own avatar made with their consent. |

## Rules that always apply

The full lists are in `index/INDEX.md` under Rules. The ones that stop work:

1. **Brief first.** Four lines (posts, watches, leaves knowing, must not say), then wait for a yes.
2. **Numbers come from a source read for this film**, listed in `FACTS.md`. Nothing from memory.
3. **The person hears the voice before a full render.**
4. **Ask before every paid call, download or anything that publishes.** State the cost. One yes covers one action.
5. **Specs:** 1080 x 1920, 30 fps, -14 LUFS, peak at or under -1 dBFS. Sentence case, no hashtags, no em dashes.
6. **Frame 0 is a finished hook.** Nothing frozen over a second except the end card.
7. **Never generate people, logos, badges or real documents. Never imitate a real person's voice.**
8. **Copy a reference's grammar, never its content.** Do not name a reference creator in anything shared.
9. **Say what you did not check.** Hand-overs state: checked by stills, a loudness reading, a freeze check and a transcript; not watched or listened to.

## Keeping the index current

The index is only useful if it is true. After each film:

- Log the person's verdict in `index/usage.jsonl`, in their words.
- Turn a rejection into a `never` note on the entry, and a note that will apply again into a line in `rules-edit-taste`.
- Move an entry to `proven` only when a person approved a film made with it.

When something is added (a template, a sprite set, a studied reference, a tool, a rule): add its entry in `index/sources/`, add it to the recipes that should offer it, run `python3 index/build.py`, and update the tables in this file. `build.py` refuses a recipe that names a missing entry and warns about paths that no longer exist. The `reel-index` skill has the steps.

## What is not in the kit

- No reference footage and no notes that name the creators studied. Their grammar is in the index, unnamed.
- No company logo in the example. It draws the name in plain type.
- No voice, image or music service, and no keys.
- The example's voice lines and music bed are generated audio included so the example renders end to end. Check their terms before reusing them in your own films; treat the bed as a placeholder.
