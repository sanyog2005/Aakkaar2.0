"""Door arcs, window strokes, and furniture extents in feet."""
import fitz

pdf = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\public\projects\plotSize15by30.pdf"
page = fitz.open(pdf)[0]
X0, Y0 = 151.2, 117.1
PPF = (439.4 - 151.2) / 15.0


def fx(x):
    return round((x - X0) / PPF, 2)


def fy(y):
    return round((y - Y0) / PPF, 2)


colors = {
    "green": (0.0, 1.0, 0.0),
    "cyan": (0.0, 0.647, 0.867),
    "orange": (1.0, 0.498, 0.0),
    "gold": (0.867, 0.647, 0.0),
    "sand": (0.867, 0.647, 0.431),
    "grey": (0.729, 0.729, 0.729),
    "olive": (0.722, 0.722, 0.0),
    "peach": (1.0, 0.624, 0.498),
    "mint": (0.431, 0.867, 0.757),
}


def close(a, b, tol=0.05):
    return a is not None and b is not None and all(abs(x - y) < tol for x, y in zip(a, b))


groups = {name: [] for name in colors}
arcs = []
for d in page.get_drawings():
    color = d.get("color")
    name = None
    for key, value in colors.items():
        if close(color, value):
            name = key
            break
    rect = d.get("rect")
    if name and rect is not None:
        groups[name].append((fx(rect.x0), fy(rect.y0), fx(rect.x1), fy(rect.y1)))
    for item in d["items"]:
        if item[0] == "c":
            # curve: start, control, control, end — or three points depending on version
            pts = [p for p in item[1:] if hasattr(p, "x")]
            if not pts:
                continue
            xs = [p.x for p in pts]
            ys = [p.y for p in pts]
            arcs.append((fx(min(xs)), fy(min(ys)), fx(max(xs)), fy(max(ys)), None if not color else [round(c, 2) for c in color]))

print("ARCS", len(arcs))
for arc in arcs:
    print(arc)

for name, boxes in groups.items():
    if not boxes:
        continue
    print(f"\n{name} {len(boxes)}")
    # merge roughly by printing unique-ish
    for box in boxes:
        w = abs(box[2] - box[0])
        h = abs(box[3] - box[1])
        if w > 0.4 or h > 0.4:
            print(box, "w", round(w, 2), "h", round(h, 2))
