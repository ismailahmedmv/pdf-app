#!/bin/bash
# mixed.sh <seed> <count> rtl|ltr ["(),[],«»"]: lines of words, numbers and, if given, these brackets.
set -e
HERE=$(cd "$(dirname "$0")" && pwd); ROOT=$HERE/../..; export TRIAL=${TRIAL:-/tmp/line-trial} CHROME=${CHROME:-chromium}
mkdir -p "$TRIAL"; cd "$TRIAL"; python3 "$HERE/mixed_lines.py" "$@"
"$CHROME" --headless --no-sandbox --disable-gpu --no-pdf-header-footer --print-to-pdf=browser.pdf "file://$PWD/page.html" >/dev/null 2>&1
soffice "-env:UserInstallation=file://$PWD/home" --headless --convert-to pdf:writer_web_pdf_Export --outdir office page.html >/dev/null 2>&1
export P_b=$(pdfinfo browser.pdf | awk '/Pages/{print $2}') P_o=$(pdfinfo office/page.pdf | awk '/Pages/{print $2}')
cd "$ROOT"; T=test/engine/line_trial_test.dart; trap 'rm -f "$ROOT/$T"' EXIT
cp "$HERE/read_lines_test.dart.txt" $T; flutter test $T | grep -E "rror|ailed|lines" || true
python3 "$HERE/compare_look.py" 20 "$3" | grep -v SPLIT
