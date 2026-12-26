---
name: reel-edit-overlay
description: "Add the edit layer to a reel: the hook title card, two-word captions timed to the voice, pop-up objects on nouns, and the end card with sources. Use when captions need writing or retiming, when the title card looks weak, when text overlaps the picture, or when someone wants a reel to \"feel edited\" like a creator's short."
---

# The edit layer

The edit layer is HTML drawn over the 3D canvas and driven by the same clock. It carries four things. In the starter they are data in `beats.js` and code in `overlay.js`.

## 1. The title card (the hook)

On screen from frame 0 until the hook line ends.

- **Poster type.** Condensed black capitals, about 200 px, two or three short lines, centred in the upper third. The key word sits on a tilted block of the accent colour. One small spaced line of context underneath.
- It pulses once when the key word is spoken (`pulseAt`) and lifts away as the hook ends (`until`).
- It must read in under a second, muted, on a phone.

Rejected here, so do not offer them first: a white rounded "pill" with the title in it, and a small label-plus-headline block. Both read as generic.

## 2. Captions

`CAPS` is a list of `[start, html]`. Each caption holds until the next one; an empty string clears it at the end of a sentence.

- **Two words at a time**, three if they are short. The caption changes on the word, taken from the transcript's word times.
- White, bold, about 62 px, on a dark rounded backing (`rgba(6,8,12,0.82)`), so it reads over anything. Bare text over a 3D scene does not.
- Colour only the number that matters: green for good, red for bad, amber for unknown. One coloured chunk per sentence.
- Write figures as figures here ("₹252 crore", "42%") even though the voice script spells them out.
- Position: about 1225 px from the top. During the hook, drop to about 1590 px so the caption sits under the title and clear of the subject.
- **Never over a logo, a face or a scoreboard.** Check stills for this at every beat.

Get a first draft with `python3 tools/words.py audio/vo.json`, then fix the words by hand.

## 3. Pop-up objects

`POPS` is a list of `[sprite, x, y, size, in, out, tilt]`. A small 3D object pops in on the noun that names it (coins on "raise", an up-arrow on "up forty-two percent", a pin on "centres"), bobs gently, and shrinks away before the next beat.

- At most two on screen, in the band above the subject (around y = 250 to 330).
- It arrives on the word, not before. Overshoot and settle in about a quarter of a second.
- Sprites come from `library/sprites/` or you make new ones: see `reel-sprites`.
- **No numbered markers.** Chrome "1, 2, 3" numerals over each point were tried and rejected twice. Let the beats count themselves.

## 4. The end card

The last 2.4 seconds: the page's sign-off and the source line, over a dark gradient at the bottom while the camera pulls back. Sources are named with month and year. A calculation of your own is labelled as yours.

## How it should feel

This grammar comes from studying fast creator explainers: a claim and a title in the first second, an object for every noun, two-word captions, about two real cuts in thirty seconds, and constant small motion. Copy that grammar. Never copy a reference's wording, footage, colours or name.

## Check before rendering

Capture one still per caption start and per pop-in (`tools/shoot.mjs` with a list of times) and look at every one: nothing overlapping, nothing cut off at the edges, every number matching `FACTS.md`.
