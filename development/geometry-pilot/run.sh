#!/usr/bin/env bash
# SPDX-License-Identifier: MIT
set -euo pipefail
export OPENBLAS_NUM_THREADS=1
unset PYTHONOPTIMIZE
set -- R08 R09 R01
sha256sum -c SHA256SUMS
python source.py
python simplify.py "$@"
python loft.py "$@"
python printstudy.py "$@"
python audit.py "$@"
for key in "$@"; do
  python strictreview.py "$key"
  python checkfloat.py "$key"-{hybrid,edit,profile,light}.npz
  python -c "from layers import scan; scan('$key','-hybrid')"
done
python export_glb.py "$@"
python verify_glb.py "$@"
g++ -std=c++17 -O3 -fPIC -shared color.cpp -o indcolor.so
python indcolor.py "$@" | tee checked.txt
python render.py "$@"
