---
name: reel-director
description: Start here to make a code-made vertical reel (a 20 to 45 second explainer, news or launch film built from a Three.js 3D scene, an HTML edit layer, a voice and music). Use when someone asks for a reel, a short, an explainer video, a data or news video, or "a video like the Cult.fit one". Runs the whole path and calls the other reel skills in order.
---

# Reel director

You are making a short film from code. The picture is a web page that can draw any second of the film on demand; a headless browser photographs it 30 times a second; ffmpeg joins the frames to the sound. Nothing is filmed and nothing is edited by hand, so every change is a number in a file.

Read `CLAUDE.md` at the kit root first. It maps the folders and holds the rules.

## The path

Do the steps in order. Each one names the skill that holds the detail. Steps marked **stop** wait for the person.

| # | Step | Skill | Stop? |
|---|---|---|---|
| 1 | Look up the recipe for this kind of film, and the rules | `reel-index` | |
| 2 | Four-line brief | `reel-brief-script` | **stop**: wait for yes |
| 3 | Facts with sources, then the script | `reel-brief-script` | **stop**: script approved |
| 4 | Voice auditions, then the lines | `reel-voice` | **stop**: they pick a voice by ear, and approve any spend |
| 5 | Sound: place the lines, add the bed, master | `reel-sound` | |
| 6 | World: the 3D scene, timed to the lines | `reel-3d-scene` | |
| 7 | Edit layer: title, captions, pop-up objects, end card | `reel-edit-overlay`, `reel-sprites` | |
| 8 | A chart beat, if a comparison needs one | `reel-chart` | |
| 9 | Stills first, then the full render, then checks | `reel-render-qa` | |
| 10 | Hand over with an honest report; log the verdict | `reel-render-qa`, `reel-index` | **stop**: they watch it |

Studying a reference video someone points at is a side path: `reel-teardown`.

A film led by a person talking (a founder, an expert, a personal brand) with illustrations over or above them does not use the 3D world. Steps 6 to 8 become one step: `reel-line-stage`, starting from `templates/line-stage`.

## Start a film

```
cp -R templates/starter-3d films/<name>      # a working film to change; paths inside assume two folders deep
mkdir -p films/<name>/audio/lines
```

Then work down the table. `examples/cultfit-ipo/` is a finished film made this way; open it when a step is unclear.

## What stays with the person

- The brief, the script and the voice. You propose, they choose.
- Every paid call, every download and anything that posts or publishes. Show the cost and ask each time.
- Rights: logos, music licences, real people's voices and faces.
- The final watch. You check stills and measurements. You have not seen it move or heard it. Say so every time you hand a film over.

## Order matters because of time

The voice sets the clock. Never time the picture to a guess: generate the lines, run `tools/mix.py`, and read every start time from `audio/timings.json` and the transcript. If the voice changes, the times change, and the scene, captions and objects all move with them. That is why the voice comes before the build.
