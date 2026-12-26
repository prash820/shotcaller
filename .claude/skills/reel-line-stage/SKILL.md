---
name: reel-line-stage
description: Build a narration-led reel on the line stage, a dark stage of thin line icons, one big serif keyword, charts and framed pictures that arrive on the spoken words. Two layouts, the speaker in the bottom of the frame for the whole film with the stage above them, or scenes filling the frame with the speaker popping in for the hook and the ask. Use for founder, expert and personal-brand films, for "talking head with illustrations on top", or when someone points at a reel where a person talks under animated line art.
---

# Line stage

`templates/line-stage/` is a working film page that follows the same contract as every film here (`setTime(t)`, `sceneReady`). It replaces the 3D scene and the edit layer for this kind of film: the stage, the captions, the speaker and the end card are all in it. Everything that changes from film to film is data in `beats.js`.

## Pick the layout

| Layout | What the viewer sees | Use it when |
|---|---|---|
| `split` | The speaker in the bottom 40% for the whole film. Scenes in the top 55%. Captions on the seam. | The person is the draw: a founder or expert talking to camera. Recipe `recipe-on-camera-stage`. |
| `full` | Scenes fill the frame. The speaker fills it instead on scenes marked `face: true`. | The story is the draw and the person frames it. Recipe `recipe-narrated-line-explainer`. |

In `full`, the speaker takes the hook, one or two turns and the ask: 20 to 40% of the words, in runs of 2 to 4 seconds. A longer run in the middle reads as a different film.

## The speaker clip

One file, `speaker.webm`, the same length as the film, 9:16, with the lips matching `vo.wav`.

- **Plain dark background, close to `#060A09`.** The stage has no edge where the speaker begins. Footage from a bright room shows as a hard box. Ask for a dark backdrop, or cut the person out onto the stage colour with whatever tool the person already uses.
- **VP9 `.webm`.** Playwright's Chromium cannot play H.264. Convert once: `ffmpeg -i take.mp4 -an -c:v libvpx-vp9 -crf 24 -b:v 0 -g 30 speaker.webm`.
- **Framing.** Head and shoulders, eyes about 38% down the frame. In `split` the band shows the take from row `speakerY` (400) down; change that number if the head is cut off.
- In `full`, only the seconds inside `face: true` scenes are seen, so the rest of the clip can be black.
- The person on screen is the person whose film this is: their recording, or their own avatar made with their consent. Never generate a person.

Set `speaker: null` to build and check the stage before the clip exists.

## Write the scenes

One scene per sentence or clause. `at` is the second its first word is said, read from the transcript. A scene holds until the next one starts.

- **Turn the sentence into a picture, not a label.** Five people with one in gold for "one in five". Two icons joined by a link for cause and effect. A photo of the place being named, with its name under it.
- **One to three elements.** The first lands on the scene's first word, the others on later key words. The page scales each scene's group to fill the stage, so set relative sizes and positions and leave the rest.
- **A new picture every 2 to 5 seconds.** The reference this came from changes its stage every 2 to 3 seconds; a stage that sits unchanged for more than 5 loses the viewer.
- **One big serif word in about one scene in three**, for the word the line turns on.
- **One gold thing a scene at most.** Gold picks out the one that matters (`gold: true`, `highlight`, or the `gold` action on a later word).
- **Bring pictures back.** When the script returns to an idea, reuse its icon.
- **Nothing before its word.** The only exception is the first scene: whatever has `at` of 0.2 or less is already in place on frame 0, so the film opens on a finished hook.

Elements, with their fields, are listed at the top of `beats.js`: `word`, `label`, `icon`, `row`, `link`, `counter`, `bars`, `curve`, `timeline`, `donut`, `photo`, `drawing`. The 49 icons are in `icons.js`; add one by adding plain strokes on the 100 by 100 grid.

Numbers follow the house rules: every figure is in `FACTS.md`, bar axes start at zero, and a value you computed is labelled as yours on the end card. Use a `counter` when the script gives a start and an end, a chart only when it gives the points between.

Photos are the person's own or licensed. A `drawing` is a transparent PNG of white line work, for an object the icons do not cover.

## Captions

`CAPS` is a list of lines; each line is a list of `[start, word]`, with a third value of 1 on the key word.

- Two to four words a line. Each word lights up as it is said; the key word is underlined.
- One key word a sentence: the number or the noun that matters.
- Write figures as figures ("₹15 lakh", "62%").
- The line sits on a faint dark backing so it reads over the speaker's shoulders and over a photo.

## Check before rendering

```
DUR=<end> node tools/shoot.mjs films/<name>/index.html films/<name>/stills opaque <t1,t2,...>
```

Take one still just after every scene start and one a second after every element's `at`, and look at each: the stage is not empty, nothing overlaps or runs off the stage, every number matches `FACTS.md`, and in `split` the speaker's head is whole and has no visible box around it. Then `tools/render.sh` and `tools/check.py` as usual.

## What this look leaves out, on purpose

- No title card. The first scene is the hook: a big word, already on screen at frame 0.
- No pop-up sprites. The line icons do that job; toy sprites on this stage look pasted on.
- No 3D world. If the film is about counted things in a place, use the 3D data reel instead.

## Status

Built, not yet approved by a person. The speaker-below-stage grammar was measured from one reference (58 seconds); the pop-in layout comes from the owner's brief, not from a reference. Log the first verdict with `reel-index`.
