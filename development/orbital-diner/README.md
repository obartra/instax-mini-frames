# Orbital Diner

Run from this directory with Node 24, Python 3 and NumPy installed.

```sh
npm ci
bash build.sh
bash verify.sh
python3 -m http.server 8080 -d dist
```

Open [the diner](http://localhost:8080/study.html#stations) or [the resin step](http://localhost:8080/study.html?view=casting&phase=4#stations). The gallery button moves the same frames between the orbit and grid. The printer guide offers Print back and Cast back. The latter loads the mold parts on demand.

The build reads the canonical Space Age fronts and standard back in development/shared-backs, plus website/casting/Gravity-Casting-Kit.zip. The downloadable models keep their source geometry. Only the WebGL previews and illustrative perimeter paths use decimation. Rebuild after CAD changes. Check alignment and magnet positions in fabrication.js when either back changes.

The casting guide uses the aligned solid cavity for printed fronts. Its cup uses a volume-based tilt, a horizontal free surface and a delayed falling strand. The spreading surface and cure transitions illustrate the sequence only. Follow the material supplier's mixing and cure instructions. The timings are for playback.

This development preview is separate from the production Pages build.
