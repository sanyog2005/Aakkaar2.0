"""Segmented wall runs, so short walls are not lost in a full-width average."""
import os

import numpy as np
from PIL import Image

out = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\floorplan-work"
im = Image.open(os.path.join(out, "bhk3_hi.png")).convert("L")
arr = np.asarray(im)
dark = arr < 80
# outer box from the previous pass
x0, x1, y0, y1 = 45, 1760, 238, 2379
ppf_x = (x1 - x0) / 40
ppf_y = (y1 - y0) / 50
print("ppf", round(ppf_x, 3), round(ppf_y, 3))

def runs(mask, axis, min_len):
    """Return segments along axis 0 (vertical lines, vary y) or 1 (horizontal, vary x)."""
    # mask is 2d bool of the plan
    if axis == 1:
        # horizontal walls: for each y, find x-runs
        lines = []
        h, w = mask.shape
        for y in range(h):
            row = mask[y]
            xs = np.where(row)[0]
            if len(xs) == 0:
                continue
            breaks = np.where(np.diff(xs) > 3)[0]
            starts = np.r_[xs[0], xs[breaks + 1]]
            ends = np.r_[xs[breaks], xs[-1]]
            for a, b in zip(starts, ends):
                if b - a >= min_len:
                    lines.append((y, int(a), int(b)))
        return lines
    lines = []
    h, w = mask.shape
    for x in range(w):
        col = mask[:, x]
        ys = np.where(col)[0]
        if len(ys) == 0:
            continue
        breaks = np.where(np.diff(ys) > 3)[0]
        starts = np.r_[ys[0], ys[breaks + 1]]
        ends = np.r_[ys[breaks], ys[-1]]
        for a, b in zip(starts, ends):
            if b - a >= min_len:
                lines.append((x, int(a), int(b)))
    return lines

plan = dark[y0:y1, x0:x1]
print("scanning horizontal")
hlines = runs(plan, 1, int(2.2 * ppf_x))  # at least ~2.2 ft of wall
print("h samples", len(hlines))
print("scanning vertical")
vlines = runs(plan, 0, int(2.2 * ppf_y))
print("v samples", len(vlines))

def cluster_h(lines, tol=6):
    lines = sorted(lines)
    groups = []
    for y, a, b in lines:
        placed = False
        for g in groups:
            if abs(y - g["y"]) <= tol and not (b < g["a"] - 12 or a > g["b"] + 12):
                g["ys"].append(y)
                g["a"] = min(g["a"], a)
                g["b"] = max(g["b"], b)
                g["n"] += 1
                g["y"] = sum(g["ys"]) / len(g["ys"])
                placed = True
                break
        if not placed:
            groups.append({"y": y, "ys": [y], "a": a, "b": b, "n": 1})
    out_rows = []
    for g in groups:
        if g["n"] < 4:
            continue
        yft = g["y"] / ppf_y
        a_ft = g["a"] / ppf_x
        b_ft = g["b"] / ppf_x
        thick = (max(g["ys"]) - min(g["ys"]) + 1) / ppf_y
        out_rows.append((round(yft, 2), round(a_ft, 2), round(b_ft, 2), round(thick, 2), g["n"]))
    return sorted(out_rows)

def cluster_v(lines, tol=6):
    lines = sorted(lines)
    groups = []
    for x, a, b in lines:
        placed = False
        for g in groups:
            if abs(x - g["x"]) <= tol and not (b < g["a"] - 12 or a > g["b"] + 12):
                g["xs"].append(x)
                g["a"] = min(g["a"], a)
                g["b"] = max(g["b"], b)
                g["n"] += 1
                g["x"] = sum(g["xs"]) / len(g["xs"])
                placed = True
                break
        if not placed:
            groups.append({"x": x, "xs": [x], "a": a, "b": b, "n": 1})
    out_rows = []
    for g in groups:
        if g["n"] < 4:
            continue
        xft = g["x"] / ppf_x
        a_ft = g["a"] / ppf_y
        b_ft = g["b"] / ppf_y
        thick = (max(g["xs"]) - min(g["xs"]) + 1) / ppf_x
        out_rows.append((round(xft, 2), round(a_ft, 2), round(b_ft, 2), round(thick, 2), g["n"]))
    return sorted(out_rows)

print("\nH y_ft x0 x1 thick n")
for row in cluster_h(hlines):
    if row[3] > 0.12:
        print(row)
print("\nV x_ft y0 y1 thick n")
for row in cluster_v(vlines):
    if row[3] > 0.12:
        print(row)
