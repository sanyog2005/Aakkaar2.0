import fitz

page = fitz.open(r"d:\ProjectWorkHack2skillFrontend\aakar2.0\public\projects\furniture.pdf")[0]
mat = fitz.Matrix(2.2, 2.2)
bands = {
    "tl": fitz.Rect(240, 70, 630, 470),
    "tr": fitz.Rect(610, 70, 990, 470),
    "bl": fitz.Rect(240, 450, 630, 830),
    "br": fitz.Rect(610, 450, 990, 830),
}
for name, rect in bands.items():
    pix = page.get_pixmap(matrix=mat, clip=rect, alpha=False)
    pix.save(rf"d:\ProjectWorkHack2skillFrontend\aakar2.0\floorplan-work\f_{name}.png")
    print(name, pix.width, pix.height)
