import fitz

pdf = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\public\projects\plotSize15by30.pdf"
page = fitz.open(pdf)[0]
# Building body in page points, split into three horizontal bands
bands = {
    "upper": fitz.Rect(140, 90, 470, 340),
    "middle": fitz.Rect(140, 320, 470, 560),
    "lower": fitz.Rect(140, 520, 480, 780),
}
mat = fitz.Matrix(2.4, 2.4)
for name, rect in bands.items():
    pix = page.get_pixmap(matrix=mat, clip=rect, alpha=False)
    pix.save(rf"d:\ProjectWorkHack2skillFrontend\aakar2.0\floorplan-work\{name}.png")
    print(name, pix.width, pix.height)
