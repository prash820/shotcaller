#!/usr/bin/env python3
"""Reel index MCP server: lets an agent pick the right templates, looks, grammars, tools, rules and checks for a type of video.

Stdio, JSON-RPC 2.0, Python standard library only. Read-only over index.json; the one write is log_use, which appends
to usage.jsonl so recipes can rank what the user has approved. It never runs a tool, spends, downloads or posts.
Register:  claude mcp add reel-index -- python3 <path to this file>
"""
import json, os, re, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
INDEX = os.path.join(HERE, "index.json")
USAGE = os.path.join(HERE, "usage.jsonl")


def load():
    with open(INDEX) as f:
        return json.load(f)


def usage():
    out = []
    if os.path.exists(USAGE):
        for line in open(USAGE):
            try: out.append(json.loads(line))
            except ValueError: pass
    return out


def words(s):
    return set(re.findall(r"[a-z0-9]+", (s or "").lower()))


def text_of(e):
    parts = [e.get(k) for k in ("id", "name", "job", "makes", "about", "summary", "family", "medium", "tags", "fits", "moves")]
    flat = []
    for p in parts:
        if isinstance(p, (list, tuple)):
            flat += [str(x) for x in p if not isinstance(x, (dict, list))]
        elif isinstance(p, str):
            flat.append(p)
    return " ".join(flat)


def score_uses(ids, stream=None):
    """+1 per approved use, -2 per rejection, from usage.jsonl (stream-specific uses count double)."""
    s = {}
    for u in usage():
        w = 2 if stream and u.get("stream") == stream else 1
        delta = {"approved": 1, "rejected": -2, "changed": 0}.get(u.get("verdict"), 0) * w
        for i in u.get("ids", []):
            if i in ids: s[i] = s.get(i, 0) + delta
    return s


def find(a):
    ix = load(); q = words(a.get("query", "")); kind = a.get("kind"); stream = a.get("stream"); vt = a.get("video_type")
    rows = []
    for e in ix["entries"]:
        if kind and e.get("kind") != kind: continue
        if stream and e.get("streams") and stream not in e["streams"] and "all" not in e["streams"]: continue
        if vt and vt not in e.get("fits", []) and e.get("kind") != "recipe": pass
        t = words(text_of(e))
        sc = len(q & t) * 2 + (3 if vt and vt in e.get("fits", []) else 0)
        if e.get("kind") == "look" and stream and isinstance(e.get("fit"), dict): sc += e["fit"].get(stream, 0)
        if q and sc == 0: continue
        rows.append((sc, e))
    learned = score_uses({e["id"] for _, e in rows}, stream)
    rows.sort(key=lambda r: -(r[0] + learned.get(r[1]["id"], 0)))
    lim = int(a.get("limit", 12))
    return [{"id": e["id"], "kind": e["kind"], "name": e.get("name"), "job": e.get("job") or e.get("makes"), "streams": e.get("streams"),
             "status": e.get("status"), "gates": e.get("gates", []), "learned": learned.get(e["id"], 0)} for _, e in rows[:lim]]


def get(a):
    ix = load(); i = a.get("id")
    for e in ix["entries"]:
        if e["id"] == i:
            e = dict(e); e["uses"] = [u for u in usage() if i in u.get("ids", [])][-10:]
            return e
    return {"error": f"no entry {i}", "hint": "use find or video_types"}


def video_types(a):
    ix = load()
    return [{"id": e["id"], "name": e["name"], "job": e.get("job"), "streams": e.get("streams"), "status": e.get("status"), "example": (e.get("examples") or [None])[0]}
            for e in ix["entries"] if e["kind"] == "recipe"]


def recipe(a):
    ix = load(); vt = a.get("video_type"); stream = a.get("stream")
    by = {e["id"]: e for e in ix["entries"]}
    r = by.get(vt) or by.get("recipe-" + (vt or ""))
    if not r or r["kind"] != "recipe":
        return {"error": f"no recipe {vt}", "video_types": [e["id"] for e in ix["entries"] if e["kind"] == "recipe"]}
    learned = score_uses({i for s in r["slots"].values() for i in s}, stream)
    slots = {}
    for name, ids in r["slots"].items():
        cand = [by[i] for i in ids if i in by]
        if stream: cand = [c for c in cand if not c.get("streams") or stream in c["streams"] or "all" in c["streams"]] or cand
        if name == "look":   # variety: a look used in this recipe's last two approved films drops back
            recent = [i for u in [u for u in usage() if r["id"] in u.get("ids", []) and u.get("verdict") == "approved"][-2:] for i in u.get("ids", [])]
            cand.sort(key=lambda c: -(((c.get("fit") or {}).get(stream, 1) if stream else 1) + learned.get(c["id"], 0) - (8 if c["id"] in recent else 0)))
        else: cand.sort(key=lambda c: -learned.get(c["id"], 0))
        slots[name] = [{k: v for k, v in {"id": c["id"], "name": c.get("name"), "job": c.get("job"), "fit": (c.get("fit") or {}).get(stream) if stream else None,
                        "status": c.get("status"), "run": c.get("run"), "path": c.get("path"), "engine": c.get("engine"), "gates": c.get("gates", []),
                        "never": c.get("never", []), "learned": learned.get(c["id"], 0)}.items() if v not in (None, [], "")} for c in cand]
    gates = sorted({g for s in slots.values() for c in s for g in c.get("gates", [])} | set(r.get("gates", [])))
    rules = by.get(f"rules-{stream}") if stream else by.get("rules-house")
    return {"recipe": r["id"], "name": r["name"], "job": r.get("job"), "steps": r.get("steps", []), "slots": slots, "gates": gates,
            "rules": rules and {"id": rules["id"], "must": rules.get("must", []), "never": rules.get("never", [])},
            "checks": [by[c] for c in r.get("checks", []) if c in by], "examples": r.get("examples", []), "method": by.get("method-build-order", {}).get("steps"),
            "human": ["Approve the four-line brief", "Hear the voice before the full render", "Approve every paid call or download", "Decide posting and rights"]}


def rules(a):
    ix = load(); s = a.get("stream")
    return [e for e in ix["entries"] if e["kind"] == "rules" and (not s or (e["id"] == f"rules-{s}" or "all" in e.get("streams", [])))]


def looks(a):
    ix = load(); s = a.get("stream"); m = int(a.get("min_fit", 2)); eff = a.get("effort")
    out = []
    for e in ix["entries"]:
        if e["kind"] != "look": continue
        f = (e.get("fit") or {}).get(s, None) if s else None
        if s and f is not None and f < m: continue
        if eff and e.get("effort") and e["effort"] != eff: continue
        out.append({"id": e["id"], "name": e["name"], "family": e.get("family"), "fit": f, "effort": e.get("effort"), "status": e.get("status"), "job": e.get("job")})
    out.sort(key=lambda x: -(x["fit"] or 0))
    return out[: int(a.get("limit", 30))]


def log_use(a):
    rec = {"t": time.strftime("%Y-%m-%dT%H:%M:%S"), "ids": a.get("ids", []), "video": a.get("video"), "stream": a.get("stream"),
           "verdict": a.get("verdict"), "note": a.get("note")}
    if rec["verdict"] not in ("approved", "rejected", "changed"):
        return {"error": "verdict must be approved, rejected or changed"}
    with open(USAGE, "a") as f: f.write(json.dumps(rec) + "\n")
    return {"logged": rec}


S = lambda **p: {"type": "object", "properties": p}
TOOLS = [
    ("video_types", "List the video types (recipes) the index knows, with one line each. Start here.", S(), video_types),
    ("recipe", "The full stack for a video type: steps, a ranked pick for each slot (look, grammar, engines, voice, sources, checks) with run commands and paths, the gates, the stream's rules, and what stays human.",
     {"type": "object", "properties": {"video_type": {"type": "string"}, "stream": {"type": "string"}}, "required": ["video_type"]}, recipe),
    ("find", "Search every entry (capability, look, grammar, recipe, rules, check, method) by need. Filters: kind, stream, video_type.",
     S(query={"type": "string"}, kind={"type": "string"}, stream={"type": "string"}, video_type={"type": "string"}, limit={"type": "integer"}), find),
    ("get", "Everything about one entry: what it makes, how to run it, paths, inputs and outputs, gates, never-do notes, examples and recent uses.",
     {"type": "object", "properties": {"id": {"type": "string"}}, "required": ["id"]}, get),
    ("looks", "Visual styles ranked by fit for a stream (0 to 3), with effort and status.", S(stream={"type": "string"}, min_fit={"type": "integer"}, effort={"type": "string"}, limit={"type": "integer"}), looks),
    ("rules", "A stream's must and never rules plus the house rules. Obey them over any recipe.", S(stream={"type": "string"}), rules),
    ("log_use", "After the user judges a film, record which entries were used and the verdict (approved, rejected, changed) with their words. Recipes learn from this.",
     {"type": "object", "properties": {"ids": {"type": "array", "items": {"type": "string"}}, "video": {"type": "string"}, "stream": {"type": "string"},
                                       "verdict": {"type": "string", "enum": ["approved", "rejected", "changed"]}, "note": {"type": "string"}}, "required": ["ids", "verdict"]}, log_use),
]


def reply(i, result=None, error=None):
    m = {"jsonrpc": "2.0", "id": i}
    if error: m["error"] = error
    else: m["result"] = result
    sys.stdout.write(json.dumps(m) + "\n"); sys.stdout.flush()


def main():
    for line in sys.stdin:
        try: msg = json.loads(line)
        except ValueError: continue
        i, meth, p = msg.get("id"), msg.get("method"), msg.get("params") or {}
        if i is None: continue                                   # notifications need no reply
        if meth == "initialize":
            reply(i, {"protocolVersion": p.get("protocolVersion", "2025-06-18"), "capabilities": {"tools": {}},
                      "serverInfo": {"name": "shotcaller", "version": "1.0"},
                      "instructions": "Pick tools for a video: call video_types, then recipe(video_type, stream). Obey rules(stream). Log the user's verdict with log_use. This server never runs tools, spends, downloads or posts."})
        elif meth == "ping": reply(i, {})
        elif meth == "tools/list":
            reply(i, {"tools": [{"name": n, "description": d, "inputSchema": s} for n, d, s, _ in TOOLS]})
        elif meth == "tools/call":
            fn = next((f for n, _, _, f in TOOLS if n == p.get("name")), None)
            if not fn: reply(i, error={"code": -32602, "message": f"unknown tool {p.get('name')}"}); continue
            try:
                out = fn(p.get("arguments") or {})
                reply(i, {"content": [{"type": "text", "text": json.dumps(out, indent=1, ensure_ascii=False)}]})
            except Exception as e:
                reply(i, {"content": [{"type": "text", "text": f"error: {e}"}], "isError": True})
        else:
            reply(i, error={"code": -32601, "message": f"no method {meth}"})


if __name__ == "__main__":
    main()
