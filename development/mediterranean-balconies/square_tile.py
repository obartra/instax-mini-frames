"""Common 110 mm facade, in existing film and hinge coordinates."""
import manifold3d as md

SIDE = 110.0
BOTTOM = {1: -44.5, 7: -43.66}


def tile_bottom(number):
    return BOTTOM.get(number, -45.0 if number <= 8 else -55.0)


def square_wall(number, wall):
    bottom = tile_bottom(number)
    top = bottom + SIDE
    # Keep the rose, guides and pivot dimensions intact. Reprofile only the
    # uppermost moulding above the decor, leaving pin bores at their true XY.
    if number in (1, 2):
        seam = 62 if number == 1 else 61
        high, low = wall.split_by_plane((0, 1, 0), seam)
        scale = (top - seam) / (wall.bounding_box()[4] - seam)
        wall = low + high.translate((0, -seam, 0)).scale((1, scale, 1)).translate((0, seam, 0))
    outer = md.Manifold.cube((SIDE, SIDE, 3.4)).translate((-55, bottom, 0))
    half = {1: 51.5, 2: 49.7, 3: 39.5, 4: 51.5, 5: 49.7,
            6: 39.5, 7: 39.5, 8: 51.5}.get(number, 50)
    # Overlap the perimeter chamfer, keeping the center and sockets untouched.
    inset = .32 if number <= 8 else 0
    inner_top = {8: 62, 1: 64, 2: 64}.get(number, 64 if number <= 8 else 50)
    inner_bottom = -45 if number <= 8 else -50
    inner = md.Manifold.cube((2*(half-inset), inner_top-inner_bottom-2*inset, 6))
    inner = inner.translate((-half+inset, inner_bottom+inset, -1))
    body = wall.trim_by_plane((0, 1, 0), bottom) + (outer-inner)
    assert len(body.decompose()) == 1
    return body.simplify(1e-6)
