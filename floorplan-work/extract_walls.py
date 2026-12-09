"""Cluster long axis-aligned strokes so the floor plan can be measured."""
import json
import os

import fitz

pdf = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\public\projects\plotSize15by30.pdf"
page = fitz.open(pdf)[0]
drawings = page.get_drawings()

segs = []
for d in drawings:
    color = d.get("color")
    width = d.get("width") or 0
    for item in d["items"]:
        if item[0] != "l":
            continue
        p1, p2 = item[1], item[2]
        x1, y1, x2, y2 = p1.x, p1.y, p2.x, p2.y
        dx, dy = abs(x2 - x1), abs(y2 - y1)
        length = (dx * dx + dy * dy) ** 0.5
        if length < 8:
            continue
        kind = "h" if dy < 0.8 and dx > 8 else "v" if dx < 0.8 and dy > 8 else "d"
        segs.append(
            {
                "k": kind,
                "x1": round(x1, 2),
                "y1": round(y1, 2),
                "x2": round(x2, 2),
                "y2": round(y2, 2),
                "len": round(length, 1),
                "w": round(width, 2),
                "c": None if not color else [round(v, 3) for v in color],
            }
        )

print("drawings", len(drawings), "long segs", len(segs))
from collections import Counter

kinds = Counter(s["k"] for s in segs)
colors = Counter(tuple(s["c"]) if s["c"] else None for s in segs)
print("kinds", kinds)
print("colors", colors.most_common(12))

# Cluster H lines by y, V lines by x, only near-black structural strokes
def near_black(c):
    if not c:
        return False
    return max(c) < 0.25


h_ys = []
v_xs = []
for s in segs:
    if not near_black(s["c"]):
        continue
    if s["k"] == "h" and s["len"] > 20:
        y = round((s["y1"] + s["y2"]) / 2, 1)
        h_ys.append((y, s["len"], min(s["x1"], s["x2"]), max(s["x1"], s["x2"]), s["w"]))
    if s["k"] == "v" and s["len"] > 20:
        x = round((s["x1"] + s["x2"]) / 2, 1)
        v_xs.append((x, s["len"], min(s["y1"], s["y2"]), max(s["y1"], s["y2"]), s["w"]))


def cluster(rows, idx=0, tol=1.2):
    rows = sorted(rows, key=lambda r: r[idx])
    groups = []
    for row in rows:
        if not groups or abs(row[idx] - groups[-1][0][idx]) > tol:
            groups.append([row])
        else:
            groups[-1].append(row)
    out = []
    for g in groups:
        pos = sum(r[idx] for r in g) / len(g)
        span0 = min(r[2] for r in g)
        span1 = max(r[3] for r in g)
        longest = max(r[1] for r in g)
        out.append((round(pos, 2), round(longest, 1), round(span0, 1), round(span1, 1), len(g)))
    return out


print("\nHORIZONTAL (y, longest, x0, x1, n)")
for row in cluster(h_ys):
    print(row)
print("\nVERTICAL (x, longest, y0, y1, n)")
for row in cluster(v_xs):
    print(row)

os.makedirs(r"d:\ProjectWorkHack2skillFrontend\aakar2.0\floorplan-work", exist_ok=True)
with open(r"d:\ProjectWorkHack2skillFrontend\aakar2.0\floorplan-work\segs.json", "w") as f:
    json.dump(segs, f)
