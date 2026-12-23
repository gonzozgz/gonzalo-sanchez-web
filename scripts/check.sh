#!/usr/bin/env bash
# Comprobación única: la misma en local y en cada PR (.github/workflows/check.yml).
set -euo pipefail
cd "$(dirname "$0")/.."

fallos=0
for dir in $(find recetas -name index.md -exec dirname {} \;); do
  for f in prompt.txt SKILL.md; do
    [ -f "$dir/$f" ] || { echo "Falta $dir/$f" >&2; fallos=1; }
  done
  grep -q '^  - texto:' "$dir/index.md" || { echo "Sin fuentes: $dir/index.md" >&2; fallos=1; }
  # «: » sin comillas rompe el YAML y la IA puede rechazar la skill
  if grep -q '^description: [^"].*: ' "$dir/SKILL.md"; then echo "Descripción sin comillas: $dir/SKILL.md" >&2; fallos=1; fi
done
[ "$fallos" = 0 ] || exit 1

npm ci
npm run build
echo "Comprobación correcta"
