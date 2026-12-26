---
name: reel-chart
description: "Build an animated chart beat for a reel where the axis itself moves: bars grow, the scale stretches, and the axis changes meaning mid-shot. Use when a script compares values across years or categories and a stack of objects would not show the relationship."
---

# Chart beat

`templates/chart/index.html` is an 8 second, three-step chart that follows the same contract as every film page (`setTime(t)`, `sceneReady`). Capture it on its own or cut it into a film as one beat.

## The three moves

1. **One series, one claim.** Three bars and a headline ("Losses are shrinking").
2. **The axis stretches.** The scale runs from 1,000 to 2,000 as a second series grows in beside the first, and the first bars step aside. The viewer sees the first series get small against the second without a cut.
3. **The axis changes meaning.** The same bars re-express as a ratio ("for every ₹100 it earned, it lost ₹96, then ₹40, then ₹15"), with each year taking the spotlight in turn and one large number counting.

The interest is that the frame of reference moves while the data stays put. That is the move to copy from good data journalism: do not show three charts, show one that changes its question.

## Make your own

- Data is the `D` array at the top. Timings are the constants in `setTime` and the `HL` spotlight list.
- Headlines are the three `.head` blocks. One claim each, with the range in the sub-line.
- Any value you computed (a ratio, a share) is labelled as your calculation in the source line.
- Start every bar axis at zero. Never crop an axis to make a change look bigger.
- Colour carries meaning, the same as in captions: green good, red bad. Do not use colour for decoration.
- Tick labels fade, they never pop. Minor ticks drop out as the scale widens.

## Using it in a film

Either render it alone (`DUR=8 node tools/shoot.mjs templates/chart/index.html frames`) and join clips with ffmpeg, or lift its `setTime` into a film page and call it for the seconds of that beat with the 3D canvas hidden. Keep the ground colour the same as the scene's so the cut does not flash.
