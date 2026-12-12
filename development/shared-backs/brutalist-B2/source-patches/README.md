# Reviewed B2 Front patch generator

This bundle reproduces the ten reviewed Brutalist integrations B01–B10 from their original public Fronts. It is a source-specific triangle patch replay, not a generic CAD optimizer. B06 includes the separately reviewed, explicitly bounded source-crack and film-mask repair.

The generator uses Python's standard library. It does not import private helpers, install packages, generate text with a system font, run a mesh kernel, slice, access the network, or contact a printer.

## Regenerate a Front

Keep this bundle together, and point `--repo` at a checkout containing the baseline public download archives identified in `manifest.json`:

```sh
python3 regenerate.py --repo /path/to/instax-mini-frames --id B01 --out /path/to/new-output --stl
```

The baseline geometry commit is `2dfca722c68a66523d988fba199ef60931fac830`. If later public archives have been replaced, use a separate checkout of that baseline as the source input. The bundle may remain in the current development checkout. CI checks out that exact commit separately and passes it to `tools/verify_shared_front_regeneration.py --source-repo .ci-source-baseline`. Changed archives, source members, units, poses, profiles, recipes or geometry digests stop regeneration; a new source needs a newly reviewed recipe.

The output is a minimal, millimeter, single-mesh 3MF and optionally a lossless ASCII STL. The 3MF is geometry, not a printer preset. Its ZIP layout differs from the staged reference, while every ordered binary64 vertex and indexed face matches the reviewed target. CI regenerates all ten saved 3MFs and checks their complete ordered geometry against the staged reference models.

## Exact input and patch contract

Each manifest entry binds the repository-relative public Universal ZIP, its complete SHA-256, the exact Front member and its SHA-256. A gzip JSON recipe binds the complete source ordered vertex and face arrays. Each output vertex either reuses a literal source vertex or loads a new binary64 coordinate expressed with `float.hex()`. Final connectivity includes the reviewed hidden socket integration, B05 literal source graft, and B09's specifically reviewed local stock and upper graft, and B06's intentionally repaired paired cracks and low film-mask guards. Ordered target digests are checked before writing and after saved 3MF readback.

The engineering assets retain the exact full socket/peg profiles, B2 guide pocket, reflected Front identification, interface contract and B09 required local stock. These document and bind the construction geometry. Runtime regeneration uses the reviewed source-specific patch recipes; it does not approximate those operands or recompute a potentially different Boolean triangulation.

The recipes preserve the existing reviewed results rather than independently proving fit or manufacturing. Native evidence, current Front/Back pairing, physical fit, printing and public adoption remain separate. Historical provenance inside the canonical profile record is documentation, not a runtime dependency.

The bundle includes the generator, manifest, compressed recipes and frozen engineering inputs. Geometry and interface data are CC0; code is MIT, following the repository license scope.
