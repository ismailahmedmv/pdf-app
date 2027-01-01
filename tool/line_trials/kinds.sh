#!/bin/bash
# kinds.sh <seed> <count> name|iul|ltrend|rtl|aid|ref|minor|minorL [commit to compare with]
set -e
HERE=$(cd "$(dirname "$0")" && pwd); ROOT=$(cd "$HERE/../.." && pwd); export TRIAL=${TRIAL:-/tmp/line-trial} CHROME=${CHROME:-chromium}
mkdir -p "$TRIAL"; python3 "$HERE/kinds_of_lines.py" "$1" "$2" "$3" > "$TRIAL/kinds.txt"; python3 "$HERE/make_pdfs.py" "$TRIAL/kinds.txt"
cd "$ROOT"; L=lib/engine/pdfium/page_lines.dart; T=test/engine/line_trial_test.dart; cp $L "$TRIAL/now.dart"
trap 'cp "$TRIAL/now.dart" "$ROOT/$L"; rm -f "$ROOT/$T"' EXIT
cp "$HERE/read_ways_test.dart.txt" $T; VER=new flutter test $T | grep -E "rror|ailed" || true
git show "${4:-HEAD}:$L" > $L; VER=old flutter test $T | grep -E "rror|ailed" || true
python3 "$HERE/compare_look_and_way.py" -w
