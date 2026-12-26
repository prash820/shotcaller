---
name: reel-3d-scene
description: Build the 3D world of a reel in Three.js as a page that draws any second on demand. Use when a reel needs its picture built or retimed, when numbers should appear as objects in a scene (stacks, scoreboards, counted things), when the camera feels static, or when a scene must be re-synced to a new voice.
---

# The 3D scene

## The contract

A film page is an HTML file with a canvas and two promises:

```js
window.setTime = t => { /* put every object, the camera and the overlay where they are at second t, then draw */ };
window.sceneReady = true;   // set once assets have loaded
```

`setTime` must be a **pure function of `t`**. No `requestAnimationFrame`, no `Date.now()`, no `Math.random()` at draw time (use a seeded generator at build time), no state that depends on the frame before. The capture tool calls it with frames in any order, from three browsers at once. If frame 400 depends on frame 399 having run, the render tears.

Preview a moment by opening the page with `?t=12.4`, or capture stills: `DUR=30 node tools/shoot.mjs films/x/index.html chk opaque 0,4.2,12.4`.

## The idea: numbers become things in one place

Pick one world that belongs to the subject (a gym floor for a gym chain, a warehouse for logistics, a counter for a cafe). Every number in the script turns into something in that world:

- **A counted stack.** ₹950 crore is a barbell loaded with plates marked ₹100 Cr. The viewer watches them go on. Keep ratios honest: 17 plates against 9 for 1,721 against 927.
- **A scoreboard.** A hanging dot-matrix board in the scene carries the exact figure, counting up as it is spoken. On-screen numbers live in the world, not floating over it.
- **A crowd.** 708 centres is a grid of 708 small objects filling in.
- **A gap.** What is unknown is an empty board reading 00:00.

One camera moves through this place the whole time. That is what makes it read as a film, not slides.

## Build order

1. **Stage.** Dark floor with a soft reflection, fog to hide the edges, a few emissive tubes or racks behind for parallax. Dark ground, bright subject.
2. **Stations.** One per beat, spaced along a line so the camera travels between them.
3. **Objects that count in.** Each drops or slides in on its own delay with a small bounce. Use `InstancedMesh` past a few hundred.
4. **Scoreboards.** Draw text to a small canvas, read it back, redraw as lit dots, map it on a plane with `MeshBasicMaterial({ toneMapped: false })`. Redraw only when the text changes.
5. **Camera keys.** A list of `[time, position, target, ease]`. Push in during a line, travel between lines. Hard cuts are allowed at line starts only.
6. **Finish.** Supersample (draw at 1.5x, scale down), soft shadows, optional bloom and a touch of depth of field. Motion blur by averaging sub-frames if objects move fast.

`templates/starter-3d/scene.js` does steps 1 to 5 in about 110 lines and is meant to be rewritten. `examples/cultfit-ipo/scene.js` is the full version with post-processing, particles and a keyed camera.

## Timing to the voice

Beat start times come from `audio/timings.json`. In the starter they go in `beats.js` (`at:`). An action lands on the word that names it: the plates start loading as the narrator says "raise", and the board finishes counting as the number ends.

**Retiming to a new voice without rewriting the scene.** If the scene was animated against one clock and the voice changes, map the new clock onto the old one piecewise. The example does this:

```js
const W_OLD = [0, 3.6, 7.8, ...];    // beat boundaries the scene was built on
const W_NEW = [0, 6.4, 11.6, ...];   // the same boundaries in the new voice
// warp(t) converts film time to scene time, linearly inside each beat
```

It is quick, and it stretches motion inside a beat, so a count may land slightly off its word. For a film that matters, re-key the beat properly.

## Rules of the frame

- 1080 x 1920, 30 fps. Design at 1080 wide CSS pixels.
- **Frame 0 is a finished picture.** The hook must read with the sound off: the title and something in the world, already lit.
- **Nothing sits still.** No frozen picture over a second, except the end card. A slow push-in is enough.
- Brightness moves one way through a run of shots (light to dark, or dark to light). Never alternate bright and dark shots: it strobes.
- Keep the top 220 px and bottom 330 px free of anything important; the app's buttons and caption cover them.
- Leave room for the overlay: the title owns the upper third during the hook; captions sit at about 1225 px after it. Compose the scene around those.
- **Logos.** Do not draw or generate a company's logo. Set the name in plain type (the example falls back to this). Use a real logo file only when the person supplies one and has the right to use it.
- Never generate people, badges or real documents.

## Fonts and files

Three.js is vendored in `vendor/` (MIT). Pages load it through an import map, so no build step and no network. System fonts differ between machines: if the type must match exactly, put the font file in the film folder and load it with `@font-face`.
