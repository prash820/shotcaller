---
name: reel-sprites
description: Make or source the small pop-up objects (coins, arrows, pins, tags, calendars) a reel's edit layer uses, as transparent PNGs. Use when a script names an object the sprite library lacks, when sprites look dull or mismatched, or when someone wants to use an image generator of their choice for them.
---

# Pop-up sprites

A sprite is a 640 x 640 transparent PNG of one object. `library/sprites/` holds a starter set: bars, bell, cal, city, coins, down, pin, shop, tag, up.

## Route A: render them (free, consistent)

`templates/sprite-maker/sprites.html` builds each object in Three.js from simple shapes (lathes, extrusions, rounded slabs) with one shared studio light, so the whole set matches.

```
node tools/grab.mjs templates/sprite-maker/sprites.html library/sprites
```

To add one, add an entry to `ITEMS` in that page: a function returning a mesh or group about 2 units across. Use the helpers already there (`P(colour)` for glossy plastic, `gold`, `ext(points, material)` for an extruded outline, `slab`, `cyl`, `text`).

What was learned getting these right:
- Glossy toy plastic (clearcoat, no metalness) reads best small. True metal goes dark and muddy at this size; fake gold with a light base colour and a little emissive.
- A bright gradient environment gives the highlights. Neutral tone mapping keeps colours from washing out.
- Tilt every object a little toward the camera. Flat-on looks like an icon.
- One idea per sprite, readable at 250 px.

## Route B: any image tool

Any image generator, icon set or 3D app works if the result meets the contract: **transparent PNG, square, one object, centred, with margin**, saved as `library/sprites/<name>.png`.

- Keep one style across the set. Generate them in one session with one prompt frame, changing only the object, for example: "a single glossy toy-like 3D [object], soft studio light, three-quarter view, plain background".
- Remove the background properly. A pale halo shows at once over a dark scene.
- Paid generation needs the person's go-ahead with the cost stated.
- Do not generate logos, real products, people, badges or documents. Check an icon set's licence before using it.

## Fit with the scene

Sprites are brighter and more playful than a dark 3D world, which is the point: they are the edit layer, not the world. If they clash, lower saturation in the sprite maker, or drop them from that film. Check by stills with the sprite over its actual beat.
