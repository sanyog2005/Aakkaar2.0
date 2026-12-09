"""Tight crops of the dimension labels and the stair."""
import os

from PIL import Image

out = r"d:\ProjectWorkHack2skillFrontend\aakar2.0\floorplan-work"
im = Image.open(os.path.join(out, "bhk3_hi.png"))
x0, y0 = 45, 238
ppf = 42.85

def crop(name, x_ft, z_ft, w_ft, d_ft, scale=3):
    box = (
        int(x0 + x_ft * ppf),
        int(y0 + z_ft * ppf),
        int(x0 + (x_ft + w_ft) * ppf),
        int(y0 + (z_ft + d_ft) * ppf),
    )
    c = im.crop(box)
    c = c.resize((c.width * scale, c.height * scale), Image.Resampling.LANCZOS)
    path = os.path.join(out, name)
    c.save(path)
    print(name, c.size)

crop("lbl_drawing.png", 12.5, 30.5, 7.5, 5.5, 3)
crop("lbl_porch.png", 11.2, 44.5, 8, 5, 3)
crop("lbl_living.png", 14, 12, 10, 6, 3)
crop("lbl_kitchen.png", 2, 20, 10, 6, 3)
crop("stair.png", 18.5, 17, 9.5, 27, 2)
crop("front.png", 0, 41, 40, 9, 2)
