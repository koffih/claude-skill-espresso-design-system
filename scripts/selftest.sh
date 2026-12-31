#!/usr/bin/env bash
# End-to-end check of the kit: fresh Next.js app, kit applied with the examples,
# every kit component imported on one page, production build.
#
#   scripts/selftest.sh            build only, exit 0 if the build passes
#   GALLERY=1 scripts/selftest.sh  same with the gallery screens (apply.sh --gallery)
#   KEEP=1 scripts/selftest.sh     keep the test app and print its path (to run or screenshot it)
#
# Needs node 20+, npm and network access to the npm registry.
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
NEXT_VERSION="${NEXT_VERSION:-16.5.3}"
WORK="$(mktemp -d "${TMPDIR:-/tmp}/espresso-selftest.XXXXXX")"
[ "${KEEP:-0}" = 1 ] || trap 'rm -rf "$WORK"' EXIT
cd "$WORK"

echo "== create-next-app@$NEXT_VERSION in $WORK"
npx --yes "create-next-app@$NEXT_VERSION" app --ts --tailwind --app --src-dir --no-eslint \
  --import-alias "@/*" --use-npm --yes --disable-git >/dev/null
cd app
rm -f src/app/page.tsx  # the example dashboard serves /

echo "== apply the kit"
"$HERE/scripts/apply.sh" . --examples ${GALLERY:+--gallery} --force

echo "== install the kit packages"
npm install --no-audit --no-fund $(cat "$HERE/kit/dependencies.txt") ${GALLERY:+$(cat "$HERE/kit/gallery/dependencies.txt")} >/dev/null
[ -z "${GALLERY:-}" ] || sed -i 's/cacheComponents: true/cacheComponents: false/; /partialPrefetching/d' next.config.ts
# Recharts needs react-is on the exact React version, or charts crash in production.
npm install --no-audit --no-fund "react-is@$(node -p 'require("react/package.json").version')" >/dev/null
node -e '
const fs=require("fs"); const p=JSON.parse(fs.readFileSync("package.json"));
p.overrides={...(p.overrides||{}), "react-is": "$react-is"}; fs.writeFileSync("package.json", JSON.stringify(p,null,2)+"\n");'
npm install --no-audit --no-fund >/dev/null

echo "== a page that imports every kit component"
mkdir -p "src/app/(admin)/all-components"
python3 - <<'PY'
import pathlib
mods = sorted(str(f.with_suffix(""))[4:] for d in ("src/components/ui", "src/components/shell") for f in pathlib.Path(d).glob("*.ts*"))
lines = [f'import * as M{i} from "@/{m}";' for i, m in enumerate(mods)]
names = ", ".join(f"M{i}" for i in range(len(mods)))
lines.append(f"const all = [{names}].map((m) => Object.keys(m).length);")
lines.append('export default function AllComponents() { return <p className="p-6 text-sm">{all.length} modules, {all.reduce((a, b) => a + b, 0)} exports</p>; }')
pathlib.Path("src/app/(admin)/all-components/page.tsx").write_text("\n".join(lines) + "\n")
PY
echo "   $(grep -c '^import' "src/app/(admin)/all-components/page.tsx") modules imported"

echo "== next build (the bundler the project is set up for: Turbopack with @tailwindcss/turbopack)"
npx next build

echo "== the built CSS holds Tailwind utilities and Espresso tokens"
# A build can pass with Tailwind never run (wrong bundler or missing loader): the page then has
# colors but no layout. Check the output, not just the exit code.
css="$(cat .next/static/chunks/*.css .next/static/css/*.css 2>/dev/null || true)"
for needle in '.flex{' '.grid{' 'surface-gray-1' 'bg-surface-red-2' '--brand:'; do
  grep -qF -- "$needle" <<<"$css" || { echo "missing in built CSS: $needle"; exit 1; }
done
echo "   utilities, Espresso tokens and --brand present"
echo "== selftest ok: $WORK/app"
