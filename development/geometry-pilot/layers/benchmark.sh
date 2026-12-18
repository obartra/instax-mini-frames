#!/usr/bin/env bash
set -euo pipefail
unset PYTHONOPTIMIZE
export OPENBLAS_NUM_THREADS=1
set -- R08 R09 R01
python make.py "$@"
python qa4.py "$@"
python fit.py "$@"
for id in "$@"; do
  for stem in "$id" "$id-light" "$id-hybrid" "$id-opt"; do
    bash slice.sh "$stem"
    python paths.py "$stem"
  done
done
python render4.py "$@"
