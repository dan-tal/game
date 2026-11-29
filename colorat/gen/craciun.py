# Executat din gen.py după more.py. Planșe de Crăciun (categoria "craciun").

def santa():
    return [P("M230 680 Q220 420 300 330 L500 330 Q580 420 570 680 Z"), E(255, 440, 48, 100, 20), E(545, 440, 48, 100, -20),
            C(225, 535, 32), C(575, 535, 32), R(250, 520, 300, 50, 8), R(370, 515, 60, 60, 8), C(400, 250, 95),
            P("M300 250 Q285 420 400 455 Q515 420 500 250 Q400 340 300 250 Z"), E(358, 295, 48, 26, -15), E(442, 295, 48, 26, 15),
            C(400, 268, 21), P("M295 195 Q300 60 430 40 Q470 130 510 195 Z"), R(275, 165, 250, 48, 24), C(445, 38, 32),
            eye(365, 225, 11), eye(435, 225, 11), L("M400 580 L400 680")]


def reindeer():
    return [R(230, 470, 42, 170, 12), R(310, 480, 42, 160, 12), R(450, 480, 42, 160, 12), R(530, 470, 42, 170, 12),
            E(380, 420, 200, 120), P("M500 400 L560 310 L650 310 L590 440 Z"), E(575, 235, 20, 42, -25), E(655, 235, 20, 42, 25),
            L("M590 220 L560 120 M560 150 L520 115 M560 120 L600 90"), L("M640 220 L670 120 M670 150 L710 115 M670 120 L640 90"),
            E(620, 310, 88, 68), C(695, 330, 28), R(505, 370, 125, 34, 14), C(180, 420, 26),
            eye(600, 290, 12), eye(660, 285, 12), ground(640)]


def xmas_tree():
    items = fir()[:-1]
    return items + [C(250, 560, 20), C(560, 545, 20), R(120, 605, 120, 65, 6), R(570, 610, 120, 60, 6),
                    L("M180 605 L180 670"), L("M630 610 L630 670"), ground(670)]


def present():
    return [R(200, 300, 400, 300, 10), R(170, 230, 460, 90, 10), R(370, 230, 60, 370), E(325, 185, 75, 42, -20),
            E(475, 185, 75, 42, 20), C(400, 205, 30), STAR(120, 130, 34), STAR(690, 150, 28), ground(610)]


def stocking():
    return [P("M300 100 L500 100 L500 380 Q500 440 560 470 Q700 530 680 600 Q650 670 550 640 Q400 600 330 500 Q300 440 300 380 Z"),
            E(630, 590, 55, 38, -25), E(340, 500, 40, 50), R(280, 70, 240, 70, 14), STAR(160, 300, 40), STAR(690, 230, 28),
            L("M310 220 L500 220"), L("M310 300 L500 300")]


def jingle():
    return [C(400, 630, 45), P("M400 120 Q250 140 250 380 Q250 470 170 540 L630 540 Q550 470 550 380 Q550 140 400 120 Z"),
            R(150, 530, 500, 50, 25), E(330, 90, 58, 28, -25), E(470, 90, 58, 28, 25), C(400, 100, 18),
            E(120, 620, 70, 26, -20), E(215, 640, 70, 26, 20), C(165, 610, 15), C(200, 615, 15), C(180, 640, 15)]


def wreath():
    ring = '<path class="f" fill-rule="evenodd" d="M400 100 A250 250 0 1 1 399.9 100 Z M400 200 A150 150 0 1 0 400.1 200 Z"/>'
    items = [ring]
    for k in range(8):
        a = math.radians(k * 45 + 20)
        items.append(E(round(400 + 200 * math.cos(a)), round(350 + 200 * math.sin(a)), 60, 26, k * 45 + 110))
    for a in (10, 100, 190, 280, 235):
        r_ = math.radians(a)
        items.append(C(round(400 + 200 * math.cos(r_)), round(350 + 200 * math.sin(r_)), 20))
    return items + [P("M400 600 L340 690 L392 665 Z"), P("M400 600 L460 690 L408 665 Z"), E(325, 590, 70, 38, -20),
                    E(475, 590, 70, 38, 20), C(400, 590, 26)]


def cane(dx):
    items = [P("M%d 680 L%d 250 Q%d 110 %d 110 Q%d 110 %d 230 L%d 230 Q%d 190 %d 190 Q%d 190 %d 250 L%d 680 Z" % (
        360 + dx, 360 + dx, 360 + dx, 480 + dx, 600 + dx, 600 + dx, 520 + dx, 520 + dx, 480 + dx, 440 + dx, 440 + dx, 440 + dx))]
    for y in (320, 440, 560):
        items.append(P("M%d %d L%d %d L%d %d L%d %d Z" % (360 + dx, y + 40, 440 + dx, y, 440 + dx, y + 40, 360 + dx, y + 80)))
    return items


def candy():
    return cane(-150) + cane(160) + [STAR(400, 420, 40), STAR(110, 150, 28), STAR(700, 130, 30)]


def gingerbread():
    return [R(310, 440, 80, 210, 32), R(410, 440, 80, 210, 32), rrect(215, 315, 190, 62, -20), rrect(585, 315, 190, 62, 20),
            R(290, 230, 220, 260, 44), C(400, 150, 95), C(400, 330, 17), C(400, 390, 17), C(400, 450, 17),
            E(355, 262, 38, 20, -15), E(445, 262, 38, 20, 15), C(400, 262, 18), eye(365, 135, 12), eye(435, 135, 12),
            smile(400, 175, 32, 12), L("M130 330 L160 355 L190 325 L220 350"), L("M670 330 L640 355 L610 325 L580 350"),
            L("M300 665 L400 665"), ground(670)]


def sleigh():
    return [P("M100 620 L690 620 Q740 620 750 560 Q750 520 710 530 Q710 590 670 590 L120 590 Q90 590 100 620 Z"),
            P("M130 400 L190 560 Q230 600 600 600 Q700 600 720 450 L640 450 Q620 520 560 520 L240 520 L210 400 Z"),
            P("M240 400 Q220 260 320 220 Q420 260 410 400 Z"), R(290, 205, 60, 26, 8), R(430, 320, 110, 80, 6),
            R(540, 350, 80, 50, 6), STAR(150, 150, 30), STAR(650, 130, 40), STAR(450, 100, 25), L("M240 600 L240 620"), L("M600 600 L600 620")]


def bauble():
    return [C(400, 70, 30), C(400, 400, 230), R(350, 150, 100, 60, 10),
            P("M175 340 Q400 420 625 340 L632 430 Q400 510 168 430 Z"), STAR(400, 270, 38), STAR(300, 540, 30), STAR(500, 560, 30),
            eye(350, 350, 12), eye(450, 350, 12), smile(400, 375, 36, 13)]


def angel():
    return [E(250, 400, 90, 150, 25), E(550, 400, 90, 150, -25), P("M400 300 L270 640 L530 640 Z"), C(400, 220, 80),
            P("M320 220 Q320 130 400 130 Q480 130 480 220 Q440 170 400 175 Q360 170 320 220 Z"), E(400, 100, 80, 20),
            STAR(580, 430, 45), C(350, 250, 14), C(450, 250, 14), eye(370, 225, 9), eye(430, 225, 9), smile(400, 255, 16, 6),
            L("M345 400 Q310 440 300 480"), L("M455 400 Q500 440 540 440")]


def gingerhouse():
    return [E(400, 650, 360, 36), R(520, 150, 60, 110, 4), R(180, 330, 440, 300, 8), P("M130 340 L400 130 L670 340 Z"),
            C(300, 270, 18), C(400, 215, 18), C(500, 270, 18), C(400, 300, 18), R(350, 470, 100, 160, 50),
            R(220, 400, 90, 90, 10), R(490, 400, 90, 90, 10), L("M265 400 L265 490"), L("M220 445 L310 445"),
            L("M535 400 L535 490"), L("M490 445 L580 445"), L("M160 345 L180 365 L205 345 L230 365 L255 345")]


def candle():
    return [E(400, 650, 240, 40), R(320, 330, 160, 320, 12), P("M330 330 L330 400 Q345 420 360 400 L360 330 Z"),
            P("M400 90 Q330 190 400 270 Q470 190 400 90 Z"), P("M400 170 Q372 215 400 250 Q428 215 400 170 Z"),
            E(280, 645, 70, 26, -20), E(520, 645, 70, 26, 20), C(340, 635, 17), C(390, 640, 17), C(450, 640, 17),
            L("M400 270 L400 330"), L("M160 640 L640 640")]


CR = "craciun"
CRAC = [
    ("mos-craciun", "Moș Crăciun", santa, "moș crăciun cadouri iarnă sărbători barbă căciulă", "r" + "rr" + "xx" + "x" + "y" + "h" + "w" + "ww" + "m" + "r" + "w" + "w"),
    ("ren", "Ren", reindeer, "ren renul rudolf coarne sanie iarnă sărbători", "nnnn" + "n" + "n" + "nn" + "n" + "r" + "r" + "n"),
    ("brad-impodobit", "Brad împodobit", xmas_tree, "brad globuri stea cadouri iarnă sărbători", "n" + "ggg" + "y" + "rbyrb" + "yr" + "rb"),
    ("cadou", "Cadou", present, "pachet fundă surpriză sărbători ziua de naștere", "gg" + "r" + "rr" + "r" + "yy"),
    ("ciorap", "Ciorap de Crăciun", stocking, "ciorap șemineu cadouri moș iarnă", "r" + "w" + "w" + "w" + "yy"),
    ("clopotel", "Clopoțel", jingle, "clopot clopoței iarnă sărbători fundă", "n" + "y" + "y" + "rr" + "r" + "gg" + "rrr"),
    ("coronita", "Coroniță de Crăciun", wreath, "coroniță ușă iarnă sărbători fundă fructe roșii", "g" + "d" * 8 + "r" * 5 + "rr" + "rr" + "r"),
    ("acadele", "Acadele", candy, "bastonaș dulciuri zahăr iarnă sărbători", "w" + "rrr" + "w" + "ggg" + "yyy"),
    ("turta-dulce", "Omuleț de turtă dulce", gingerbread, "turtă dulce biscuit prăjitură dulce iarnă", "nn" + "nn" + "n" + "n" + "rbg" + "rr" + "r"),
    ("sanie", "Sania lui Moș Crăciun", sleigh, "sanie cadouri zăpadă iarnă sac", "y" + "r" + "n" + "r" + "b" + "g" + "yyy"),
    ("glob", "Glob de Crăciun", bauble, "glob brad ornament iarnă sărbători", "y" + "r" + "y" + "y" + "www"),
    ("ingeras", "Îngeraș", angel, "înger aripi stea cer sărbători", "ww" + "l" + "h" + "y" + "y" + "y" + "kk"),
    ("casa-turta-dulce", "Căsuță de turtă dulce", gingerhouse, "casă turtă dulce bomboane iarnă dulciuri", "w" + "n" + "n" + "w" + "rgby" + "r" + "yy"),
    ("lumanare", "Lumânare de Crăciun", candle, "lumânare flacără iarnă sărbători frunze", "y" + "r" + "w" + "o" + "y" + "gg" + "rrr"),
]
for pid, title, fn, desc, spec in CRAC:
    addx(pid, title, CR, desc, fn(), spec)
