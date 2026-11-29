# Executat din gen.py (are acces la helperii și funcția add()).
# 50 de desene noi, în același stil: vehicule, animale, natură, fructe, forme.

def rotpoly(cx, cy, pts, ang):
    a = math.radians(ang)
    out = []
    for x, y in pts:
        dx, dy = x - cx, y - cy
        out.append("%.1f,%.1f" % (cx + dx * math.cos(a) - dy * math.sin(a), cy + dx * math.sin(a) + dy * math.cos(a)))
    return F("polygon", points=" ".join(out))


def rrect(cx, cy, w, h, ang):  # dreptunghi rotit, centrat în (cx,cy)
    return rotpoly(cx, cy, [(cx - w / 2, cy - h / 2), (cx + w / 2, cy - h / 2), (cx + w / 2, cy + h / 2), (cx - w / 2, cy + h / 2)], ang)


def wheels(xs, y, r, rin):
    return [C(x, y, r) for x in xs] + [C(x, y, rin) for x in xs]


def addx(pid, title, cat_, tags, body, spec):
    n = len(_FP.findall(svg(body + [caption(title)]))) - 1
    if len(spec) != n:
        print("POTRIVIRE %s: %d elemente, spec %d" % (pid, n, len(spec)))
        spec = (spec + spec[-1] * n)[:n]
    add(pid, title, cat_, tags, body + [caption(title)], spec)


# ---------------- vehicule ----------------
def tractor():
    return [R(560, 230, 26, 110, 6), R(300, 330, 320, 150, 20), R(180, 200, 200, 240, 15), R(215, 235, 130, 100, 10),
            C(250, 500, 110), C(600, 540, 65), C(250, 500, 45), C(600, 540, 25), ground(610)]


def truck():
    return [R(60, 200, 400, 300, 15), P("M470 280 L600 280 Q650 290 690 380 L740 400 L740 500 L470 500 Z"),
            P("M500 310 L590 310 Q620 315 645 370 L500 370 Z")] + wheels([180, 420, 630], 520, 60, 24) + [ground(582)]


def ambulance():
    return [R(80, 230, 420, 250, 25), P("M500 330 L610 330 Q670 340 700 420 L720 420 L720 480 L500 480 Z"),
            P("M525 355 L600 355 Q640 362 660 415 L525 415 Z"),
            P("M250 290 L310 290 L310 330 L350 330 L350 390 L310 390 L310 430 L250 430 L250 390 L210 390 L210 330 L250 330 Z"),
            R(270, 195, 60, 35, 8)] + wheels([220, 600], 500, 62, 25) + [ground(562)]


def firetruck():
    items = [R(60, 300, 500, 180, 20), R(560, 260, 170, 220, 20), R(590, 290, 110, 80, 10), R(90, 230, 420, 40, 8),
             R(620, 220, 50, 30, 6)]
    return items + wheels([180, 460, 650], 500, 58, 22) + [L("M130 230 L130 300"), L("M250 230 L250 300"),
                                                           L("M370 230 L370 300"), L("M490 230 L490 300"), ground(558)]


def helicopter():
    return [P("M470 300 L740 260 L750 300 L480 350 Z"), E(340, 340, 170, 110), P("M240 290 Q290 250 360 260 L360 330 L240 340 Z"),
            R(130, 170, 420, 24, 10), R(330, 190, 20, 50, 4), C(745, 280, 34),
            L("M180 500 L500 500"), L("M250 440 L240 500"), L("M420 440 L430 500")]


def bicycle():
    return [L("M220 480 L330 300 L520 300 L580 480"), L("M330 300 L400 480 L220 480"), L("M400 480 L520 300"),
            L("M330 300 L320 250"), L("M520 300 L510 230 L560 220"),
            C(220, 480, 120), C(580, 480, 120), R(270, 225, 110, 32, 14), C(220, 480, 18), C(580, 480, 18),
            L("M220 480 L220 360"), L("M220 480 L220 600"), L("M220 480 L100 480"), L("M220 480 L340 480"),
            L("M580 480 L580 360"), L("M580 480 L580 600"), L("M580 480 L460 480"), L("M580 480 L700 480")]


def submarine():
    return [R(396, 140, 18, 100, 5), R(396, 130, 80, 20, 6), R(340, 220, 120, 100, 15), E(400, 380, 300, 130)] + \
           [C(x, 380, 40) for x in (250, 400, 550)] + [P("M690 380 L750 320 L765 355 Z"), P("M690 390 L765 410 L750 450 Z"),
                                                       C(120, 200, 22), C(160, 130, 15), C(100, 90, 10),
                                                       L("M40 600 Q100 570 160 600 Q220 630 280 600 Q340 570 400 600 Q460 630 520 600 Q580 570 640 600 Q700 630 760 600")]


def balloon():
    return [P("M400 60 Q640 60 640 270 Q640 390 520 470 L280 470 Q160 390 160 270 Q160 60 400 60 Z"),
            P("M400 60 Q300 60 300 270 Q300 390 340 470 L460 470 Q500 390 500 270 Q500 60 400 60 Z"),
            R(330, 560, 140, 90, 10), cloud(20, 180, 0.5), cloud(600, 560, 0.5),
            L("M300 470 L340 560"), L("M500 470 L460 560")]


def tram():
    items = [R(80, 200, 640, 300, 40), R(80, 410, 640, 30, 0)] + [R(120 + i * 150, 240, 110, 110, 10) for i in range(4)]
    return items + wheels([200, 600], 540, 42, 0.1)[:2] + [L("M400 200 L400 130 L330 100"), L("M300 100 L500 100"),
                                                          L("M20 600 L780 600")]


def excavator():
    return [R(100, 520, 420, 100, 50), R(150, 380, 320, 140, 15), R(180, 260, 170, 130, 15), R(205, 285, 120, 80, 8),
            P("M330 390 L520 160 L580 210 L400 430 Z"), P("M520 160 L580 210 L690 330 L630 380 Z"),
            P("M630 340 L760 430 L700 510 L600 430 Z"), ground(640)]


def police():
    return [P("M90 480 L90 410 Q90 375 130 370 L250 360 Q300 260 390 260 L510 260 Q580 262 620 360 L670 368 Q720 375 720 420 L720 480 Z"),
            P("M290 355 Q320 300 385 300 L400 300 L400 355 Z"), P("M430 300 L500 300 Q540 305 565 355 L430 355 Z"),
            R(370, 215, 70, 40, 8), E(705, 415, 18, 28), C(240, 490, 68), C(570, 490, 68), C(240, 490, 28), C(570, 490, 28),
            L("M95 440 L715 440"), L("M410 270 L410 400"), ground(560)]


def motorbike():
    return [L("M600 500 L580 340"), L("M200 500 L350 420"), L("M580 340 L560 290 L620 280"),
            P("M330 360 Q420 300 520 340 L580 420 L400 450 Z"), R(260, 310, 190, 50, 22), C(660, 330, 34),
            C(200, 500, 100), C(600, 500, 100), C(200, 500, 36), C(600, 500, 36), ground(602)]


# ---------------- animale ----------------
def cow():
    return [R(230, 480, 50, 150, 12), R(310, 490, 50, 140, 12), R(470, 490, 50, 140, 12), R(550, 480, 50, 150, 12),
            E(400, 400, 230, 140), E(330, 370, 50, 40), E(460, 430, 55, 40), P("M590 245 L575 175 L610 225 Z"), P("M690 235 L715 170 L725 240 Z"),
            E(570, 290, 38, 20, -25), E(710, 295, 38, 20, 25), E(640, 340, 100, 90), E(660, 385, 58, 38), C(160, 480, 22),
            KE(645, 385, 7, 9), KE(680, 385, 7, 9), eye(610, 320, 11), eye(675, 320, 11), L("M180 360 Q140 400 160 460")]


def sheep():
    return [R(250, 500, 40, 130, 12), R(330, 510, 40, 120, 12), R(470, 510, 40, 120, 12), R(550, 500, 40, 130, 12),
            C(280, 400, 85), C(380, 330, 100), C(500, 350, 95), C(430, 430, 100), C(320, 450, 70),
            E(575, 340, 40, 20, -20), E(710, 340, 40, 20, 20), E(645, 400, 70, 88), eye(620, 380, 11), eye(670, 380, 11),
            smile(645, 430, 22, 8), ground(630)]


def horse(zebra=False):
    items = [R(230, 450, 44, 190, 14), R(310, 460, 44, 180, 14), R(450, 460, 44, 180, 14), R(530, 450, 44, 190, 14),
             P("M170 340 Q80 380 90 540 Q150 460 175 410 Z"), E(380, 380, 230, 120),
             P("M520 340 Q560 150 640 120 L720 160 Q770 230 700 275 L650 275 Q630 330 610 390 Z"),
             P("M525 305 Q530 150 605 100 Q570 200 590 335 Z"), P("M630 130 L645 65 L675 125 Z"),
             eye(680, 190, 11), KE(725, 235, 6, 8)]
    if zebra:
        items += [L("M300 270 L320 330"), L("M360 262 L380 340"), L("M420 262 L440 340"), L("M480 275 L495 345"),
                  L("M330 460 L350 490"), L("M270 400 L300 440"), L("M560 220 L610 240"), L("M575 280 L625 285")]
    return items


def chicken():
    return [P("M200 380 Q120 300 100 220 Q190 250 240 310 Z"), P("M200 400 Q100 380 80 330 Q170 350 230 370 Z"),
            E(380, 400, 200, 160), E(360, 420, 100, 70, -20), P("M520 190 Q540 120 560 175 Q580 110 600 180 Q630 130 625 215 Z"),
            C(560, 260, 85), P("M630 255 L710 280 L630 305 Z"), E(605, 335, 17, 32), eye(580, 240, 12),
            L("M330 545 L320 630 M295 630 L350 630"), L("M430 545 L440 630 M415 630 L470 630"), ground(632)]


def giraffe():
    return [R(220, 440, 42, 200, 12), R(290, 450, 42, 190, 12), R(440, 450, 42, 190, 12), R(510, 440, 42, 200, 12),
            E(380, 400, 200, 110), P("M450 350 L540 350 L610 160 L520 140 Z"), E(590, 130, 85, 55, -15),
            E(520, 95, 24, 12, -60), E(620, 80, 24, 12, 40), C(555, 63, 12), C(615, 55, 12),
            C(300, 400, 28), C(380, 360, 24), C(450, 420, 30), C(520, 250, 20), C(555, 180, 18), eye(620, 125, 10),
            L("M185 360 Q140 400 150 470")]


def monkey():
    return [P("M520 560 Q650 580 640 440 Q630 400 590 410"), E(400, 520, 130, 150), E(400, 540, 85, 100), C(280, 250, 48),
            C(520, 250, 48), C(280, 250, 26), C(520, 250, 26), C(400, 260, 125), E(400, 300, 85, 70),
            P("M560 480 Q640 420 690 480 Q620 470 580 520 Z"), eye(360, 240, 12), eye(440, 240, 12), KE(385, 295, 6, 8),
            KE(415, 295, 6, 8), smile(400, 325, 28, 10)]


def crocodile():
    return [R(250, 470, 70, 80, 24), R(470, 460, 70, 80, 24),
            P("M50 450 Q190 390 330 450 L510 420 Q560 330 640 340 L760 360 Q785 400 760 440 L640 470 Q500 530 330 510 Q190 530 50 450 Z"),
            P("M240 420 L265 370 L290 425 Z"), P("M330 440 L360 385 L385 440 Z"), P("M420 430 L450 375 L475 430 Z"),
            P("M130 440 L145 400 L170 435 Z"), C(640, 345, 24), KE(640, 347, 8, 12), L("M650 430 Q710 450 770 420"),
            L("M680 400 L690 420 M720 400 L730 425")]


def dolphin():
    return [P("M120 420 Q60 360 25 290 Q90 340 150 330 Z"), P("M360 210 L420 80 L490 210 Z"),
            P("M60 400 Q150 140 440 160 Q650 180 740 340 Q650 310 600 360 Q620 450 570 520 Q500 450 440 450 Q240 480 60 400 Z"),
            P("M390 400 L340 520 L470 440 Z"), C(640, 140, 50), eye(600, 290, 12), smile(660, 340, 30, 6),
            L("M30 640 Q90 610 150 640 Q210 670 270 640 Q330 610 390 640 Q450 670 510 640 Q570 610 630 640 Q690 670 750 640")]


def crab():
    return [P("M200 330 Q100 300 120 180 Q150 140 190 200 Q230 160 260 200 Q270 280 260 340 Z"),
            P("M600 330 Q700 300 680 180 Q650 140 610 200 Q570 160 540 200 Q530 280 540 340 Z"),
            E(400, 420, 190, 130), L("M270 380 L200 320"), L("M530 380 L600 320"), L("M260 460 L170 520 L150 580"),
            L("M290 500 L240 590"), L("M540 500 L590 590"), L("M540 460 L630 520 L650 580"),
            L("M350 310 L345 250"), L("M450 310 L455 250"), C(345, 240, 28), C(455, 240, 28), KE(345, 245, 9, 13),
            KE(455, 245, 9, 13), smile(400, 440, 50, 14)]


def octopus():
    items = [E(190, 520, 42, 130, 25), E(290, 560, 42, 120, 10), E(380, 570, 42, 110, 0), E(470, 570, 42, 110, 0),
             E(560, 560, 42, 120, -10), E(650, 520, 42, 130, -25), E(400, 250, 175, 160), C(290, 330, 28), C(510, 330, 28),
             eye(345, 250, 16), eye(455, 250, 16), smile(400, 320, 40, 12)]
    return items


def fox():
    return [P("M150 250 L250 80 L330 180 L470 180 L550 80 L650 250 Q650 400 400 540 Q150 400 150 250 Z"),
            P("M150 300 Q250 480 400 540 L400 400 Z"), P("M650 300 Q550 480 400 540 L400 400 Z"),
            P("M250 150 L295 190 L235 225 Z"), P("M550 150 L505 190 L565 225 Z"), C(400, 515, 28),
            eye(320, 300, 15), eye(480, 300, 15), L("M400 540 L400 585"), L("M340 595 Q400 625 460 595")]


def frog():
    return [E(160, 530, 85, 40, -20), E(640, 530, 85, 40, 20), E(400, 420, 230, 180), E(400, 500, 140, 90),
            C(300, 250, 70), C(500, 250, 70), C(300, 250, 38), C(500, 250, 38), KE(300, 252, 14, 18), KE(500, 252, 14, 18),
            smile(400, 420, 110, 30)]


def mouse():
    return [E(400, 450, 175, 150), C(290, 215, 82), C(510, 215, 82), C(290, 215, 48), C(510, 215, 48), E(400, 320, 150, 120),
            C(400, 345, 17), P("M560 570 L750 570 L750 470 Z"), eye(350, 290, 12), eye(450, 290, 12),
            smile(400, 380, 25, 8), L("M240 360 L130 345"), L("M240 385 L130 400"), L("M560 360 L670 345"),
            L("M560 385 L670 400"), L("M230 530 Q100 560 70 470")]


# ---------------- natură ----------------
def mushroom():
    return [P("M330 640 Q340 470 320 400 L480 400 Q460 470 470 640 Z"), P("M100 420 Q100 120 400 110 Q700 120 700 420 Z")] + \
           [C(260, 300, 40), C(430, 220, 45), C(560, 320, 38), C(380, 350, 26)] + [eye(370, 500, 12), eye(430, 500, 12),
                                                                                    smile(400, 535, 22, 9), L("M60 640 L740 640")]


def fir():
    return [R(370, 560, 60, 110, 6), P("M130 590 L400 300 L670 590 Z"), P("M180 440 L400 190 L620 440 Z"),
            P("M240 310 L400 90 L560 310 Z"), STAR(400, 70, 45)] + [C(330, 520, 20), C(470, 540, 20), C(400, 400, 20), C(300, 380, 18), C(500, 380, 18)] + \
           [ground(670)]


def cactus():
    return [P("M340 340 L250 340 Q200 340 200 290 L200 230 Q200 190 245 190 Q290 190 290 230 L290 290 L340 290 Z"),
            P("M460 400 L550 400 Q600 400 600 350 L600 290 Q600 250 555 250 Q510 250 510 290 L510 350 L460 350 Z"),
            R(340, 150, 120, 420, 60), P("M280 560 L520 560 L490 670 L310 670 Z"), C(400, 130, 26),
            eye(370, 300, 12), eye(430, 300, 12), smile(400, 330, 22, 8)]


def palm():
    items = [E(400, 670, 300, 35), P("M370 680 Q400 500 360 330 L430 330 Q470 500 460 680 Z")]
    for x, y, rx, a in [(250, 230, 140, -25), (550, 230, 140, 25), (300, 300, 120, 20), (500, 300, 120, -20), (400, 160, 110, 90)]:
        items.append(E(x, y, rx, 42, a))
    return items + [C(380, 345, 24), C(430, 345, 24), C(405, 385, 24)]


def snowman():
    return [C(400, 520, 150), C(400, 330, 110), C(400, 190, 80), R(320, 255, 160, 36, 12), R(330, 60, 140, 70, 8),
            R(300, 120, 200, 26, 8), P("M400 190 L500 205 L400 220 Z"), C(400, 400, 14), C(400, 450, 14), C(400, 500, 14),
            eye(370, 170, 9), eye(430, 170, 9), L("M290 330 L180 270"), L("M510 330 L620 270"), ground(670)]


def tent():
    return [P("M100 620 L400 130 L700 620 Z"), P("M340 620 L400 400 L460 620 Z"), P("M400 130 L400 55 L480 85 L400 115 Z"),
            P("M600 650 Q560 580 600 530 Q610 580 650 560 Q680 610 640 650 Z"), R(550, 650, 130, 28, 8), L("M30 650 L780 650")]


def volcano():
    return [P("M60 640 L300 260 L360 230 L440 230 L500 260 L740 640 Z"),
            P("M300 260 Q340 340 370 270 Q400 350 430 280 Q460 340 500 260 L440 230 L360 230 Z"), cloud(280, 130, 0.65),
            STAR(200, 150, 26), STAR(600, 120, 30), STAR(540, 200, 20), L("M30 640 L770 640")]


def windmill():
    items = [P("M300 660 L340 250 L460 250 L500 660 Z"), P("M300 250 L400 150 L500 250 Z")]
    arms, sails = [], []
    for ang in (0, 90, 180, 270):
        a = math.radians(ang - 90)
        arms.append(L("M400 270 L%d %d" % (400 + 215 * math.cos(a), 270 + 215 * math.sin(a))))
        sails.append(rotpoly(400, 270, [(412, 85), (480, 85), (480, 175), (412, 175)], ang))
    return items + arms + sails + [C(400, 270, 24), P("M365 660 L365 570 Q400 520 435 570 L435 660 Z"), C(400, 380, 24), L("M260 660 L540 660")]


def lighthouse():
    return [P("M200 690 Q260 600 400 620 Q540 600 620 690 Z"), P("M320 640 L350 200 L450 200 L480 640 Z"),
            P("M343 300 L457 300 L461 360 L339 360 Z"), P("M331 480 L469 480 L473 540 L327 540 Z"), R(380, 400, 40, 60, 20),
            R(330, 160, 140, 40, 6), R(345, 100, 110, 60, 8), P("M335 100 L400 40 L465 100 Z"),
            L("M330 130 L170 100"), L("M470 130 L630 100")]


def sunflower():
    items = [R(388, 380, 24, 300, 8), P("M400 560 Q300 470 225 530 Q300 615 400 560 Z"), P("M400 620 Q500 530 575 590 Q500 675 400 620 Z")]
    for i in range(12):
        a = i * 30
        cx = 400 + 135 * math.cos(math.radians(a))
        cy = 250 + 135 * math.sin(math.radians(a))
        items.append(E(round(cx), round(cy), 70, 32, a))
    return items + [C(400, 250, 105), eye(370, 235, 10), eye(430, 235, 10), smile(400, 275, 28, 10)]


def snowflake():
    items = [rrect(400, 350, 560, 36, a) for a in (0, 60, 120)]
    items += [C(400, 350, 60)] + [C(round(400 + 280 * math.cos(math.radians(a))), round(350 + 280 * math.sin(math.radians(a))), 34)
                                  for a in range(0, 360, 60)]
    return items


def igloo():
    return [P("M100 600 A300 300 0 0 1 700 600 Z"), P("M330 600 L330 520 Q400 440 470 520 L470 600 Z"),
            L("M130 480 L670 480"), L("M210 360 L590 360"), L("M400 300 L400 360"), L("M260 480 L260 360"),
            L("M540 480 L540 360"), L("M180 540 L330 540"), L("M470 540 L620 540"), L("M30 600 L770 600")]


# ---------------- fructe & legume ----------------
def pineapple():
    items = [P("M400 230 L340 40 L400 120 L460 40 Z"), P("M400 240 L280 80 L370 170 Z"), P("M400 240 L520 80 L430 170 Z"),
             P("M370 240 L220 130 L330 250 Z"), P("M430 240 L580 130 L470 250 Z"), E(400, 460, 170, 230)]
    lines = [L("M265 330 L535 590"), L("M250 410 L470 650"), L("M335 270 L520 470"), L("M535 330 L265 590"),
             L("M550 410 L330 650"), L("M465 270 L280 470")]
    return items + lines + [eye(360, 430, 12), eye(440, 430, 12), smile(400, 470, 25, 9)]


def grapes():
    items = [R(390, 40, 22, 100, 6), P("M420 130 Q520 40 640 90 Q580 190 440 150 Z")]
    for row, (y, n) in enumerate([(190, 4), (285, 3), (380, 2), (475, 1)]):
        x0 = 400 - (n - 1) * 50
        items += [C(x0 + i * 100, y, 52) for i in range(n)]
    return items


def lemon():
    return [P("M150 320 L80 295 L100 380 Z"), P("M650 320 L720 295 L700 380 Z"), E(400, 320, 260, 165),
            P("M400 160 Q470 70 570 80 Q540 170 410 165 Z"), C(400, 600, 80), C(400, 600, 56),
            L("M400 544 L400 656"), L("M344 600 L456 600"), L("M360 560 L440 640"), L("M440 560 L360 640"),
            eye(350, 310, 12), eye(450, 310, 12), smile(400, 350, 30, 10)]


def pepper():
    return [R(385, 70, 30, 90, 8), P("M290 190 Q400 120 510 190 Q400 250 290 190 Z"),
            P("M270 215 Q150 300 190 460 Q230 650 380 630 Q440 560 430 400 Q470 250 400 215 Z"),
            P("M400 215 Q520 230 580 330 Q640 500 520 620 Q430 650 400 550 Q380 400 400 215 Z"), L("M240 330 Q220 400 240 470"),
            eye(330, 400, 13), eye(500, 400, 13), smile(415, 450, 25, 9)]


def tomato():
    return [C(400, 400, 255), STAR(400, 170, 105, 42), R(388, 70, 24, 90, 8), L("M300 330 Q270 380 285 430"),
            eye(340, 400, 15), eye(460, 400, 15), smile(400, 460, 40, 16)]


def pumpkin():
    return [E(220, 430, 120, 220), E(580, 430, 120, 220), E(310, 430, 110, 235), E(490, 430, 110, 235), E(400, 430, 100, 240),
            P("M370 210 Q380 120 400 90 L450 90 Q425 140 435 210 Z"), K("M300 380 L355 385 L325 320 Z"),
            K("M445 385 L500 380 L475 320 Z"), K("M300 480 Q400 580 500 480 L470 470 L440 510 L400 480 L360 510 L330 470 Z")]


def corn():
    return [E(400, 340, 110, 280), L("M310 150 L490 150"), L("M295 230 L505 230"), L("M290 310 L510 310"),
            L("M290 390 L510 390"), L("M300 470 L500 470"), L("M345 90 L345 580"), L("M400 60 L400 620"), L("M455 90 L455 580"),
            P("M400 650 Q200 540 230 260 Q320 440 400 650 Z"), P("M400 650 Q600 540 570 260 Q480 440 400 650 Z")]


def kiwi():
    items = [C(400, 340, 265), C(400, 340, 235), C(400, 340, 62)]
    for i in range(18):
        a = math.radians(i * 20)
        items.append(KE(round(400 + 135 * math.cos(a)), round(340 + 135 * math.sin(a)), 7, 14))
    return [x for x in items[:3]] + [x for x in items[3:]]


# ---------------- forme ----------------
def hexagon_():
    return faceshape(P("M250 80 L550 80 L690 350 L550 620 L250 620 L110 350 Z"))


def octagon_():
    return faceshape(P("M270 60 L530 60 L690 220 L690 480 L530 640 L270 640 L110 480 L110 220 Z"))


def cross_():
    return faceshape(P("M300 60 L500 60 L500 230 L690 230 L690 430 L500 430 L500 640 L300 640 L300 430 L110 430 L110 230 L300 230 Z"), 400, 320)


def semicircle_():
    return faceshape(P("M60 600 A340 340 0 0 1 740 600 Z"), 400, 470)


V, AN, NT, FR, FO = "vehicule", "animale", "natura", "fructe", "forme"
MORE = [
    ("tractor", "Tractor", V, tractor, "ferma câmp agricultură roți mari fermier", "xggl" + "xx" + "yy"),
    ("camion", "Camion", V, truck, "transport marfă remorcă șofer șosea", "orlxxxeee"[:0] + "orl" + "xxx" + "eee"),
    ("ambulanta", "Ambulanță", V, ambulance, "doctor spital urgență salvare cruce sirenă", "wwlrb" + "xx" + "ee"),
    ("pompieri", "Mașină de pompieri", V, firetruck, "pompier foc scară sirenă salvare", "rrlyb" + "xxx" + "eee"),
    ("elicopter", "Elicopter", V, helicopter, "zbor elice cer pilot", "rrlxxe"[:0] + "rrl" + "xxx"),
    ("bicicleta", "Bicicletă", V, bicycle, "pedale roți ghidon plimbare sport", "eerxx"[:0] + "eer" + "yy"),
    ("submarin", "Submarin", V, submarine, "mare apă adânc periscop bule", "xxyy" + "lll" + "rr" + "lll"),
    ("balon-aer", "Balon cu aer cald", V, balloon, "zbor cer nori coș călătorie", "rynll"[:0] + "ryn" + "ll"),
    ("tramvai", "Tramvai", V, tram, "oraș șine transport în comun", "rw" + "llll" + "xx"),
    ("excavator", "Excavator", V, excavator, "construcții șantier groapă cupă utilaj", "xyylyyx"),
    ("politie", "Mașină de poliție", V, police, "polițist sirenă patrulă siguranță", "wllby" + "xx" + "ee"),
    ("motocicleta", "Motocicletă", V, motorbike, "motor roți viteză ghidon", "rxy" + "xx" + "ee"),
    ("vaca", "Vacă", AN, cow, "lapte fermă muu animal domestic pășune", "wwww" + "w" + "xx" + "aa" + "ww" + "w" + "k" + "x"),
    ("oaie", "Oaie", AN, sheep, "lână fermă beee animal domestic miel", "xxxx" + "wwwww" + "xx" + "x"),
    ("cal", "Cal", AN, horse, "fermă călărit copite coamă animal", "nnnn" + "u" + "n" + "n" + "u" + "n"),
    ("zebra", "Zebră", AN, lambda: horse(True), "dungi safari africa animal sălbatic", "wwww" + "x" + "w" + "w" + "x" + "w"),
    ("gaina", "Găină", AN, chicken, "ouă fermă cot cot pasăre curte", "oo" + "w" + "a" + "r" + "w" + "o" + "r"),
    ("girafa", "Girafă", AN, giraffe, "gât lung safari africa animal sălbatic pete", "aaaa" + "a" + "a" + "a" + "aa" + "nn" + "nnnnn"),
    ("maimuta", "Maimuță", AN, monkey, "banană junglă copac animal sălbatic", "n" + "n" + "c" + "nn" + "hh" + "n" + "c" + "y"),
    ("crocodil", "Crocodil", AN, crocodile, "reptilă râu dinți apă animal sălbatic", "gg" + "g" + "dddd" + "y"),
    ("delfin", "Delfin", AN, dolphin, "mare apă salt minge animal acvatic", "b" + "b" + "b" + "b" + "r"),
    ("rac", "Rac", AN, crab, "mare plajă clești apă animal acvatic", "rr" + "r" + "ww"),
    ("caracatita", "Caracatiță", AN, octopus, "mare tentacule apă animal acvatic", "pppppp" + "p" + "kk"),
    ("vulpe", "Vulpe", AN, fox, "pădure codă animal sălbatic șiret", "o" + "w" + "w" + "xx" + "x"),
    ("broasca", "Broscuță", AN, frog, "lac apă salt amfibian nuferi", "gg" + "g" + "i" + "gg" + "ww"),
    ("soricel", "Șoricel", AN, mouse, "șoarece brânză codiță rozător", "e" + "ee" + "kk" + "e" + "k" + "y"),
    ("ciuperca", "Ciupercă", NT, mushroom, "pădure toamnă buline roșie ciuperci", "c" + "r" + "wwww"),
    ("brad", "Brad", NT, fir, "crăciun pom iarnă globuri stea pădure", "n" + "ggg" + "y" + "rbyrb"),
    ("cactus", "Cactus", NT, cactus, "deșert spini plantă floare", "gg" + "g" + "o" + "k"),
    ("palmier", "Palmier", NT, palm, "plajă insulă nuci de cocos vară vacanță", "t" + "n" + "ggggg" + "uuu"),
    ("om-de-zapada", "Om de zăpadă", NT, snowman, "iarnă zăpadă fular nasul morcov", "www" + "r" + "xx" + "o" + "xxx"),
    ("cort", "Cort", NT, tent, "camping drumeție foc excursie", "o" + "y" + "r" + "r" + "n"),
    ("vulcan", "Vulcan", NT, volcano, "lavă erupție munte fum", "n" + "r" + "z" + "yyy"),
    ("moara", "Moară de vânt", NT, windmill, "vânt aripi făină câmp", "t" + "r" + "wwww" + "y" + "n" + "l"),
    ("far", "Far", NT, lighthouse, "mare lumină navă țărm stânci", "z" + "w" + "r" + "r" + "l" + "x" + "y" + "r"),
    ("floarea-soarelui", "Floarea-soarelui", NT, sunflower, "floare galbenă semințe vară câmp", "g" + "gg" + "y" * 12 + "n"),
    ("fulg-de-nea", "Fulg de nea", NT, snowflake, "iarnă zăpadă gheață rece", "lll" + "w" + "bbbbbb"),
    ("iglu", "Iglu", NT, igloo, "iarnă gheață zăpadă eschimos polul nord", "w" + "z"),
    ("ananas", "Ananas", FR, pineapple, "fruct tropical exotic coroană", "ggggg" + "o"),
    ("struguri", "Struguri", FR, grapes, "fruct ciorchine vie vin poamă", "n" + "g" + "p" * 10),
    ("lamaie", "Lămâie", FR, lemon, "fruct citrice acru suc", "yy" + "y" + "g" + "y" + "a"),
    ("ardei", "Ardei", FR, pepper, "legumă ardei iute roșu grădină", "g" + "g" + "r" + "r"),
    ("rosie", "Roșie", FR, tomato, "legumă tomate salată grădină", "r" + "g" + "g"),
    ("dovleac", "Dovleac", FR, pumpkin, "legumă toamnă halloween portocaliu", "ooooo" + "g"),
    ("porumb", "Porumb", FR, corn, "legumă știulete boabe câmp", "y" + "gg"),
    ("kiwi", "Kiwi", FR, kiwi, "fruct verde semințe exotic", "n" + "i" + "w"),
    ("hexagon", "Hexagon", FO, hexagon_, "formă geometrică șase laturi", "o"),
    ("octogon", "Octogon", FO, octagon_, "formă geometrică opt laturi stop", "r"),
    ("cruce", "Cruce", FO, cross_, "formă geometrică plus", "g"),
    ("semicerc", "Semicerc", FO, semicircle_, "formă geometrică jumătate de cerc", "b"),
]
for pid, title, cat_, fn, desc, spec in MORE:
    addx(pid, title, cat_, desc, fn(), spec)
