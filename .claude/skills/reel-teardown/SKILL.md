---
name: reel-teardown
description: Study a reference video or account and turn how it is built into rules for our own films. Use when someone points at a Reel, Short or channel and says "make ours like this", or asks why a video works.
---

# Teardown

Copy the grammar, never the content. A teardown measures how a reference is built (shots, moves, light, pace, type, voice, sound) and writes that as rules. The footage, the words, the look-alike palette and the creator's name stay theirs.

## Steps

1. **Pick what to study.** For an account, study its outliers: the videos that beat the account's own median several times over, not just its biggest.
2. **Watch before downloading.** Open each one in a browser and step through it every two seconds. Read the caption for how it was made.
3. **Download only with the person's go-ahead**, each time, into a scratch folder outside the project. Reference files are for measuring. They are never cut into, posted, re-uploaded or shipped in a kit.
4. **Measure.** `python3 .claude/skills/reel-teardown/scripts/teardown.py <videos_dir> <out_dir>` gives, per video: size and length, every cut with shot lengths, cuts per minute, loudness, the narrator's median pitch, a word-timed transcript and one-frame-a-second contact sheets. It needs ffmpeg, numpy and Pillow, and for transcripts a Whisper install (edit the `WHISPER` path at the top, or pass `--no-transcript`). Scene detection misses soft wipes and card animations, so read the sheets for those.
5. **Read every sheet.** For each shot note what it is (live action, 3D, motion graphics, screen recording), the camera move, the light, the type on it, how long it holds and how it cuts.
6. **Write the note** in the format below: measured facts only.
7. **Translate it.** Add what to copy, how we would make it with this kit, and what to reject. Then add a `grammar-` entry to the index (see `reel-index`). Index entries describe the grammar and do not name the creator.
8. **Prove it on the next real film**, not on a demo.

## Note format

```
# <reference> (what it is, where, audience size)
Studied: <date>, <which videos, views, links>
How they make it: <their own words, or what it reads as>
## Grammar
- Set, light, camera moves, shot length, cut rhythm, type, captions, voice pace, sound
## What makes it read as expensive
- The one or two things that carry the look
## How we would make it
- Which template and tools, what is missing, cost if any
```

Keep notes in a private `references/` folder beside your films. They name real creators, so they stay out of anything you share or publish.

## What a good teardown produces

Numbers you can build to: words per minute, cuts per minute, median shot length, loudness, how long the hook card holds, how many words a caption carries. "Feels fast" is not a finding; "212 words a minute, two cuts, a new object every 1.4 seconds" is.
