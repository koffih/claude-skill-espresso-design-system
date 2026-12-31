#!/usr/bin/env bash
# Copy the Espresso kit into a Next.js (App Router) + Tailwind 4 project.
#
#   scripts/apply.sh <project-dir> [--examples] [--gallery] [--force] [--dry-run]
#
#   --examples  also copy the example root layout, admin layout, dashboard and /style-guide page
#   --gallery   also copy the gallery: 38 ready screens (dashboards, apps, sign-in). Implies --examples
#   --force     overwrite files that already exist (default: keep them and list them)
#   --dry-run   print what would happen, write nothing
#
# Never deletes anything. Prints the npm packages to add at the end.
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
KIT="$HERE/kit"
TARGET="" EXAMPLES=0 GALLERY=0 FORCE=0 DRY=0
for a in "$@"; do
  case "$a" in
    --examples) EXAMPLES=1 ;;
    --gallery) GALLERY=1; EXAMPLES=1 ;;
    --force) FORCE=1 ;;
    --dry-run) DRY=1 ;;
    -h|--help) sed -n 2,12p "$0"; exit 0 ;;
    -*) echo "unknown option: $a" >&2; exit 2 ;;
    *) TARGET="$a" ;;
  esac
done
[ -n "$TARGET" ] || { echo "usage: apply.sh <project-dir> [--examples] [--gallery] [--force] [--dry-run]" >&2; exit 2; }
[ -f "$TARGET/package.json" ] || { echo "$TARGET has no package.json: not a project root." >&2; exit 1; }

# src/ layout or root layout, as create-next-app allows both.
if [ -d "$TARGET/src" ]; then SRC="$TARGET/src"; else SRC="$TARGET"; fi

copied=0 kept=0 overwritten=0
put() { # put <from> <to>
  local from="$1" to="$2"
  if [ -e "$to" ]; then
    if cmp -s "$from" "$to"; then return; fi
    if [ "$FORCE" = 1 ]; then
      [ "$DRY" = 1 ] || cp "$from" "$to"
      echo "overwritten: ${to#$TARGET/}"; overwritten=$((overwritten+1))
    else
      echo "kept:        ${to#$TARGET/} (exists, differs; merge by hand or rerun with --force)"; kept=$((kept+1))
    fi
  else
    [ "$DRY" = 1 ] || { mkdir -p "$(dirname "$to")"; cp "$from" "$to"; }
    echo "added:       ${to#$TARGET/}"; copied=$((copied+1))
  fi
}

while IFS= read -r -d '' f; do
  rel="${f#$KIT/src/}"
  # The gallery brings its own version of a few kit files (the menu): take that one only.
  [ "$GALLERY" = 1 ] && [ -f "$KIT/gallery/src/$rel" ] && continue
  put "$f" "$SRC/$rel"
done < <(find "$KIT/src" -type f -print0 | sort -z)
if [ "$GALLERY" = 1 ]; then
  while IFS= read -r -d '' f; do put "$f" "$SRC/${f#$KIT/gallery/src/}"; done < <(find "$KIT/gallery/src" -type f -print0 | sort -z)
  while IFS= read -r -d '' f; do put "$f" "$TARGET/public/${f#$KIT/gallery/public/}"; done < <(find "$KIT/gallery/public" -type f -print0 | sort -z)
fi
put "$KIT/components.json" "$TARGET/components.json"
if [ "$EXAMPLES" = 1 ]; then
  while IFS= read -r -d '' f; do put "$f" "$SRC/app/${f#$KIT/examples/app/}"; done < <(find "$KIT/examples/app" -type f -print0 | sort -z)
  if [ -f "$SRC/app/page.tsx" ]; then
    echo "note:        app/page.tsx and the example app/(admin)/page.tsx both serve /. Remove or move one."
  fi
fi

# components.json points at src/app/globals.css; fix it for a root layout.
if [ "$SRC" = "$TARGET" ] && [ "$DRY" = 0 ] && grep -q '"src/app/globals.css"' "$TARGET/components.json"; then
  sed -i 's#"src/app/globals.css"#"app/globals.css"#' "$TARGET/components.json"
fi

echo
echo "summary: $copied added, $overwritten overwritten, $kept kept$([ "$DRY" = 1 ] && echo ' (dry run, nothing written)')"
echo
echo "packages to add (from $TARGET):"
echo "  npm install $(tr '\n' ' ' < "$HERE/kit/dependencies.txt")"
if [ "$GALLERY" = 1 ]; then
  echo "  npm install $(tr '\n' ' ' < "$HERE/kit/gallery/dependencies.txt")"
fi
echo "  npm install react-is@<your exact react version>"
echo "then in package.json:  \"overrides\": { \"react-is\": \"\$react-is\" }   (Recharts crashes in production otherwise)"
if [ "$GALLERY" = 1 ]; then
  echo "gallery:       set cacheComponents: false in next.config (the demo screens read cookies and the clock while rendering)."
fi
