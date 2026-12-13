# Assembly and slicing notes

These are unscaled Instax Mini prototypes for intact 54 × 86 mm film. The working loading room is86.3 × 54.3 × 1.2 mm. Print the supplied parts at 100% scale.

## Parts and orientation

Print each Front with its flat rear on the bed and its architecture facing up. Print each Back flat with the pegs facing up. The STL and portable3MF parts are already in their individual print poses. `Assembly.json` records how the printed Back fits its Front; it is not an instruction to print the assembled pair fused together.

| Design | Matching back | Film enters from | Wide white film border |
| --- | --- | --- | --- |
| Arched Pediment | B2 | Top | Bottom |
| Coffered Arch | B2 | Bottom | Top |
| Colosseum Arcade | G03-Fitted | Left | Right |
| Corinthian Arch | G04-Fitted | Bottom | Bottom |
| Ionic Pediment | B2 | Bottom | Top |
| Rosette Cornice | Thin-Shared | Bottom | Top |
| Theatre Plan | Thin-Shared | Left | Right |
| Doric Entablature | Thin-Shared | Bottom | Top |

Entry and film-border directions are as seen in the front preview. The image may need to be taken or prepared for that film orientation. Keep adhesive out of the loading path and moving snap/spring slots. Use the assigned matching back. The two fitted exceptions retain their existing mechanisms; no new custom back was created.

The backs have three 6 × 3 mm magnet seats. The common thin and fitted backs use shallow blind seats with the magnets projecting 1.1 mm at the rear; B2 has its own deeper blind seats. Physical adhesive retention has not been tested.

## Diagnostic processes checked

The nominal native checks used a 0.4 mm nozzle, PLA, 0.20 mm first layer, 100% zig-zag infill, no elephant-foot compensation, supports OFF, brim OFF, raft OFF and prime tower OFF. Front detail layers are 0.08 mm. B2 Back layers are 0.20 mm; the thin and fitted Back detail layers are 0.10 mm.

Two settings are specific to the corrected diagnostic paths:

- Thin shared Back: Classic wall generator with thin-wall detection ON. Plain Classic without thin-wall detection omits the photo guide and is a rejected control.
- Rosette Cornice Front: Arachne, with minimum sparse infill area set to 0. Narrow internal solid-infill detection stays ON. This preserves the precursor infill under its upper corner.

Other Fronts and the fitted Backs retain their bound baseline wall settings. The exact saved settings, source hashes and native evidence are in `checks/Diagnostic-Processes.json`. Portable 3MF files in this collection contain geometry and units, not these printer presets.

## What validation establishes

The records separately cover source topology, literal STL/3MF round trips, complete film masking at the declared seat, whole-sheet loading, matching connectors, actual native pair collisions, retaining flanks, open spring/fork routes, magnet clearance and closed socket roofs. All retained finite boundary predicates and anchored overhang findings remain in the scoped reports.

No physical film slide test, snap-force test, fatigue test, adhesion/roof-strength test or print-finish review has been performed on these exact pairs. Those remain the physical qualification step. No printer job or publication was dispatched.
