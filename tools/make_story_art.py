"""Sprite warga dan latar adegan cerita (pixel art buatan sendiri)."""
from PIL import Image, ImageDraw, ImageFilter
import os, random
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
OUT = (28, 20, 24, 255)

def shade(c, f): return tuple(max(0, min(255, int(v * f))) for v in c[:3]) + (255,)

def person(name, skin, hair, shirt, pants, style, extra):
    im = Image.new('RGBA', (48, 92)); d = ImageDraw.Draw(im)
    skin, hair, shirt, pants = [c + (255,) for c in (skin, hair, shirt, pants)]
    # kaki & sepatu
    for x in (15, 26):
        d.rectangle((x, 60, x + 7, 83), fill=pants); d.rectangle((x + 5, 60, x + 7, 83), fill=shade(pants, .7))
        d.rectangle((x - 1, 84, x + 8, 88), fill=(45, 32, 30, 255))
    if style == 'rok': d.polygon([(14, 56), (34, 56), (37, 78), (11, 78)], fill=pants)
    # badan & lengan
    d.rectangle((13, 34, 35, 61), fill=shirt); d.rectangle((30, 34, 35, 61), fill=shade(shirt, .75))
    for x in (8, 36):
        d.rectangle((x, 36, x + 4, 55), fill=shade(shirt, .88)); d.rectangle((x, 56, x + 4, 61), fill=skin)
    d.rectangle((21, 30, 27, 36), fill=shade(skin, .85))
    # kepala
    if style == 'rok': d.rectangle((11, 12, 37, 36), fill=hair)
    d.rounded_rectangle((13, 7, 35, 32), 8, fill=skin); d.rectangle((31, 14, 35, 27), fill=shade(skin, .86))
    d.rounded_rectangle((12, 4, 36, 15), 6, fill=hair); d.rectangle((12, 11, 15, 21), fill=hair); d.rectangle((33, 11, 36, 21), fill=hair)
    for x in (18, 28): d.rectangle((x, 19, x + 2, 22), fill=OUT); d.rectangle((x - 1, 16, x + 3, 16), fill=shade(hair, .8))
    d.rectangle((21, 27, 27, 27), fill=(150, 70, 60, 255))
    extra(d)
    # garis tepi
    a = im.getchannel('A'); edge = a.filter(ImageFilter.MaxFilter(3))
    base = Image.new('RGBA', im.size); base.paste(Image.new('RGBA', im.size, OUT), mask=edge); base.alpha_composite(im)
    base.resize((192, 368), Image.NEAREST).save(f'assets/sprites/{name}.webp', lossless=True)

def warti(d):  # pedagang: daster motif + celemek
    for y in range(38, 58, 5):
        for x in range(15, 34, 6): d.point((x + (y % 2), y), fill=(255, 214, 120, 255))
    d.rectangle((17, 46, 31, 70), fill=(225, 214, 190, 255)); d.rectangle((20, 54, 28, 59), fill=(190, 175, 150, 255))
    d.rectangle((14, 3, 34, 7), fill=(200, 60, 50, 255))
def raka(d):  # mahasiswa: jaket almamater + ikat kepala
    d.rectangle((22, 34, 26, 61), fill=(235, 235, 235, 255)); d.rectangle((13, 10, 35, 13), fill=(215, 40, 40, 255))
    d.rectangle((35, 10, 38, 18), fill=(215, 40, 40, 255)); d.rectangle((15, 42, 19, 46), fill=(255, 215, 70, 255))
def darto(d):  # petani: caping + sarung di bahu
    d.polygon([(4, 14), (24, 0), (44, 14)], fill=(205, 165, 90, 255)); d.line((5, 14, 43, 14), fill=(140, 105, 50, 255), width=2)
    for y in range(36, 60, 4): d.rectangle((13, y, 18, y + 1), fill=(150, 60, 50, 255))
    d.rectangle((20, 25, 28, 26), fill=(190, 185, 180, 255))
def nadia(d):  # wartawan: kacamata, kartu pers, perekam
    for x in (16, 26): d.rectangle((x, 17, x + 6, 23), outline=OUT)
    d.line((19, 33, 24, 45), fill=(40, 40, 40, 255)); d.line((29, 33, 24, 45), fill=(40, 40, 40, 255))
    d.rectangle((21, 45, 28, 53), fill=(245, 245, 245, 255)); d.rectangle((22, 46, 27, 48), fill=(200, 40, 40, 255))
    d.rectangle((37, 50, 40, 60), fill=(30, 30, 35, 255))

person('r_warti', (198, 140, 104), (70, 55, 55), (150, 60, 110), (95, 60, 50), 'rok', warti)
person('r_raka', (214, 160, 118), (30, 24, 28), (38, 70, 130), (60, 64, 80), 'celana', raka)
person('r_darto', (165, 112, 78), (170, 165, 160), (120, 132, 100), (80, 62, 48), 'celana', darto)
person('r_nadia', (224, 172, 132), (45, 28, 30), (70, 120, 115), (52, 50, 62), 'rok', nadia)

# ---------- latar 320x180 ----------
def bg(name, fn):
    im = Image.new('RGB', (320, 180)); d = ImageDraw.Draw(im); random.seed(name); fn(d, im)
    im.resize((960, 540), Image.NEAREST).save(f'assets/scenes/{name}.webp', lossless=True)
R = lambda d, x, y, w, h, c: d.rectangle((x, y, x + w - 1, y + h - 1), fill=c)

def floor(d, y, a, b):
    R(d, 0, y, 320, 180 - y, a)
    for x in range(-200, 520, 36): d.line((160 + (x - 160) // 3, y, x, 179), fill=b)

def kantor(d, im):
    R(d, 0, 0, 320, 120, (176, 160, 130)); R(d, 0, 92, 320, 28, (110, 72, 48)); floor(d, 120, (92, 58, 42), (70, 44, 34))
    for x in (24, 236):
        R(d, x, 20, 60, 54, (60, 40, 32)); R(d, x + 4, 24, 52, 46, (150, 200, 225)); R(d, x + 29, 24, 3, 46, (60, 40, 32))
        for i in range(5): R(d, x + 6 + i * 10, 56 - random.randint(0, 14), 8, 14 + random.randint(0, 12), (100, 130, 160))
    R(d, 138, 16, 44, 34, (120, 80, 45)); R(d, 141, 19, 38, 28, (236, 222, 180)); R(d, 152, 24, 16, 18, (205, 160, 50))
    for x in (112, 204):
        R(d, x, 30, 2, 90, (200, 180, 120)); R(d, x + 2, 32, 14, 12, (200, 40, 40)); R(d, x + 2, 44, 14, 12, (240, 240, 240))
def rumah(d, im):
    R(d, 0, 0, 320, 124, (132, 92, 84)); floor(d, 124, (168, 140, 112), (140, 114, 92))
    for x in range(0, 320, 16): R(d, x, 0, 1, 124, (122, 84, 78))
    R(d, 26, 18, 70, 70, (80, 48, 40)); R(d, 30, 22, 62, 62, (25, 36, 70)); R(d, 70, 28, 10, 10, (240, 230, 180))
    for x in (22, 90): R(d, x, 16, 10, 76, (190, 150, 90))
    R(d, 128, 22, 40, 30, (200, 170, 100)); R(d, 132, 26, 32, 22, (90, 140, 130))
    R(d, 190, 82, 110, 46, (70, 90, 110)); R(d, 190, 70, 110, 16, (90, 112, 134)); R(d, 184, 90, 12, 38, (60, 78, 96)); R(d, 294, 90, 12, 38, (60, 78, 96))
    R(d, 176, 34, 4, 80, (60, 40, 30)); d.polygon([(164, 40), (192, 40), (186, 22), (170, 22)], fill=(250, 214, 130))
def pasar(d, im):
    R(d, 0, 0, 320, 70, (140, 190, 215)); R(d, 0, 46, 320, 80, (176, 150, 120)); floor(d, 126, (120, 112, 104), (100, 94, 88))
    for i, x in enumerate(range(6, 320, 106)):
        col = [(190, 60, 50), (50, 120, 90), (200, 140, 40)][i]
        R(d, x, 62, 3, 64, (90, 60, 40)); R(d, x + 90, 62, 3, 64, (90, 60, 40))
        for k in range(8): R(d, x - 3 + k * 12, 44, 12, 20, col if k % 2 == 0 else (235, 225, 205))
        R(d, x, 100, 93, 28, (125, 85, 52))
        for k in range(26):
            px, py = x + 4 + random.randint(0, 82), 90 + random.randint(0, 8)
            R(d, px, py, 6, 6, random.choice([(210, 60, 40), (240, 170, 40), (80, 150, 60), (230, 220, 190)]))
def malam(d, im):
    R(d, 0, 0, 320, 130, (20, 22, 48)); floor(d, 130, (40, 38, 52), (56, 52, 68))
    for _ in range(50): d.point((random.randint(0, 319), random.randint(0, 60)), fill=(200, 200, 230))
    x = 0
    while x < 320:
        w, h = random.randint(24, 46), random.randint(40, 92)
        R(d, x, 130 - h, w - 3, h, (38, 36, 62))
        for wx in range(x + 4, x + w - 7, 8):
            for wy in range(134 - h, 124, 10):
                if random.random() < .4: R(d, wx, wy, 4, 5, (250, 205, 100))
        x += w
    R(d, 258, 66, 3, 64, (120, 120, 140)); R(d, 248, 62, 16, 5, (255, 235, 160))

for n, f in [('bg_kantor', kantor), ('bg_rumah', rumah), ('bg_pasar', pasar), ('bg_malam', malam)]: bg(n, f)
