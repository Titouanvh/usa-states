#!/usr/bin/env bash
# Déploiement du site USA States sur GitHub Pages
# Usage : ./deploy.sh   (à lancer depuis la racine du projet)
# Le script compile le site en statique et pousse le résultat sur la branche gh-pages.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "== 1/4 Build du site statique =="
npm run build

WT=".deploy-ghpages"
git fetch origin gh-pages 2>/dev/null || true
git worktree remove "$WT" --force 2>/dev/null || true
rm -rf "$WT"

echo "== 2/4 Préparation de la branche gh-pages =="
git worktree add "$WT" gh-pages

(
  cd "$WT"
  git rm -rf . >/dev/null 2>&1 || true
  git clean -fdx >/dev/null 2>&1 || true
  cp -R ../out/. .
  git add -A
  git commit -q -m "Site statique ($(date '+%Y-%m-%d %H:%M'))"
)

echo "== 3/4 Push vers gh-pages =="
git push -f origin gh-pages

echo "== 4/4 Nettoyage =="
git worktree remove "$WT" --force

echo "✅ Déployé : https://titouanvh.github.io/usa-states/"
