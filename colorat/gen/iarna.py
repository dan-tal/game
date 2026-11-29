# Executat din gen.py după craciun.py. Planșe de iarnă (categoria "iarna").

def polar_bear():
    return [E(400, 655, 360, 30), R(230, 500, 56, 140, 18), R(320, 510, 56, 130, 18), R(450, 510, 56, 130, 18), R(540, 500, 56, 140, 18),
            E(400, 440, 230, 150), C(530, 200, 36), C(650, 200, 36), C(590, 300, 100), E(590, 335, 60, 42), C(590, 322, 15),
            eye(555, 275, 11), eye(625, 275, 11), L("M590 340 L590 365 M565 372 Q590 385 615 372")]


def seal():
    return [E(400, 665, 380, 30), P("M90 540 L20 520 L50 570 L20 620 L110 590 Z"),
            P("M80 560 Q60 440 160 400 Q300 350 460 330 Q560 190 640 230 Q720 280 700 380 Q690 460 600 510 Q400 620 80 560 Z"),
            E(430, 500, 70, 26, 30), C(670, 160, 45), eye(640, 280, 11), KE(710, 300, 14, 10),
            L("M680 330 L740 320 M680 345 L745 350")]


def snow_hare():
    return [E(335, 130, 38, 110, -8), E(465, 130, 38, 110, 8), E(335, 135, 18, 70, -8), E(465, 135, 18, 70, 8), E(400, 480, 170, 170),
            C(400, 250, 110), R(300, 340, 200, 45, 18), C(400, 295, 15), E(330, 650, 55, 28), E(470, 650, 55, 28),
            eye(355, 240, 12), eye(445, 240, 12), L("M400 305 L400 330"), STAR(130, 260, 28), STAR(690, 300, 24), STAR(660, 120, 20),
            ground(678)]


def skates():
    return [R(230, 590, 450, 24, 10), R(280, 545, 40, 50, 6), R(560, 545, 40, 50, 6),
            P("M250 100 L430 100 L430 380 Q430 430 560 460 Q650 480 650 550 L250 550 Z"), R(240, 90, 200, 55, 14), C(340, 80, 38),
            STAR(560, 200, 40), STAR(690, 330, 26), L("M290 200 L390 200"), L("M290 250 L390 250"), L("M290 300 L390 300")]


def mitten(ox, tag):
    items = [E(390 + ox, 260, 130, 190), R(260 + ox, 300, 260, 270, 30), E(225 + ox, 430, 45, 80, 35), R(250 + ox, 550, 280, 80, 16),
             STAR(390 + ox, 400, 55)]
    return items


def mittens():
    return mitten(-170, "r") + mitten(170, "b")


def winter_hat():
    return [P("M150 500 Q150 150 400 130 Q650 150 650 500 Z"), R(130, 470, 540, 110, 30), C(400, 100, 60), STAR(400, 320, 75),
            L("M200 525 L600 525"), STAR(120, 140, 28), STAR(690, 160, 24)]


def cocoa():
    return [E(380, 665, 270, 24), P("M550 300 Q700 300 690 430 Q680 540 535 540 L538 500 Q620 495 625 430 Q630 360 548 350 Z"),
            P("M200 250 L560 250 L540 600 Q530 650 480 650 L280 650 Q230 650 220 600 Z"), E(380, 250, 180, 30),
            R(300, 195, 70, 60, 14), R(400, 185, 70, 60, 14),
            P("M380 560 C300 490 310 420 350 420 C370 420 380 435 380 450 C380 435 390 420 410 420 C450 420 460 490 380 560 Z"),
            L("M300 160 Q280 110 310 70"), L("M390 150 Q370 100 400 60"), L("M480 160 Q460 110 490 70")]


def winter_house():
    return [E(400, 650, 390, 36), R(520, 150, 50, 110, 4), R(180, 330, 440, 300, 8), P("M130 340 L400 130 L670 340 Z"),
            P("M180 300 L400 130 L620 300 Q580 270 540 300 Q500 260 460 300 Q420 260 380 300 Q340 270 300 300 Q260 260 220 300 Z"),
            R(350, 470, 100, 160, 8), R(220, 400, 90, 90, 10), R(490, 400, 90, 90, 10), cloud(520, 60, 0.4),
            L("M265 400 L265 490"), L("M220 445 L310 445"), L("M535 400 L535 490"), L("M490 445 L580 445"),
            STAR(110, 150, 26), STAR(700, 210, 22)]


def fireworks():
    items = []
    for cx, cy, R_ in [(200, 220, 130), (590, 190, 110), (400, 450, 150)]:
        for k in range(8):
            a = math.radians(k * 45)
            items.append(L("M%d %d L%d %d" % (cx + 30 * math.cos(a), cy + 30 * math.sin(a), cx + R_ * math.cos(a), cy + R_ * math.sin(a))))
        for k in range(8):
            a = math.radians(k * 45)
            items.append(C(round(cx + R_ * math.cos(a)), round(cy + R_ * math.sin(a)), 16))
        items.append(C(cx, cy, 28))
    items += [R(40, 600, 110, 70), R(160, 560, 90, 110), R(260, 620, 100, 50), R(560, 580, 100, 90), R(670, 610, 90, 60)]
    return items + [STAR(90, 90, 22), STAR(700, 70, 26), STAR(330, 90, 18)]


def snow_tree():
    return [E(400, 668, 330, 28), R(370, 560, 60, 110, 6), P("M130 590 L400 300 L670 590 Z"), P("M180 440 L400 190 L620 440 Z"),
            P("M240 310 L400 90 L560 310 Z"), P("M400 90 L320 200 Q360 190 400 215 Q440 190 480 200 Z"),
            P("M400 190 L295 310 Q345 295 400 325 Q455 295 505 310 Z"), P("M400 300 L288 420 Q340 405 400 440 Q460 405 512 420 Z"),
            STAR(130, 200, 28), STAR(680, 160, 24), STAR(620, 330, 20)]


def boots():
    return [R(250, 615, 420, 45, 12), P("M260 100 L420 100 L420 400 Q420 450 540 470 Q660 490 660 590 L660 640 L260 640 Z"),
            R(240, 80, 200, 60, 20), L("M300 220 L400 220"), L("M300 270 L400 270"), L("M300 320 L400 320"),
            STAR(120, 180, 30), STAR(700, 240, 24)]


def sorcova():
    items = [R(385, 230, 30, 440, 8)]
    for cx, cy in [(400, 170), (270, 250), (530, 250)]:
        for k in range(6):
            a = math.radians(k * 60)
            items.append(C(round(cx + 48 * math.cos(a)), round(cy + 48 * math.sin(a)), 34))
        items.append(C(cx, cy, 30))
    return items + [E(340, 380, 52, 26, -20), E(460, 380, 52, 26, 20), C(400, 385, 18), ground(670)]


def carol_star():
    return [R(385, 400, 30, 280), P("M400 430 Q300 470 280 600 Q350 540 400 560 Q450 540 520 600 Q500 470 400 430 Z"),
            STAR(400, 270, 200, 90), STAR(120, 150, 30), STAR(680, 130, 28), STAR(150, 440, 22),
            eye(360, 270, 13), eye(440, 270, 13), smile(400, 310, 34, 12)]


def penguin_scarf():
    return penguin() + [R(300, 280, 200, 40, 18)]


IA = "iarna"
IARNA = [
    ("urs-polar", "Urs polar", polar_bear, "urs alb gheață polul nord animal iarnă", "l" + "wwww" + "w" + "ww" + "w" + "e" + "x"),
    ("foca", "Focă", seal, "focă gheață mare minge animal iarnă", "l" + "z" + "z" + "z" + "r"),
    ("iepure-zapada", "Iepure de zăpadă", snow_hare, "iepure iarnă fular zăpadă animal", "ww" + "kk" + "w" + "w" + "r" + "k" + "ee" + "lll"),
    ("patine", "Patine", skates, "patinaj gheață sport iarnă", "z" + "zz" + "b" + "w" + "w" + "ll"),
    ("manusi", "Mănuși", mittens, "mănușă mănuși iarnă frig zăpadă", "r" + "r" + "r" + "w" + "w" + "b" + "b" + "b" + "w" + "w"),
    ("caciula-iarna", "Căciulă", winter_hat, "căciulă pompon iarnă frig", "b" + "w" + "w" + "w" + "ll"),
    ("cana-ciocolata", "Cană cu ciocolată caldă", cocoa, "ciocolată caldă cacao cană marshmallow iarnă", "e" + "r" + "r" + "n" + "ww" + "w"),
    ("casa-iarna", "Căsuță de iarnă", winter_house, "casă zăpadă horn fum iarnă", "w" + "r" + "a" + "n" + "w" + "n" + "yy" + "z" + "ll"),
    ("artificii", "Artificii", fireworks, "revelion anul nou foc de artificii noapte sărbători", "rrrrrrrr" + "y" + "llllllll" + "o" + "kkkkkkkk" + "y" + "xxxxx" + "yyy"),
    ("pom-zapada", "Brad cu zăpadă", snow_tree, "brad zăpadă iarnă pădure", "w" + "n" + "ggg" + "www" + "lll"),
    ("ghete", "Ghete de iarnă", boots, "ghete încălțăminte zăpadă iarnă blană", "x" + "n" + "w" + "ll"),
    ("sorcova", "Sorcovă", sorcova, "sorcovă anul nou flori urări tradiție", "n" + "pppppp" + "y" + "rrrrrr" + "y" + "bbbbbb" + "y" + "rr" + "r"),
    ("steaua-colind", "Steaua colindătorilor", carol_star, "steaua colind colindat tradiție crăciun", "n" + "r" + "y" + "yyy"),
    ("pinguin-fular", "Pinguin cu fular", penguin_scarf, "pinguin fular gheață iarnă", "xxxwwworoo" + "r"),
]
for pid, title, fn, desc, spec in IARNA:
    addx(pid, title, IA, desc, fn(), spec)
