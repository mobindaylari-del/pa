"""Align the written lyrics to the sung word timings of the chosen take, and derive the
animation events (drops, showers, counts, kids' shouts, chorus spans, outro cues).

    python3 align.py            # reads music/take-A.words.json + music/take-A.beats.json
                                # writes timeline.json
"""
import difflib, json, re, sys

TAKE = sys.argv[1] if len(sys.argv) > 1 else "take-A"
OBJS = ["flower", "boot", "tree", "house", "duck"]

CHORUS = ["Count with me, count with me,", "Drip, drop, one, two, three!",
          "Count with me, count with me,", "How many raindrops do you see?"]
NUM = ["One", "Two", "Three", "Four", "Five"]
VERSES = [
    ("ONE", "One little raindrop, having fun!", "Splish on the flower, splash, splash, splash!"),
    ("TWO", "Two little raindrops, on my shoe!", "Splish on the puddle, splash, splash, splash!"),
    ("THREE", "Three little raindrops, on the tree!", "Splish on the leaves, splash, splash, splash!"),
    ("FOUR", "Four little raindrops, on the door!", "Knock, knock, knock! Splash, splash, splash!"),
    ("FIVE", "Five little raindrops, give me five!", "Splish on the ducky, quack, quack, quack!"),
]

# (section, kind, text)
LINES = [("intro", "sing", "Hello, hello! I'm Nimbo the cloud!"),
         ("intro", "sing", "Let's count the raindrops. Count out loud!")]
for i, (big, l2, l3) in enumerate(VERSES):
    n = i + 1
    LINES += [(f"v{n}", "drip", f"Drip, drop, here comes {big}!"),
              (f"v{n}", "sing", l2),
              (f"v{n}", "splish", l3),
              (f"v{n}", "count", ", ".join(NUM[:n]) + "!"),
              (f"v{n}", "kids", big + "!")]
    if n in (1, 3, 5):
        LINES += [(f"c{(n + 1) // 2}", "sing", l) for l in CHORUS]
LINES += [("outro", "sing", "The rain is done, here comes the sun,"),
          ("outro", "sing", "A rainbow for everyone!"),
          ("outro", "sing", "Bye-bye, friends, see you soon!")]


def norm(w):
    return re.sub(r"[^a-z]", "", w.lower())


words_json = json.load(open(f"music/{TAKE}.words.json"))
heard = [(norm(w["w"]), w["s"], w["e"]) for s in words_json for w in s["words"]]
heard = [h for h in heard if h[0]]
beats = json.load(open(f"music/{TAKE}.beats.json"))

canon = []  # (line_index, display_word)
for li, (_, _, text) in enumerate(LINES):
    for w in text.split():
        canon.append((li, w))

a = [norm(w) for _, w in canon]
b = [h[0] for h in heard]
times = [None] * len(canon)
for blk in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks():
    for k in range(blk.size):
        times[blk.a + k] = heard[blk.b + k][1]

# interpolate words the transcriber did not hear
known = [i for i, t in enumerate(times) if t is not None]
for i in range(len(times)):
    if times[i] is None:
        lo = max([k for k in known if k < i], default=None)
        hi = min([k for k in known if k > i], default=None)
        if lo is None:
            times[i] = times[hi] - 0.4 * (hi - i)
        elif hi is None:
            times[i] = times[lo] + 0.4 * (i - lo)
        else:
            times[i] = times[lo] + (times[hi] - times[lo]) * (i - lo) / (hi - lo)
for i in range(1, len(times)):  # keep monotonic
    times[i] = max(times[i], times[i - 1] + 0.05)

lines = []
for li, (sec, kind, text) in enumerate(LINES):
    ws = [{"w": w, "t": round(times[i], 3)} for i, (l, w) in enumerate(canon) if l == li]
    lines.append({"section": sec, "kind": kind, "words": ws})
for i, ln in enumerate(lines):
    nxt = lines[i + 1]["words"][0]["t"] if i + 1 < len(lines) else ln["words"][-1]["t"] + 1.5
    for j, w in enumerate(ln["words"]):
        w["e"] = round(min(ln["words"][j + 1]["t"] if j + 1 < len(ln["words"]) else nxt,
                           w["t"] + 0.9), 3)
    ln["start"] = ln["words"][0]["t"]
    ln["end"] = ln["words"][-1]["e"]


def sec_lines(sec):
    return [l for l in lines if l["section"] == sec]


verses = []
for n in range(1, 6):
    L = {l["kind"]: l for l in sec_lines(f"v{n}")}
    splish = L["splish"]["words"]
    pops = [{"t": w["t"], "text": norm(w["w"]).capitalize() + "!"}
            for w in splish if norm(w["w"]) in ("splash", "knock", "quack")]
    verses.append({
        "n": n, "obj": OBJS[n - 1],
        "drip": L["drip"]["start"],
        "comes": L["drip"]["words"][-1]["t"],
        "splish": L["splish"]["start"],
        "splishEnd": L["splish"]["end"],
        "pops": pops,
        "counts": [w["t"] for w in L["count"]["words"]],
        "kids": L["kids"]["start"],
    })

# Hand fixes for take A, checked against the beat grid (counts land on beats; the
# transcriber merged or missed some of the repeated numbers and the kids' shouts).
FIXES = {
    "take-A": {
        1: {"counts": [19.62], "kids": 22.43},
        2: {"counts": [45.26, 45.95], "kids": 47.70},
        4: {"counts": [84.57, 85.26, 85.98, 86.70], "kids": 87.40},
        5: {"counts": [101.45, 102.0, 102.5, 102.95, 103.45], "kids": 103.45},
    }
}
for v in verses:
    v.update(FIXES.get(TAKE, {}).get(v["n"], {}))
for ln in lines:  # keep the lyric bar in step with the fixed counts
    if ln["kind"] == "count":
        v = verses[int(ln["section"][1]) - 1]
        for w, t in zip(ln["words"], v["counts"]):
            w["t"] = t
            w["e"] = round(t + 0.6, 3)
        ln["start"], ln["end"] = ln["words"][0]["t"], ln["words"][-1]["e"]

choruses = []
for c in (1, 2, 3):
    cl = sec_lines(f"c{c}")
    choruses.append([cl[0]["start"], cl[-1]["end"]])

out = sec_lines("outro")
ow = {norm(w["w"]): w["t"] for l in out for w in l["words"]}
duration = float(sys.argv[2]) if len(sys.argv) > 2 else 125.04

tl = {
    "duration": duration,
    "lines": lines,
    "verses": verses,
    "choruses": choruses,
    "outro": {"start": out[0]["start"], "sun": ow["sun"], "rainbow": ow["rainbow"],
              "bye": out[2]["start"], "soon": ow["soon"]},
    "beats": beats,
}
json.dump(tl, open("timeline.json", "w"), indent=1)
for v in verses:
    print(f"v{v['n']} {v['obj']:6} drip {v['drip']:6.2f} comes {v['comes']:6.2f} "
          f"splish {v['splish']:6.2f} counts {v['counts']} kids {v['kids']:6.2f}")
print("choruses", choruses)
print("outro", tl["outro"])
open("timeline.js", "w").write("window.TL = " + json.dumps(tl) + ";\n")
