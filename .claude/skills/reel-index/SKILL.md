---
name: reel-index
description: Look up and maintain the kit's index of video types, looks, editing grammars, tools, checks and rules. Use at the start of any film to get the recipe and rules, after a person judges a film to log their verdict, and whenever a new template, look, reference grammar, tool or rule is added.
---

# The index

`index/` is the kit's memory: one list of everything used to make video here, sorted into kinds, with a recipe per video type that says which entries to use.

| File | What it is | Who edits it |
|---|---|---|
| `index/sources/entries.json` | Every entry except recipes | You, by hand |
| `index/sources/recipes.json` | One recipe per video type | You, by hand |
| `index/usage.jsonl` | One line per judged film: what was used, the verdict, their words | Appended, never rewritten |
| `index/index.json` | Built. What scripts and the MCP server read | `build.py` |
| `index/INDEX.md` | Built. The page people read | `build.py` |

## Kinds

- **recipe**: a video type. Steps in order, and slots (look, grammar, engines, voice, sound, script, checks), each a ranked list of entry ids.
- **look**: a visual style. What it is, when it fits, how much work.
- **grammar**: how a studied reference is edited, as measurements. No creator names.
- **capability**: something you can run or fill: a tool, a template, a skill, a library, or an open slot ("any voice tool").
- **check**: something verified before hand-over.
- **rules**: must and never lists. `rules-house` applies to everything.
- **method**: an order of work.

Every entry has `id`, `kind`, `name`, `job` (one line). Most have `status`: `proven` (a person approved a film made with it), `built` (works, not yet approved), `to build`, or `rejected`. Entries that cost money, download or publish carry `gates`.

## At the start of a film

1. Read `index/INDEX.md`, "Video types". Pick the recipe.
2. Open that recipe in `index/sources/recipes.json`. Follow its steps; take the first usable entry in each slot.
3. Read `rules-house`, `rules-edit-taste` and, for explainers and brand films, `rules-brand-story`. Rules win over recipes.
4. Read the `never` notes on each entry you plan to use. They are things a person already rejected.

With the MCP server registered (`claude mcp add reel-index -- python3 index/server.py`), the same answers come from `video_types`, `recipe`, `find`, `get`, `looks`, `rules`.

## Log the verdict

After a person judges a film, append one line to `index/usage.jsonl` (or call `log_use`):

```json
{"t": "2026-12-05T14:20:00", "ids": ["recipe-3d-data-reel", "look-poster-title"], "video": "cultfit-ipo draft 14", "verdict": "approved", "note": "their words"}
```

Verdict is `approved`, `rejected` or `changed`. Use their words, not your summary. Then:

- A rejection of a specific choice becomes a `never` note on that entry.
- A correction that would apply to the next film too becomes a line in `rules-edit-taste`.
- An entry's first approved film moves it to `proven`.

## Add or change an entry

1. Edit `index/sources/entries.json` or `recipes.json`. Ids are `kind-short-name`. Keep `job` to one line a stranger would understand.
2. If it is a tool or template, give `path` and `run`.
3. If it costs money, downloads or publishes, add the gate.
4. Add its id to the slots of every recipe that should offer it.
5. Run `python3 index/build.py`. It stops if an id repeats, a kind is unknown, or a recipe names an entry that does not exist.
6. Update the folder map in `CLAUDE.md` if a folder was added.

## Keep it true

- An entry that points at a file that no longer exists is worse than no entry. `build.py` warns about missing paths; fix or remove them.
- Do not list a thing as `proven` on your own judgement. Only a person's approval does that.
- Private material (creator names, client names, reference footage, licensed third-party docs) does not go in the index. Point to where it lives instead.
