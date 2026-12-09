import os

import fitz

pdf = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\public\projects\hotel+restrawnt.pdf"
out = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\floorplan-work"
page = fitz.open(pdf)[0]
# building plus pool and reception, PDF points
clips = {
    "h_pool": fitz.Rect(130, 185, 290, 330),
    "h_rest": fitz.Rect(130, 330, 280, 480),
    "h_mid": fitz.Rect(130, 470, 280, 640),
    "h_spa": fitz.Rect(130, 620, 360, 760),
    "h_kitchen": fitz.Rect(270, 290, 410, 450),
    "h_bar": fitz.Rect(270, 440, 410, 650),
}
mat = fitz.Matrix(2.4, 2.4)
for name, rect in clips.items():
    pix = page.get_pixmap(matrix=mat, clip=rect, alpha=False)
    pix.save(os.path.join(out, name + ".png"))
    print(name, pix.width, pix.height)
