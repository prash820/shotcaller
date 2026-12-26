#!/usr/bin/env python3
"""Builds index.json and INDEX.md from sources/entries.json and sources/recipes.json.

  python3 index/build.py

Stops if an id repeats, a kind is unknown, or a recipe names an entry that does not exist.
Warns when an entry's path is missing from the kit. Python standard library only.
"""
import json, os, sys, time
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
KINDS = ["recipe", "look", "grammar", "capability", "check", "rules", "method"]
src = json.load(open(os.path.join(HERE, "sources", "entries.json")))
entries = src["entries"] + json.load(open(os.path.join(HERE, "sources", "recipes.json")))
for extra in ("styles.json", "pointers.json"):          # studied styles and formats; outside skills and engines we only point at
    p = os.path.join(HERE, "sources", extra)
    if os.path.exists(p): entries += json.load(open(p))
PRIVATE = ("source_note", "local_path", "licence_file")  # never published: where a style was studied, and paths on the maker's own machine
for e in entries:
    for k in PRIVATE: e.pop(k, None)
by, errors, warns = {}, [], []
for e in entries:
    for k in ("id", "kind", "name"):
        if not e.get(k): errors.append(f"entry missing {k}: {e}")
    if e.get("kind") not in KINDS: errors.append(f"{e.get('id')}: unknown kind {e.get('kind')}")
    if e.get("id") in by: errors.append(f"duplicate id {e['id']}")
    by[e.get("id")] = e
    for g in e.get("gates", []):
        if g not in src["gates"]: errors.append(f"{e['id']}: unknown gate {g}")
    p = e.get("path")
    if p and not os.path.exists(os.path.join(ROOT, p)): warns.append(f"{e['id']}: path not found: {p}")
for r in (e for e in entries if e["kind"] == "recipe"):
    for slot, ids in r.get("slots", {}).items():
        for i in ids:
            if i not in by: errors.append(f"{r['id']}: slot {slot} names {i}, which does not exist")
    for i in r.get("checks", []):
        if i not in by: errors.append(f"{r['id']}: check {i} does not exist")
    for x in r.get("examples", []):
        if not os.path.exists(os.path.join(ROOT, x)): warns.append(f"{r['id']}: example not found: {x}")
if errors: sys.exit("Index not built:\n  " + "\n  ".join(errors))

built = time.strftime("%Y-%m-%d %H:%M")
json.dump({"built": built, "gates": src["gates"], "entries": entries}, open(os.path.join(HERE, "index.json"), "w"), indent=1, ensure_ascii=False)

def cell(x): return str(x or "").replace("|", "/").replace("\n", " ")
def table(head, rows): return ["| " + " | ".join(head) + " |", "|" + "---|" * len(head)] + ["| " + " | ".join(cell(c) for c in r) + " |" for r in rows] + [""]
of = lambda k: [e for e in entries if e["kind"] == k]
counts = ", ".join(f"{len(of(k))} {k}" for k in KINDS if of(k))
L = ["# Index", "", f"Built {built} by `index/build.py` from `index/sources/`. Do not edit this page: edit the sources and rebuild.", "", f"{len(entries)} entries: {counts}.", "",
     "## Video types", ""] + table(["Recipe", "What it makes", "Status", "Example"], [(f"`{e['id']}` {e['name']}", e.get("job"), e.get("status"), ", ".join(e.get("examples", []))) for e in of("recipe")])
for r in of("recipe"):
    L += [f"### {r['name']}", "", *[f"{n}. {s}" for n, s in enumerate(r.get("steps", []), 1)], "",
          *[f"- **{slot}:** " + ", ".join(f"`{i}`" for i in ids) for slot, ids in r.get("slots", {}).items() if ids], ""]
L += ["## Looks", ""] + table(["Id", "Look", "What it is", "Effort", "Status", "Never"], [(f"`{e['id']}`", e["name"], e.get("job"), e.get("effort"), e.get("status"), "; ".join(e.get("never", []))) for e in of("look")])
L += ["## Edit styles and formats (grammars)", ""] + table(["Id", "Style", "Family", "What it is", "Fits", "Effort", "Status"],
     [(f"`{e['id']}`", e["name"], e.get("family"), e.get("job"), ", ".join(e.get("fits", [])), e.get("effort"), e.get("status")) for e in of("grammar")])
for e in of("grammar"):
    L += [f"### {e['name']} (`{e['id']}`)", "", e.get("job", ""), ""]
    if e.get("structure"): L += ["Structure: " + " > ".join(e["structure"]), ""]
    L += [*[f"- Copy: {c}" for c in e.get("copy", [])], *[f"- Reject: {c}" for c in e.get("reject", [])]]
    if e.get("measured"): L += ["- Measured: " + ", ".join(f"{k} {v}" for k, v in e["measured"].items())]
    if e.get("made_with"): L += ["- Made with: " + ", ".join(e["made_with"])]
    L += [""]
L += ["## Capabilities (tools, templates, libraries, skills, open slots)", ""] + table(["Id", "Name", "What it does", "Run, path or link", "Licence", "Gates"],
     [(f"`{e['id']}`", e["name"], e.get("job"), f"`{e.get('run') or e.get('path') or e.get('contract') or e.get('source_url') or ''}`", e.get("licence"), ", ".join(e.get("gates", []))) for e in of("capability")])
L += ["## Checks", ""] + table(["Id", "Check", "What it verifies", "Run"], [(f"`{e['id']}`", e["name"], e.get("job"), f"`{e['run']}`" if e.get("run") else "") for e in of("check")])
L += ["## Rules", ""]
for e in of("rules"):
    L += [f"### {e['name']} (`{e['id']}`)", "", "Must:", *[f"- {m}" for m in e.get("must", [])], "", "Never:", *[f"- {m}" for m in e.get("never", [])], ""]
L += ["## Method", ""]
for e in of("method"): L += [f"**{e['name']}.** {e.get('job', '')}", "", *[f"{n}. {s}" for n, s in enumerate(e.get("steps", []), 1)], ""]
L += ["## Gates", ""] + [f"- **{k}:** {v}" for k, v in src["gates"].items()] + [""]
use = os.path.join(HERE, "usage.jsonl")
if os.path.exists(use):
    rows = [json.loads(l) for l in open(use) if l.strip()]
    L += ["## Verdicts logged", ""] + table(["When", "Film", "Verdict", "Note", "Entries"], [(u.get("t", "")[:10], u.get("video"), u.get("verdict"), u.get("note"), ", ".join(u.get("ids", []))) for u in rows])
open(os.path.join(HERE, "INDEX.md"), "w").write("\n".join(L))
# README: counts, the style gallery and the sample entry are rebuilt between their markers
import re
RD = os.path.join(ROOT, "README.md")
if os.path.exists(RD):
    FAM = [("3d-render", "3D worlds"), ("motion-graphics", "Motion graphics"), ("voice-over-explainer", "Voice-over explainers"), ("talking-head", "On camera"), ("film-essay", "Film essays"),
           ("product-film", "Product films"), ("data", "Data and numbers"), ("document-evidence", "Documents as proof"), ("tabletop", "Tabletop"), ("quiz-loop", "Quizzes and loops"),
           ("story-serial", "Story serials"), ("carousel", "Carousels"), ("hook-rule", "Hook rules"), ("posting-system", "Posting systems")]
    styles = of("grammar") + of("look"); mark = {"proven": "●", "built": "◐", "studied": "○"}
    stats = ('<table align="center"><tr>' + "".join(f'<td align="center"><b>{n}</b><br><sub>{t}</sub></td>' for n, t in
             [(len(of("grammar")), "edit styles"), (len(of("look")), "looks with code"), (len(of("recipe")), "recipes"), (len(of("capability")), "tools and skills"), (len(of("check")), "checks")]) + "</tr></table>")
    G = [f"{len(styles)} styles in {sum(1 for k, _ in FAM if any(e.get('family') == k for e in styles))} families. ● proven  ◐ built  ○ studied", ""]
    for k, title in FAM:
        rows = sorted((e for e in styles if e.get("family") == k), key=lambda e: ("proven", "built", "studied").index(e.get("status")) if e.get("status") in ("proven", "built", "studied") else 3)
        if not rows: continue
        G += ["<details" + (" open" if k == "3d-render" else "") + ">", f"<summary><b>{title}</b> ({len(rows)})</summary>", "", "| | Style | What the viewer sees | Effort |", "|---|---|---|---|"]
        G += [f"| {mark.get(e.get('status'), '○')} | **{cell(e['name'])}**<br><sub>`{e['id']}`</sub> | {cell(e.get('job'))} | {e.get('effort') or ''} |" for e in rows] + ["", "</details>", ""]
    s0 = by.get("grammar-tabletop-cutting-mat-explainer") or of("grammar")[0]
    sample = "```json\n" + json.dumps({k: (v[:2] + ["..."] if isinstance(v, list) and len(v) > 2 else v) for k, v in s0.items()}, indent=1, ensure_ascii=False) + "\n```"
    txt = open(RD).read()
    for name, body in (("stats", stats), ("gallery", "\n".join(G)), ("sample", sample)):
        txt = re.sub(rf"<!-- {name}:start -->.*?<!-- {name}:end -->", lambda m: f"<!-- {name}:start -->\n{body}\n<!-- {name}:end -->", txt, flags=re.S)
    open(RD, "w").write(txt)
print(f"Built index.json and INDEX.md: {len(entries)} entries ({counts}).")
for w in warns: print("warning:", w)
