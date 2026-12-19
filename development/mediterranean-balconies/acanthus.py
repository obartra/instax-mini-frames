"""Acanthus and shell relief traced from the Modernista lintel.

The paths follow the front photograph. The side drops are shortened at the
sockets. Each path is a cubic Bézier with a convex section of varying radius.
The sculpted surface has a single height everywhere so there are no undercuts.
"""

import math

import manifold3d as mf
import numpy as np
from shapely.geometry import Polygon, box
from shapely.geometry.polygon import orient

from geometry import indexed


def outline():
    # Control points in a 1440 by 900 drawing of the crown. The straight edge
    # along the lintel and the flanking drops register it against the surround.
    points = [
        (66, 505),
        (114, 469),
        (146, 468),
        (136, 437),
        (176, 442),
        (186, 407),
        (129, 376),
        (150, 359),
        (124, 312),
        (135, 268),
        (191, 283),
        (211, 284),
        (229, 315),
        (252, 269),
        (263, 202),
        (294, 220),
        (322, 206),
        (334, 170),
        (322, 139),
        (356, 104),
        (387, 111),
        (406, 166),
        (430, 167),
        (415, 214),
        (372, 243),
        (438, 247),
        (535, 278),
        (584, 254),
        (591, 286),
        (630, 269),
        (643, 284),
        (698, 266),
        (689, 347),
        (732, 359),
        (745, 389),
        (791, 357),
        (811, 408),
        (795, 438),
        (843, 453),
        (886, 453),
        (864, 416),
        (881, 389),
        (930, 367),
        (977, 394),
        (991, 422),
        (1022, 399),
        (1039, 395),
        (1077, 376),
        (1082, 427),
        (1147, 420),
        (1221, 433),
        (1267, 461),
        (1343, 479),
        (1358, 526),
        (1320, 543),
        (1359, 610),
        (1345, 609),
        (1353, 662),
        (1314, 654),
        (1355, 718),
        (1344, 722),
        (1350, 769),
        (1309, 761),
        (1330, 818),
        (1296, 860),
        (1258, 815),
        (1266, 756),
        (1246, 769),
        (1253, 728),
        (1246, 699),
        (1277, 652),
        (1243, 657),
        (1254, 622),
        (1241, 597),
        (1266, 550),
        (1220, 548),
        (191, 548),
        (157, 557),
        (184, 610),
        (175, 615),
        (188, 657),
        (151, 651),
        (187, 721),
        (173, 728),
        (183, 771),
        (150, 755),
        (168, 810),
        (129, 859),
        (96, 812),
        (111, 758),
        (67, 776),
        (80, 728),
        (69, 717),
        (113, 650),
        (68, 663),
        (80, 616),
        (69, 605),
        (111, 552),
    ]

    def physical(x, y):
        return (x - 712.5) / 20.2, 41.5 + (548 - y) / (21.4 if y < 548 else 37.5)

    path = Polygon([physical(x, y) for x, y in points])
    # Round all tips with a cutter at least two extrusion lines wide.
    path = path.buffer(0.37).buffer(-0.37).buffer(-0.46).buffer(0.46).simplify(0.045)
    path = path.difference(box(-27.05, 30, 27.05, 41.5))
    return orient(path)


def carve(x, y):
    """Height above the solid uncut plate, in mm."""
    height = np.zeros_like(x)

    def vein(radius, depth, *coords):
        # Sample the medial line, accumulating an elliptical cross-section.
        # The radius changes with the length of a lobe, ending in round tips.
        controls = np.array(coords).reshape(-1, 2)
        if not isinstance(radius, tuple):
            radius = (radius, radius, radius)
        steps = (len(controls) - 1) // 3
        assert steps * 3 + 1 == len(controls)
        for i in range(steps):
            a, b, c, d = controls[i * 3 : i * 3 + 4]
            n = math.ceil(np.linalg.norm(np.diff([a, b, c, d], axis=0), axis=1).sum() / 2.5)
            for u in np.linspace(0, 1, n + 1):
                p, q = (
                    (1 - u) ** 3 * a + 3 * u * (1 - u) ** 2 * b + 3 * u * u * (1 - u) * c + u**3 * d
                )
                f = (i + u) / steps
                r = np.interp(f, (0, 0.65, 1), radius)
                j = np.searchsorted(x[0], [p - r, p + r])
                k = np.searchsorted(-y[:, 0], [-q - r, -q + r])
                sl = np.s_[k[0] : k[1], j[0] : j[1]]
                dist2 = (x[sl] - p) ** 2 + (y[sl] - q) ** 2
                z = depth * np.sqrt(np.clip(1 - dist2 / r**2, 0, 1))
                np.maximum(height[sl], z, out=height[sl])

    # Main volute and crown.
    vein(
        (12, 21, 14),
        2.04,
        343,
        147,
        340,
        114,
        403,
        112,
        375,
        186,
        349,
        247,
        230,
        254,
        235,
        398,
        238,
        538,
        396,
        558,
        419,
        481,
        437,
        409,
        341,
        412,
        383,
        457,
    )
    vein((11, 22, 11), 1.34, 102, 525, 168, 427, 227, 503, 331, 525)
    vein(13, 1.50, 157, 533, 168, 471, 235, 499, 292, 520)
    vein(12, 1.38, 219, 522, 229, 511, 244, 515, 267, 516)
    vein(14, 1.46, 103, 451, 170, 434, 205, 453, 244, 481)
    vein((12, 23, 12), 1.34, 238, 433, 193, 389, 232, 322, 148, 292)
    vein((12, 20, 12), 1.40, 233, 433, 207, 413, 193, 370, 153, 370)
    vein(12, 1.52, 234, 417, 210, 357, 222, 339, 202, 302)
    vein((12, 17, 11), 1.61, 237, 355, 243, 301, 294, 247, 277, 217)
    vein(13, 1.47, 299, 258, 325, 242, 347, 200, 347, 187)
    vein(10, 1.42, 305, 259, 372, 241, 400, 201, 409, 181)
    vein(12, 1.57, 236, 365, 246, 320, 318, 234, 373, 283)
    vein(11, 1.68, 241, 396, 253, 359, 281, 350, 291, 357)
    vein(12, 1.25, 264, 384, 244, 458, 278, 491, 307, 507)
    # Scalloped shell. The grooves converge towards the eye of the volute.
    dx, dy = x - 389, 464 - y
    theta = np.arctan2(dy, dx)
    r = np.hypot(dx, dy)
    angle = (theta - 0.32) / (math.pi - 0.32)
    lobes = 7
    fan = np.cos(2 * math.pi * lobes * angle)
    edge = 111 + 25 * np.sin(theta) - 6 * fan
    mask = (angle > 0) & (angle < 1) & (r <= edge)
    flute = 1.1 + 0.33 * np.sin(theta) - 0.38 * fan + 0.52 * np.exp(-(((r - edge + 7) / 11) ** 2))
    height[mask] = np.maximum(height[mask], flute[mask])
    # Cascading acanthus leaves and turned-over tips above the shell.
    vein((12, 22, 11), 1.52, 380, 259, 466, 254, 538, 398, 456, 403)
    vein((12, 20, 10), 1.82, 396, 266, 467, 275, 456, 303, 467, 329)
    vein((12, 21, 12), 1.22, 400, 259, 484, 258, 542, 333, 625, 293)
    vein((11, 25, 12), 1.76, 453, 266, 534, 294, 608, 372, 677, 296)
    vein((12, 20, 10), 1.63, 464, 277, 488, 284, 518, 314, 528, 338)
    vein((12, 22, 11), 1.46, 518, 311, 560, 385, 645, 449, 736, 387)
    vein((10, 25, 14), 1.70, 554, 354, 607, 428, 765, 487, 792, 392)
    vein((11, 16, 10), 1.24, 521, 344, 574, 471, 477, 524, 506, 474)
    vein((13, 23, 11), 1.80, 539, 342, 593, 475, 467, 573, 456, 494)
    vein((11, 19, 11), 1.64, 556, 364, 582, 395, 602, 482, 589, 517)
    vein((12, 19, 11), 1.26, 583, 387, 614, 426, 660, 457, 702, 524)
    # The secondary lobes lie a half millimetre below the main veins, leaving
    # a narrow valley along the run of each long leaf.
    vein((11, 16, 11), 1.19, 445, 269, 491, 281, 532, 300, 569, 278)
    vein((11, 19, 12), 1.49, 485, 290, 548, 305, 550, 336, 579, 350)
    vein((13, 20, 12), 1.26, 565, 320, 600, 328, 627, 354, 662, 337)
    vein((12, 21, 11), 1.27, 562, 362, 581, 397, 590, 444, 620, 484)
    vein((11, 20, 11), 1.18, 581, 373, 636, 403, 652, 426, 687, 447)
    vein((11, 19, 11), 1.24, 588, 367, 656, 416, 712, 417, 747, 437)
    vein((12, 17, 11), 1.43, 561, 405, 564, 471, 554, 498, 527, 524)
    vein((12, 17, 11), 1.41, 611, 413, 651, 459, 649, 491, 669, 514)
    vein((12, 19, 11), 1.31, 552, 378, 537, 429, 522, 454, 484, 463)
    # Right-hand return, two additional curls and the smaller spray.
    vein((13, 20, 13), 1.80, 581, 370, 716, 568, 958, 565, 960, 456, 967, 350, 850, 414, 910, 437)
    vein((12, 17, 10), 1.32, 648, 438, 706, 477, 782, 527, 842, 477)
    vein(13, 1.58, 844, 525, 885, 523, 898, 504, 913, 484)
    vein((11, 20, 12), 1.51, 905, 522, 992, 502, 1031, 443, 1060, 407)
    vein((12, 21, 11), 1.72, 934, 522, 1021, 470, 1102, 485, 1115, 523)
    vein(12, 1.39, 991, 495, 1020, 481, 1041, 493, 1060, 520)
    vein(12, 1.57, 950, 493, 982, 451, 986, 422, 1008, 410)
    vein((11, 19, 14), 1.87, 1029, 465, 1222, 393, 1244, 544, 1187, 510)
    vein((13, 18, 12), 1.58, 1195, 447, 1262, 462, 1300, 519, 1332, 500)
    vein(12, 1.50, 1223, 459, 1244, 481, 1253, 510, 1258, 527)
    # Short swags beside the frame.
    for cx in (129, 1296):
        for k, y0 in enumerate([543, 647, 750]):
            for sign in (-1, 1):
                vein(
                    (13, 18, 11),
                    1.19,
                    cx,
                    y0,
                    cx + sign * 15,
                    y0 + 39,
                    cx + sign * 28,
                    y0 + 60,
                    cx + sign * (42 - 9 * k),
                    y0 + 92,
                )
            vein((12, 18, 11), 1.65, cx, y0, cx, y0 + 28, cx, y0 + 64, cx, y0 + 92)
    return height


def relief():
    # Sample only the relief, then trim the mesh to the exact contact profile.
    cols = np.linspace(-32.4, 32.4, 361)
    rows = np.linspace(32.8, 62.9, 174)
    x, y = np.meshgrid(cols, rows)
    z = carve(712.5 + x * 20.2, 548 + (41.5 - y) * np.where(y < 41.5, 37.5, 21.4))
    vertices = np.column_stack([x.ravel(), y.ravel(), (2.40 + z).ravel()])
    grid = np.arange(x.size).reshape(x.shape)
    a = grid[:-1, :-1].ravel()
    b, c, d = a + 1, a + len(cols), a + len(cols) + 1
    boundary = np.concatenate([grid[0, :-1], grid[:-1, -1], grid[-1, :0:-1], grid[:0:-1, 0]])
    foot = np.arange(len(boundary)) + len(vertices)
    bottom = vertices[boundary].copy()
    bottom[:, 2] = 0
    centre = len(vertices) + len(boundary)
    v = np.vstack([vertices, bottom, [0, 48, 0]])
    f = np.vstack(
        [
            np.column_stack(t)
            for t in [
                (a, b, d),
                (a, d, c),
                (foot, np.roll(foot, -1), boundary),
                (boundary, np.roll(foot, -1), np.roll(boundary, -1)),
                (np.full(len(foot), centre), np.roll(foot, -1), foot),
            ]
        ]
    )
    rough = indexed(v, f).simplify(0.025)
    pad = outline()

    def prism(path):
        return mf.CrossSection([np.array(orient(path).exterior.coords)[:-1]]).extrude(8)

    lintel = (rough ^ prism(pad)).simplify(0.022)
    return fit_head(lintel), fit_head(prism(pad.buffer(0.20, quad_segs=5)))


def fit_head(part):
    # Compress the upper field toward the spring line, preserving depth.
    return part.translate((0,-33,0)).scale((1,0.84,1)).translate((0,33,0))


def rustication_mask():
    """Retain the drafted blocks right up to the edge of the carving."""
    shape = orient(outline().buffer(0.78, quad_segs=5).simplify(0.035))
    contour = mf.CrossSection([np.array(shape.exterior.coords)[:-1]])
    return fit_head(contour.extrude(2).translate((0, 0, 3)))
