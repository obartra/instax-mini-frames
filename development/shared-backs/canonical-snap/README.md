# Snap socket and peg

Two small models of the split peg and the socket it snaps into. A front that uses a shared back subtracts the socket model, so it gets the exact shape. They are inputs for fitting fronts, not parts to print.

| Model | Use | Local Z |
| --- | --- | --- |
| [Socket.3mf](Socket.3mf) | Cavity to subtract from a front | −0.02 to 4.7 mm |
| [Peg.3mf](Peg.3mf) | The full split peg, for reference | 0 to 8 mm |

Each file holds one mesh in millimeters with no transforms. [profiles.json](profiles.json) records the checksums. Neither model is scaled, smoothed or repaired.

To fit a front to the standard back, place the socket origin at installed Z −2.8 mm and use the XY sites and rotations in [interfaces.json](../interfaces.json). The ceiling then sits at +1.9 mm. The peg moves by (0, 0, −6.4) mm when installed. The socket origin and the peg origin are different points.

A matching socket does not make a front fit. Check the material around each socket, the retaining lips, the guide and mark, photo loading after gluing, and a slice of every front.

Geometry and interface data are CC0. See the [license scope](../../../LICENSING.md).
