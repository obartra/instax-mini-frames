#!/bin/bash
set -eu
cd "$(dirname "$0")"
umask 077
test -s .diner/study.zip
command -v codex >/dev/null || { echo 'Install Codex CLI first' >&2; exit 1; }
result=$(mktemp .diner/result.XXXXXX)
trap 'rm -f "$result"; if [[ -n ${checkout:-} ]]; then rmdir "$checkout" 2>/dev/null || true; fi' EXIT
checkout=$(mktemp -d "$PWD/.diner/checkout.XXXXXX")
prompt="The empty checkout working directory already exists at $checkout. Run the Sites checkout helper with that exact working directory. Run release.py commands from $PWD. "'Use Sites to update only the existing private project appgprj_6b26565f33f081918e1cf8ea16def4b4. Keep access unchanged. After checkout run python3 release.py apply CHECKOUT using the absolute checkout_path returned by the helper. Do not list dist or print credentials. If unchanged, verify live first and skip publication if it matches. Otherwise use the supported Sites workflow to package, run python3 release.py archive ARCHIVE, then publish privately. Verify via python3 release.py live with JSON containing token on hidden stdin from the Sites private verification credential. Never supply tokens on the command line or in files. Correct local invocation errors and retry. If blocked, summarize the specific error. Only after successful verification end with VERIFIED followed by the full night Stations URL with version from the overlay.'
rm -f .diner/live.sha256
status=0
codex exec --color never --skip-git-repo-check --sandbox workspace-write -c sandbox_workspace_write.network_access=true -o "$result" "$prompt" >.diner/publish.log 2>&1 || status=$?
if [[ ${V:-0} == 1 ]]; then cat .diner/publish.log; fi
cat "$result"
if [[ $status != 0 ]] || ! python3 -c 'from release import BUNDLE,hashlib;import sys;sys.exit(not (BUNDLE.with_name("live.sha256").exists() and BUNDLE.with_name("live.sha256").read_text()==hashlib.sha256(BUNDLE.read_bytes()).hexdigest()))' || ! grep -Eq '^VERIFIED https://orbital-workshop-os-3d[.]obartra[.]chatgpt[.]site/(study)?[?]' "$result"; then
  echo 'Publication unconfirmed. See .diner/publish.log' >&2
  exit 1
fi
