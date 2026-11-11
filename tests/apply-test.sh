#!/usr/bin/env bash
# apply.sh keeps an existing file unless --force, adds missing ones, and --dry-run writes nothing.
set -euo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
fail() { echo "FAIL: $*"; exit 1; }

mkdir -p "$T/src/app"; echo '{}' > "$T/package.json"
echo "/* mine */" > "$T/src/app/globals.css"

# dry run: nothing written
out="$("$HERE/scripts/apply.sh" "$T" --dry-run)"
[ ! -e "$T/src/styles/espresso.css" ] || fail "dry run wrote a file"
grep -q "dry run" <<<"$out" || fail "dry run not announced"

# default: existing file kept and reported, missing files added
out="$("$HERE/scripts/apply.sh" "$T")"
[ "$(cat "$T/src/app/globals.css")" = "/* mine */" ] || fail "globals.css overwritten without --force"
grep -q "kept:        src/app/globals.css" <<<"$out" || fail "kept file not reported"
[ -f "$T/src/styles/espresso.css" ] || fail "espresso.css not added"
[ -f "$T/src/components/shell/app-shell.tsx" ] || fail "shell not added"
n=$(ls "$T/src/components/ui" | wc -l); [ "$n" -ge 40 ] || fail "only $n ui components added"
[ ! -e "$T/src/app/(admin)" ] || fail "examples copied without --examples"

# --force: overwritten and reported
out="$("$HERE/scripts/apply.sh" "$T" --force)"
grep -q -- "--brand:" "$T/src/app/globals.css" || fail "--force did not overwrite globals.css"
grep -q "overwritten: src/app/globals.css" <<<"$out" || fail "overwrite not reported"

# not a project: refused
mkdir -p "$T/empty"; if "$HERE/scripts/apply.sh" "$T/empty" >/dev/null 2>&1; then fail "accepted a dir without package.json"; fi

echo "apply-test: 9 checks passed"
